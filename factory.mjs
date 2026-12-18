#!/usr/bin/env node
// The feature factory, unattended:
//   (nothing)                           the board starts it: `pnpm board` runs `node factory.mjs XC-<story>`
//                                       for each story a PO moves to Ready for Dev, one at a time
//   APP_PORT=5174 node factory.mjs --watch XC-<epic>   a second checkout (a worktree): watch the board
//                                       for that epic's stories in Ready for Dev and build them here; the
//                                       board leaves that epic to this watcher (a checkout someone runs by hand)
//   node factory.mjs XC-<story>         one story, now
//   node factory.mjs --epic XC-<epic>   every story of an epic, in order (long: ~30 min a story)
//   node factory.mjs "/discovery briefs/polls-brief.md polls"   any skill call (discovery runs on
//                                       .claude/discovery-settings.json; the board's "Start discovery" uses this)
//
// Runs `/implement` (or the skill call you give) in a non-interactive Claude Code session with
// only the tools listed in .claude/factory-settings.json — anything else is refused, never asked
// about — and prints each step as it happens, so you can watch it next to the board
// (http://localhost:4000). Only the project's settings load (`--setting-sources project,local`):
// the repo's hooks, deny rules and plugins apply, a person's own hooks and plugins don't.
// When a run finishes, it posts its time, turns, cost and refused commands to the ticket, for the
// board's timeline and Metrics.
//
// The work flows from the board: the PO approves a story by dragging it to Ready for Dev, the board
// (or a watcher) claims it (Ready for Dev → In Progress, so nobody builds the same story twice) and
// runs /implement on it. A story whose "Depends on" stories aren't Done yet waits.
import { spawn, spawnSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import readline from "node:readline"

const ROOT = path.dirname(fileURLToPath(import.meta.url))
const SETTINGS = path.join(ROOT, ".claude", "factory-settings.json")
// Discovery (with its designs) writes only docs/: it runs on its own, smaller allowlist, which the repo
// ships ready where the repo has discovery (the board's "Start discovery" and a story sent back for rework use it, before the factory's
// allowlist is switched on).
const DISCOVERY_SETTINGS = path.join(ROOT, ".claude", "discovery-settings.json")
const READY = "Ready for Dev"
const POLL_MS = 5000
const argv = process.argv.slice(2)
const input = argv.join(" ").trim()
if (!input) {
  console.error('Usage: node factory.mjs <--watch [EPIC-KEY] | --epic EPIC-KEY | STORY-KEY | "/skill args">')
  process.exit(1)
}
// Discovery, design and a rework of what the PO sent back write only docs/: all run on the discovery allowlist.
const isDiscovery = /^\/(discovery|design|rework)\b/.test(input)
const settingsFile = isDiscovery && fs.existsSync(DISCOVERY_SETTINGS) ? DISCOVERY_SETTINGS : SETTINGS
if (!fs.existsSync(settingsFile)) {
  console.error("No .claude/factory-settings.json yet: the factory only runs with an allowlist (see the guide).")
  process.exit(1)
}

const APP_PORT = Number(process.env.APP_PORT) || 5173
let BOARD_PORT = 4000
try {
  BOARD_PORT = JSON.parse(fs.readFileSync(path.join(ROOT, ".board-server.json"), "utf8")).port || BOARD_PORT
} catch {}
// Started by the board in a worktree of its own: the board says where it is and where its logs go.
if (Number(process.env.BOARD_PORT)) BOARD_PORT = Number(process.env.BOARD_PORT)
const BOARD_ROOT = process.env.BOARD_ROOT || ROOT
const BOARD = `http://127.0.0.1:${BOARD_PORT}`

const one = (s, n = 110) => String(s ?? "").replace(/\s+/g, " ").trim().slice(0, n)
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const keyNum = (k) => Number(String(k).split("-").pop()) || 0

function describe(name, input = {}) {
  if (name === "Bash") return `$ ${one(input.command)}`
  if (["Read", "Edit", "Write"].includes(name)) return `${name} ${path.relative(ROOT, input.file_path || "")}`
  if (name === "Grep" || name === "Glob") return `${name} ${one(input.pattern, 60)}`
  if (name === "Skill") return `/${input.skill || input.command || ""} ${one(input.args, 60)}`
  if (name.startsWith("mcp__board__")) {
    const tool = name.replace("mcp__board__", "")
    if (tool === "move_ticket") return `board: ${input.key} → ${input.status}`
    if (tool === "add_comment") return `board: comment on ${input.key}: ${one(input.body, 70)}`
    return `board: ${tool} ${input.key || ""}`
  }
  if (name === "Agent" || name === "Task") return `agent ${input.subagent_type || ""}: ${one(input.description, 70)}`
  return `${name} ${one(JSON.stringify(input), 80)}`
}

// A refused command (the allowlist, a deny rule or a hook said no) rather than one that ran and
// failed: the number that shows how well the allowlist fits the skills.
const REFUSED = /haven't granted|has been denied|requires approval|not allowed|blocked by|permission to use/i

let child = null
// One Claude Code run. `key` is the ticket its numbers are posted to (none for a skill call).
function runOnce(call, key, label) {
  const started = Date.now()
  const clock = () => {
    const s = Math.round((Date.now() - started) / 1000)
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`
  }
  const args = [
    "-p",
    `UNATTENDED run. The app's dev server is http://localhost:${APP_PORT}. ${call}`,
    "--setting-sources", "project,local",
    "--settings", settingsFile,
    "--output-format", "stream-json",
    "--verbose",
  ]
  console.log(`Factory: ${call}   (app: http://localhost:${APP_PORT} · board: http://localhost:${BOARD_PORT})\n`)
  // Every raw event, timed, for the board's assembly line (click a station to read its log).
  const logsDir = process.env.FACTORY_LOGS_DIR || path.join(ROOT, "docs", "tracker", "factory-logs")
  fs.mkdirSync(logsDir, { recursive: true })
  const stamp = new Date().toISOString().slice(0, 19).replace(/[-:]/g, "").replace("T", "-")
  const eventsFile = path.join(logsDir, `${key || call.replace(/^\//, "").split(/\s/)[0] || "run"}-${stamp}.events.jsonl`)
  const events = fs.createWriteStream(eventsFile, { flags: "a" })
  let final = null
  let refusals = 0
  let posted = Promise.resolve()
  return new Promise((resolve) => {
    // FACTORY_RUN: the run-clock hook leaves this session out of the board's session logs (it has its own).
    child = spawn("claude", args, { cwd: ROOT, stdio: ["ignore", "pipe", "inherit"], shell: process.platform === "win32", env: { ...process.env, FACTORY_RUN: "1" } })
    readline.createInterface({ input: child.stdout }).on("line", (line) => {
      let ev
      try {
        ev = JSON.parse(line)
      } catch {
        return
      }
      events.write(JSON.stringify({ at: new Date().toISOString(), ev }) + "\n")
      const content = ev.message?.content
      if (ev.type === "assistant" && Array.isArray(content)) {
        for (const b of content) {
          if (b.type === "text" && b.text.trim()) console.log(`${clock()}  ${one(b.text, 160)}`)
          if (b.type === "tool_use") console.log(`${clock()}  ⏺ ${describe(b.name, b.input)}`)
        }
      }
      if (ev.type === "user" && Array.isArray(content)) {
        for (const b of content) {
          if (b.type === "tool_result" && b.is_error) {
            const text = Array.isArray(b.content) ? b.content.map((c) => c.text || "").join(" ") : b.content
            const refused = REFUSED.test(String(text))
            if (refused) refusals++
            console.log(`${clock()}    ✗ ${refused ? "refused: " : ""}${one(text, 140)}`)
          }
        }
      }
      if (ev.type === "result") {
        console.log(`\n${clock()}  Finished (${ev.subtype}, ${ev.num_turns} turns, $${(ev.total_cost_usd ?? 0).toFixed(2)}, ${refusals} refused)\n`)
        if (ev.result) console.log(ev.result)
        final = ev
        if (key) posted = postStats(key, ev, started, refusals, label)
      }
    })
    child.on("exit", async (code) => {
      child = null
      events.end()
      await posted
      // Tell the board how it ended: a story still In Progress means the run stopped, and the board
      // puts it back in New with this message on the card instead of leaving it looking busy.
      if (key) {
        await fetch(`${BOARD}/api/items/${key}/factory`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code: code ?? null, subtype: final?.subtype, result: final?.result, log: path.relative(BOARD_ROOT, eventsFile) }),
          signal: AbortSignal.timeout(3000),
        }).catch(() => {})
      }
      resolve(code ?? 0)
    })
  })
}

async function postStats(key, ev, started, refusals, label) {
  try {
    await fetch(`${BOARD}/api/items/${key}/stats`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        seconds: Math.round((Date.now() - started) / 1000),
        costUsd: ev.total_cost_usd ?? undefined,
        turns: ev.num_turns ?? undefined,
        refusals,
        label,
      }),
      signal: AbortSignal.timeout(3000),
    })
  } catch {
    // no board server running: the numbers are still printed above
  }
}

// --watch [EPIC]: the next story a PO approved, whose dependencies are Done.
async function nextStory(epic) {
  const res = await fetch(`${BOARD}/api/board`, { signal: AbortSignal.timeout(3000) })
  const body = await res.json()
  const items = Array.isArray(body) ? body : body.items || []
  const byKey = new Map(items.map((i) => [i.key, i]))
  const ready = items
    .filter((i) => i.type !== "Epic" && i.status === READY && (!epic || i.parent === epic))
    .sort((a, b) => keyNum(a.key) - keyNum(b.key))
  const waiting = []
  for (const s of ready) {
    const open = (s.dependsOn || []).filter((d) => byKey.get(d)?.status !== "Done")
    if (!open.length) return { story: s, waiting }
    waiting.push(`${s.key} waits for ${open.join(", ")}`)
  }
  return { story: null, waiting }
}

// Claim it: Ready for Dev → In Progress. Another watcher that got there first makes this a 409.
async function claim(key) {
  const res = await fetch(`${BOARD}/api/items/${key}/status`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: "In Progress", role: "Developer", from: READY, author: "factory" }),
    signal: AbortSignal.timeout(3000),
  })
  return res.ok
}

async function watch(epic) {
  console.log(`Factory watching ${BOARD} for stories${epic ? ` of ${epic}` : ""} in ${READY} (Ctrl+C to stop).`)
  console.log(`Approve a story by dragging it to ${READY} on the board, as the PO.\n`)
  let said = ""
  const say = (msg) => {
    if (msg !== said) console.log(`${new Date().toLocaleTimeString()}  ${msg}`)
    said = msg
  }
  for (;;) {
    let next
    try {
      // Report in, so the board leaves this epic to us rather than building it in its own checkout.
      await fetch(`${BOARD}/api/watchers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(epic ? { epic } : {}),
        signal: AbortSignal.timeout(3000),
      }).catch(() => {})
      next = await nextStory(epic)
    } catch {
      say(`No board server on port ${BOARD_PORT}: start it with pnpm board in src/frontend.`)
      await sleep(POLL_MS)
      continue
    }
    if (!next.story) {
      say(next.waiting.length ? `Waiting: ${next.waiting.join("; ")}.` : `Waiting for a story in ${READY}…`)
      await sleep(POLL_MS)
      continue
    }
    const key = next.story.key
    if (!(await claim(key).catch(() => false))) continue
    said = ""
    console.log(`\n${new Date().toLocaleTimeString()}  Claimed ${key} · ${next.story.title || ""}`)
    await runOnce(`/implement ${key}`, key, "Factory run")
    console.log(`Back to watching${epic ? ` ${epic}` : ""}.\n`)
  }
}

process.on("SIGINT", () => {
  if (child) child.kill("SIGINT")
  console.log("\nFactory stopped.")
  process.exit(130)
})

const watchArg = input.match(/^--watch(?:\s+([A-Za-z][A-Za-z0-9]*-\d+))?$/)
if (watchArg) {
  await watch(watchArg[1])
} else {
  // Discovery through the factory starts the board's run clock, as the run-clock hook does in a session.
  // (Not when the board started it: the board has started the clock already.)
  if (input.startsWith("/discovery") && !process.env.BOARD_RUN) {
    spawnSync(process.execPath, [path.join(ROOT, ".claude", "hooks", "run-clock.mjs")], {
      input: JSON.stringify({ prompt: input }),
      timeout: 5000,
    })
  }
  const key = (input.match(/^(?:--epic\s+)?([A-Za-z][A-Za-z0-9]*-\d+)$/) || [])[1]
  const call = input.startsWith("/") ? input : `/implement ${input}`
  const code = await runOnce(call, key, input.startsWith("--epic") ? "Factory run (whole epic)" : "Factory run")
  process.exit(code)
}
