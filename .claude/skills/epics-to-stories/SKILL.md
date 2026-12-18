---
name: epics-to-stories
description: Turn an epics file (docs/epics/<slug>-epics.md) into user stories one epic at a time via /generate-story, linked both ways, offering a board sync per epic.
---

# Epics to Stories

Works through an epics file one epic at a time: `/generate-story` writes each epic's stories, this skill links them into the epics file and offers to sync them to the board.

Invoked as `/epics-to-stories [docs/epics/<slug>-epics.md]`. The file is optional.

## Steps

Keep a task list of this skill's steps (your to-do or task tool): add one item per numbered step below, in your own short words, mark each in progress and then done as you go. The board's assembly line shows that list as this stage's steps.

1. **Pick the epics file.** Use the file I gave. If I didn't say which file, list the files in `docs/epics/` (newest first) and ask me to pick one (as clickable options if you can). Work out the slug from the file name (`docs/epics/<slug>-epics.md`); don't ask me for it. Read that file and edit it in place in `docs/epics/`, never an attached copy.

2. **Overwrite or new version (once, up front).** If story files for this slug already exist in `docs/stories/`, ask me (as clickable options if you can): **Overwrite them** / **Save as a new version** / **Cancel**. Don't ask if I already told you to overwrite.
   - Save as a new version: copy the epics file to `docs/epics/<slug>-v2-epics.md` (or the next number not already used by any file in `docs/`), tell me the new slug, and write the stories for that copy.
   - Cancel: write nothing and stop.

3. **For each epic in the epics file, in order:**
   1. Run `/generate-story` for this epic (the epics file and the epic number N). It writes `docs/stories/<slug>-epic-<N>-stories.md`, starting with a link back to this epic's heading. This skill has already decided overwrite or new version, so `/generate-story` just writes the file.
   2. Update this epic's Stories line in the epics file (`**Stories:** (to be filled in)`) to a bullet list of links to the new stories, one per story, each pointing at the story's heading in its stories file, for example `- [Story 1.1: Sign up with email](../stories/<slug>-epic-1-stories.md#story-11-sign-up-with-email)`.
   3. Check whether this epic has a `**Work Item:**` line in the epics file.
   4. Ask me (clickable options): "Do you want to sync Epic N's stories to the board?" **Yes** / **Yes, for all remaining epics** / **Not now**. If the epic has no Work Item line yet, say so in the same message: Yes then syncs the epics file first.
      - Yes, for all remaining epics: treat every later epic in this run as Yes, without asking again.
   5. Yes: if the epic has no Work Item line, run `/sync-to-board` on the epics file first. Then run `/sync-to-board` on that stories file. Its Epic link points to the epic's heading, so the parent comes from the epic's Work Item line.
   6. After syncing, add each story's key after its link in the epic's Stories list, for example `- [Story 1.1: Sign up with email](…) · XC-2`.

   Then move to the next epic.

4. **Check the links.** After updating the links, check every link in the epics file and in the story files points to a file and a heading that exist (headings become anchors the usual Markdown way: lowercase, punctuation removed, spaces turned into dashes). Fix any that don't, and tell me what you fixed.

5. **Finish.** List the story files you created, how many stories each has, and which epics were synced.

## Rules

- Ask the sync question every time, also when `/discovery` runs this skill. The md files are always written first; syncing is always my choice.
- Keep the links both ways: each story file starts with a link back to its epic, and each epic's Stories list links to its stories.
- `/generate-story` owns the stories format. Don't write stories yourself.

## Unattended runs

When the run is unattended (the request says UNATTENDED, or `factory.mjs` started it), nobody is
there to answer: never ask and never wait for approval. Wherever this skill would ask, take the
safe default — a new version rather than overwriting, Yes to syncing, the epic a request clearly
fits (otherwise standalone), your own best reading instead of clarifying questions — and still
show any preview you'd have shown. List every decision you made this way at the end of your
output, so a person can review them afterwards.
