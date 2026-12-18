---
name: discovery
description: Run the five Discovery stages (idea, PRD, epics, stories, designs) in order for a brief or idea, one step at a time, with my approval after each step. It ends with every story on the board, designed, in Ready for Approval.
---

# Discovery

Runs the five Discovery stages in order, one step at a time, with my approval after each step. It
ends when every story is on the board with its acceptance criteria and its screens, in Ready for
Approval: what a person reviews before approving it for implementation. Each step hands the work entirely to its own skill, run in this conversation (not as a subagent). This skill owns only the order, the slug and the approval gates, never a stage's own work.

## Step 0: Resolve inputs (once, up front)

```
Brief or idea: use what I gave. If nothing, ask me (clickable options): the .md brief
  files in this folder's root and in docs/briefs/, or "Describe an idea".
Slug: use what I gave. If nothing, suggest one and let me confirm it.
If docs/ideas/<slug>-idea.md already exists, ask me once (clickable options):
  Overwrite / New version (<slug>-v2, or the next number not used in docs/) / Cancel.
  New version: use that slug for every step. Overwrite: tell every step to overwrite.
Check that market-to-idea, idea-to-prd, prd-to-epics, epics-to-stories and design all exist
  and can be run by Claude. If one can't, stop and tell me which one to fix.

WHY: one slug, fixed up front, keeps the whole trail findable by filename. Never let a
stage choose its own.
```

## Step 1: Brief → Idea

```
Invoke /market-to-idea with the brief or idea and the slug.
Output: docs/ideas/<slug>-idea.md
Then: Approval gate.
```

## Step 2: Idea → PRD

```
Invoke /idea-to-prd with docs/ideas/<slug>-idea.md.
Output: docs/prds/<slug>-prd.md
Then: Approval gate.
```

## Step 3: PRD → Epics

```
Invoke /prd-to-epics with docs/prds/<slug>-prd.md.
Output: docs/epics/<slug>-epics.md
Then: Approval gate.
```

## Step 4: Epics → Stories

```
Invoke /epics-to-stories with docs/epics/<slug>-epics.md.
Output: docs/stories/<slug>-epic-<N>-stories.md, linked both ways with the epics file, and the
  stories on the board (synced)
Then: Approval gate.
```

## Step 5: Stories → Designs

```
Invoke /design with each epic of this feature (its key, from the epics file's Work Item lines),
  one at a time: every screen its stories need, on the epic and on each story.
Output: docs/designs/<EPIC-KEY>/ (a design note and a screen per file), and every story with its
  design on the board. Saving a story's design moves it to Ready for Approval.
Then: Approval gate, then Finish.
```

## Approval gate (after EVERY step)

```
Stop. Check the step's output file exists. If it doesn't, stop and say which step failed.
Show its path and a 3-line summary.
Ask me (clickable options): Approve and continue / Request changes / Stop here.
  Request changes: make the change, then run this gate again for the same step.
  Stop here: list the files written so far and end.
Never start the next step without my explicit approval. Never skip or reorder steps.

WHY: each Discovery artifact is signed off by a person before the next stage builds on it.
```

## Finish

```
Check every epic <-> story link resolves, and that every story has its design and is in Ready for
Approval. List each file written, how many epics and stories there are, and the screens per story.
Then tell the PO what's next: review each story on the board (its criteria and its screens); approve
it by dragging it to Ready for Dev, or send it back to New with a comment saying what to change (this
story or the whole epic), and the board reworks it with /rework and brings it back.
```

## Unattended runs

When the run is unattended (the request says UNATTENDED, or `factory.mjs` started it), nobody is
there to answer: never ask and never wait for approval. Wherever this skill would ask, take the
safe default — a new version rather than overwriting, Yes to syncing, the epic a request clearly
fits (otherwise standalone), your own best reading instead of clarifying questions — and still
show any preview you'd have shown. List every decision you made this way at the end of your
output, so a person can review them afterwards.
