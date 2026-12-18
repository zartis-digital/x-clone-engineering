---
name: generate-story
description: Write INVEST-checked user stories with checkbox acceptance criteria: 2-5 for one epic, or one for a quick request with no epic. Used by epics-to-stories; never syncs.
---

# Generate Story

Writes INVEST-checked user stories in the shared stories format: for one epic, or for a quick request that has no epic ("Oh, I forgot: add a button there").

## References

- **Rules:** reference/story-rules.md in this skill's own folder — the INVEST self-check, acceptance criteria, what isn't a story
- **Format:** templates/stories-template.md in this skill's own folder — fill it in, keeping its headings exactly and replacing every [placeholder]

## When I activate

- /generate-story [epics file] [epic number]
- /generate-story "a quick request" [slug], for example "Oh, I forgot: add a Copy link button to each tweet"
- "Write the stories for epic 2", "Break this epic into stories", "Add a story for…"
- From /epics-to-stories, once for each epic

## Process

First pick the mode. An epics file (with an epic number) means **From an epic**. A request in my own words means **From a quick request**. If I gave nothing, ask me (clickable options): pick an epic, or "Describe a quick request".

### From an epic

1. **Input:** use the epics file and epic number I gave. If one is missing, offer the files in docs/epics/ (newest first), then that file's epics, as clickable options
2. **Read** the epic (Title, Covers, Description, Done when) and the PRD its epics file links to, including the PRD's Out of Scope section
3. **Write** 2-5 stories that together cover every requirement ID in the epic's Covers line
4. **Check** each story against reference/story-rules.md, and fix it before saving
5. **Save** to docs/stories/<slug>-epic-<N>-stories.md, filled in from the template, starting with a link back to the epic's heading
   - Run by me directly: if the file already exists, ask me (clickable options): Overwrite / Save as a new version (copy the epics file to the next -v2, -v3… slug not used by any file in docs/, and write the stories for that copy) / Cancel
   - Run by another skill: that skill has already decided, so just write the file

### From a quick request

1. **Slug:** use the one I gave. If none, offer the slugs of the files in docs/epics/ (newest first) as clickable options
2. **Clarify:** if the request doesn't say which screen, what should happen or who it's for, ask me up to 3 questions (clickable options), all in one message
3. **Scope:** read the slug's PRD if there is one. If the request is in its Out of Scope section, say so and ask me whether to go on
4. **Write** one story (2-3 only if the request is really several things) and check it against reference/story-rules.md. Covers: the matching requirement ID, or "new request"
5. **Epic:** if it clearly fits an epic in docs/epics/<slug>-epics.md, ask me (clickable options): "Add to Epic N: [title]" / "Keep standalone"
   - Add to Epic N: add it to docs/stories/<slug>-epic-<N>-stories.md as the next Story N.M, and add its link to that epic's Stories list in the epics file
   - Keep standalone, or no epic fits: add it to docs/stories/<slug>-standalone-stories.md as the next Story S.M. If that file doesn't exist, create it from the template, with the title "# Stories: Standalone (no epic)" and the line "**Epic:** none"
   Always add the story. Never overwrite stories already in the file

## Output

Return only the file path and one line per story: its number, title and requirement IDs. Don't repeat the stories' content.

Never sync to a tracker: that's always the calling skill's job, or mine. Only edit the epics file to link a quick request I chose to add to an epic.

If information is missing, write "Not known yet" — never invent numbers, quotes or dates.

## Unattended runs

When the run is unattended (the request says UNATTENDED, or `factory.mjs` started it), nobody is
there to answer: never ask and never wait for approval. Wherever this skill would ask, take the
safe default — a new version rather than overwriting, Yes to syncing, the epic a request clearly
fits (otherwise standalone), your own best reading instead of clarifying questions — and still
show any preview you'd have shown. List every decision you made this way at the end of your
output, so a person can review them afterwards.
