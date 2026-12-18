# Sync to Board — Decisions

## Choosing the tracker (asked once, ever)

1. docs/tracker/tracker.md exists: use its Tracker and Project. Don't ask me again, also not for a new slug or a new epics file
2. It doesn't exist yet: ask me once (clickable options): each work tracker I've connected (Jira first), and "Local board (offline)" if reference/local-board.md is in this skill's folder
   - For a connected tracker, list my projects to pick from
   - For the local board, suggest a short project key (for example XC) and let me confirm it
   Then save my answer to docs/tracker/tracker.md, in exactly this shape:
     # Work tracker
     **Tracker:** Local board · **Project:** XC
3. Nothing connected: offer the local board if reference/local-board.md is in this skill's folder. If it isn't, stop and tell me to connect a tracker

Then write the same Tracker line under the epics file's title, if it isn't there yet.

- If I name a different tracker than tracker.md ("sync to Jira"), ask me once whether to switch. If I say yes, update tracker.md
- If the epics file's Tracker line names a different tracker than tracker.md, stop and tell me: that file's keys belong to the other tracker
- Never switch tracker silently. If tracker.md names a tracker that isn't connected now, stop and tell me: connect it, or edit docs/tracker/tracker.md

## Tracker branches

IF the tracker is the local board:
  read and write docs/tracker/board-data.js as reference/local-board.md says
  keys look like XC-3; Work Item links are ../../board.html#KEY
ELSE (Jira or another connected tracker):
  use its connector tools. Before writing, check the project has Epic and Story types (or the closest parent and child types) and tell me which you'll use
  keys look like ABC-12; Work Item links are the item's web address
Everything else is the same for both: the plan, the approval gate, epic linking, writing keys back and never deleting.

## Field mapping

| Field | Jira | Azure DevOps | GitHub | Local board |
|---|---|---|---|---|
| Title | summary | Title | title | "title" |
| Text | description | Description | body | "description" |
| Acceptance criteria | checklist in the description | Acceptance Criteria | checklist in the body | "acceptanceCriteria" list |
| Source link | last line of the description | last line of the Description | last line of the body | "source" |

Priority, story points and other fields are not synced.

## Epic linking (stories only)

Standalone stories: if the stories file's Epic line says "none", create its stories with no parent. Don't ask.

Phase 0 — the recorded key, always tried first:
  The stories file's Epic link points to the epic's heading. If that heading has a **Work Item:** line, use its key as the parent. Don't ask: it's a recorded fact.

Phase 1 — only when Phase 0 finds no key:
  1. Warn me the link is missing, and why (for example "Epic 2 has no Work Item line yet")
  2. Look in the project for epics with the same or a similar title, and show them best match first
  3. Ask me (clickable options): use this epic / pick another / sync the epics file first
  4. Never link on a similar name alone. Once I choose, write that key onto the epic's Work Item line, so the next run uses Phase 0

## Create, Update or No change

Decide for every heading by comparing, never from the Work Item line alone:
- No Work Item line: Create (after the duplicate check below)
- A Work Item line: read that item from the tracker first (local board: find its key in docs/tracker/board-data.js; another tracker: fetch it by key). Compare the title (the heading text after "Epic N: " or "Story N.M: "), the description, the acceptance criteria and the parent
  - Anything differs: Update, and name what changed (for example "title")
  - Everything matches: No change

## Approval gate

Before writing anything, show one table: Action (Create / Update / No change), Type, Title, Parent, What changed. Put any Phase 1 question in the same message. Then ask me (clickable options): Approve / Cancel.
When a calling skill has already asked "Do you want to sync…?", still show this table: that question was whether to sync, this one is what will change.

## Duplicates

A heading with a Work Item line is updated, never created again. Before creating an item for a heading without one, look for an item with the same title in the project, and ask me whether to use it instead.

## Anti-patterns

- Writing anything before I approve
- Deleting in the tracker, or removing items from board-data.js
- Linking a story to an epic by a similar name without asking me
- Changing anything in the md files except the Tracker and Work Item lines
- Switching tracker without telling me

## Errors

| Error | What to do |
|---|---|
| Tracker not connected, or sign-in failed | Stop, write nothing, and tell me how to connect it (or to choose the local board) |
| A field is rejected | Put that content in the description instead, and warn me |
| Some items failed | Write back the keys of the ones that worked, and list the failures |
| board-data.js can't be read | Stop and show me the problem. Never start the file again from empty |
