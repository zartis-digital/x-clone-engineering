---
name: sync-to-board
description: Sync Discovery epics and stories from docs/ to a work tracker (Jira, another connected tracker, or the offline local board), linked both ways. Previews first; never deletes.
---

# Sync to Board

Gateway for every work item operation in Discovery. It copies epics and stories from docs/ into a work tracker, and keeps the md files and the tracker linked both ways.

## References

- **Decisions:** reference/sync-decisions.md in this skill's own folder — choosing the tracker, the tracker branches, field mapping, epic linking, the approval gate, errors
- **Local board:** reference/local-board.md in this skill's own folder — the offline board's file format. Read it only when the tracker is the local board. If this file isn't in the folder, the local board isn't available: never offer it

## Operations

| Operation | What it does |
|---|---|
| fetch | Show a work item by its key: title, status, parent and link |
| create | Create Epics from an epics file, or Stories from a stories file with their epic as the parent (no parent for standalone stories) |
| update | Update the title, description and acceptance criteria of items that already have a Work Item line |

## Process

1. **Input:** use the file I gave: docs/epics/<slug>-epics.md or docs/stories/<slug>-epic-<N>-stories.md. If I gave none, offer the files in docs/epics/ and docs/stories/ as clickable options, newest first
2. **Tracker:** read docs/tracker/tracker.md. Only if it doesn't exist yet, choose the tracker as in sync-decisions.md, "Choosing the tracker". That happens once, ever
3. **Plan:** for each "## Epic N" or "## Story N.M" heading, decide Create, Update or No change by comparing it with the tracker, as in sync-decisions.md "Create, Update or No change". For stories, find the parent as in "Epic linking"
4. **Approval gate:** as in "Approval gate". Write nothing before I approve
5. **Write:**
   IF the tracker is the local board: write docs/tracker/board-data.js exactly as reference/local-board.md says. No connector, no API
   ELSE (Jira or another connected tracker): use that tracker's connector tools, with the field mapping in sync-decisions.md
   Then write each key back into the md file (see Conventions)
6. **Check both halves before you report.** Read the md file back: every "## Epic N" and "## Story N.M"
   heading you synced must have its **Work Item:** [KEY](link) line right under it, and the epics file's
   list of stories must carry the same keys. Read the board (or the tracker) back too: every key must be
   there. Fix anything missing now, then check again. A key on the board but not in the file is the
   failure that matters most: the next sync would create the item twice, and `/implement`'s backlog
   check stops the factory on it
7. **Report:** every key with its link, and where to look: the project's board, or "open board.html in your browser (reload it if it's already open)"

## Conventions (in the md files)

- docs/tracker/tracker.md holds the one tracker and project for this folder: **Tracker:** Jira · **Project:** ABC (or **Tracker:** Local board · **Project:** XC)
- The epics file has the same line under its title, written on its first sync. It records which tracker its keys belong to
- Each synced heading has one line under it: **Work Item:** [KEY](link). The link is the item's web address, or ../../board.html#KEY for the local board
- Each item's description ends with "Source: docs/…#heading-anchor", pointing back to its heading
- Change nothing else in the md files: they are the source of truth
- Never delete anything in the tracker

## Invoked by

- /prd-to-epics and /epics-to-stories, after they ask me "Do you want to sync … to the board?" and I say yes
- Me, directly: /sync-to-board [file]

/generate-story writes stories but never syncs them. Syncing is always the calling skill's choice, after asking me.

## Quick reference

| Tracker | Key format | Parent |
|---|---|---|
| Jira | ABC-123 | parent field |
| Azure DevOps | 12345 | Parent link |
| GitHub | #123 | sub-issue |
| Local board | XC-3 | "parent" in board-data.js |

## Unattended runs

When the run is unattended (the request says UNATTENDED, or `factory.mjs` started it), nobody is
there to answer: never ask and never wait for approval. Wherever this skill would ask, take the
safe default — a new version rather than overwriting, Yes to syncing, the epic a request clearly
fits (otherwise standalone), your own best reading instead of clarifying questions — and still
show any preview you'd have shown. List every decision you made this way at the end of your
output, so a person can review them afterwards.
