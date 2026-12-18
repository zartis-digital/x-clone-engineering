---
name: prd-to-epics
description: Split a PRD (docs/prds/<slug>-prd.md) into the epics it needs - usually 2-4, one for a single-release PRD - saved to docs/epics/<slug>-epics.md, check coverage, then offer to sync.
---

# PRD to Epics

Groups a PRD's requirements into a handful of epics, each a chunk of related work, ready for `/epics-to-stories`.

Invoked as `/prd-to-epics [docs/prds/<slug>-prd.md]`. The file is optional.

## Steps

Keep a task list of this skill's steps (your to-do or task tool): add one item per numbered step below, in your own short words, mark each in progress and then done as you go. The board's assembly line shows that list as this stage's steps.

1. **Pick the PRD.** Use the file I gave. If I didn't say which file, list the files in `docs/prds/` (newest first) and ask me to pick one (as clickable options if you can). Work out the slug from the file name (`docs/prds/<slug>-prd.md`); don't ask me for it.

2. **Read** that PRD.

3. **Write the epics.** Split its requirements into as many epics as the PRD actually needs, each a chunk of related work — usually 2-4, and **one** when the PRD is a single small release. A handful of clearly-scoped epics is better than a long list of tiny ones, and one honest epic is better than two invented ones. Fill in the template at `${CLAUDE_SKILL_DIR}/templates/epics-template.md`, repeating the epic block for each epic:
   - Keep its headings exactly, and replace every `[placeholder]`.
   - Link the Source PRD to the PRD file.
   - For each epic: a short Title, what it Covers (the PRD requirement IDs, e.g. R1, R2), a Description, Done when, and the line `**Stories:** (to be filled in)`.
   - If the PRD doesn't give the information for a field, write "Not known yet". Never invent numbers, quotes, competitors or dates.

4. **Save it** to `docs/epics/<slug>-epics.md` in the folder I'm working in.
   - Before saving, if that file already exists, ask me (as clickable options if you can): **Overwrite it** / **Save as a new version** / **Cancel**. Don't ask if I already told you to overwrite.
   - Save as a new version: use the slug `<slug>-v2`, or the next number not already used by any file in `docs/`, and tell me the new slug.
   - Cancel: write nothing and stop.

5. **Prove full coverage.** After writing the epics, list every Must Have requirement from the PRD next to the epic that covers it. Warn me about any requirement covered by no epic, or by more than one.

6. **Offer to sync.** Show each epic's title and a one-line summary, then ask me (clickable options): "I've created these epics — please review them. Do you want to sync them to the board?" **Yes** / **Not now**
   - Yes: run `/sync-to-board` on the epics file you just wrote. It shows its own preview and asks me to approve.
   - Not now: tell me I can run `/sync-to-board docs/epics/<slug>-epics.md` later.
   - Ask this every time, also when `/discovery` runs this skill.

7. **Finish.** Tell me the file you created and suggest I run `/epics-to-stories docs/epics/<slug>-epics.md` next.

## Unattended runs

When the run is unattended (the request says UNATTENDED, or `factory.mjs` started it), nobody is
there to answer: never ask and never wait for approval. Wherever this skill would ask, take the
safe default — a new version rather than overwriting, Yes to syncing, the epic a request clearly
fits (otherwise standalone), your own best reading instead of clarifying questions — and still
show any preview you'd have shown. List every decision you made this way at the end of your
output, so a person can review them afterwards.
