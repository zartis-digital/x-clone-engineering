---
name: rework
description: Rework a story (or every story of an epic) the PO sent back from Ready for Approval with a comment - change its acceptance criteria, its screens or both as the comment asks, then bring it back to Ready for Approval marked with what changed. The board runs it by itself on a send-back. Usage /rework <STORY-KEY or EPIC-KEY>
argument-hint: <STORY-KEY or EPIC-KEY>
---

# Rework what the PO sent back

The PO reviews each story in **Ready for Approval**: its acceptance criteria and its screens. To
change something they drag it back to **New** with a comment ("AC3 should say …", "add a Cancel
button to the composer"), for that story or the whole epic. The board then runs `/rework <KEY>` on
its own, unattended. This skill does what the comment asks and brings the story back for review.
It never writes app code and never moves a story past Ready for Approval: approving is the PO's.

The PO's comment is the one place a story's own text may change after Discovery: it is the product
owner asking for it. Change only what the comment asks for, nothing else.

## Steps

Keep a task list of this skill's steps (your to-do or task tool): one item per numbered step, in your own short words, in progress then done. The board's assembly line shows it as this stage's steps.

1. **Find the stories and the ask.** The board's port is in `.board-server.json` (else 4000).
   `GET /api/items/<KEY>`: for an epic, its stories are the items whose `parent` is the epic and
   whose status is `New`. For each story, the ask is its newest comment from the PO that starts
   "Sent back" (and, for an epic, the epic's newest comment). Read the whole thread: an earlier
   answer may already settle part of it.
2. **Read the story as it is.** Its stories file (`source`), its acceptance criteria, its design note
   (`docs/designs/<EPIC-KEY>/design.md`) and its screens, and the PRD it covers.
3. **Change the words, if asked.** A criterion, the title or the description: edit the story in its
   stories file (`docs/stories/…`), keeping the file's format and the AC numbering, then put the same
   text on the board with `POST /api/items` `{ "key", "title"?, "description"?, "acceptanceCriteria"? }`
   (the full list of criteria, not only the changed one). A changed criterion usually changes a
   screen too: check the design note's criteria table.
4. **Change the screens, if asked or if a criterion changed.** Follow the `/design` skill's steps 4–6
   for the screens affected only: update the design note (its criteria table, its open questions)
   and redraw those HTML files (and their PNGs where there's a browser). Keep the rest of the design
   as it is, so the epic stays one design.
5. **Bring it back for review.** For each story: if its screens changed, save its design with
   `PUT /api/items/<KEY>/design` (the board moves a story in New to Ready for Approval on a save).
   If only its words changed, move it with `POST /api/items/<KEY>/status`
   `{ "status": "Ready for Approval", "from": "New", "role": "Designer", "author": "rework" }`.
   Either way the board marks the card with what changed (for example "AC3 rewritten · 1 screen
   redrawn") for the PO.
6. **Say what you did**, as a comment on each story (`POST /api/items/<KEY>/comments`,
   `{ "author": "rework", "role": "Designer", "body" }`): what changed and why, and anything you could
   not do as asked, as an open question for the PO.

## Rules

- Change what the comment asks for, and what follows from it (a screen for a changed criterion).
  Everything else in the story, the epic and the PRD stays as it is.
- A comment you can't carry out (it contradicts the PRD, or asks for something the API doesn't have):
  do what you can, bring the story back, and put the question in your comment. Never leave a story
  in New: the PO is waiting for it.
- No app code, no new dependencies. Change tickets only through the board's API while it runs.
- **Unattended** (the board runs it): ask nothing; make the call and say so in the comment.
