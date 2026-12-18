---
name: idea-to-prd
description: Turn an idea doc (docs/ideas/<slug>-idea.md) into a PRD from the skill's template, with an engineering-lead feasibility review, saved to docs/prds/<slug>-prd.md.
---

# Idea to PRD

Expands an idea document into a simple PRD, has an engineering lead review it for feasibility, then saves it.

Invoked as `/idea-to-prd [docs/ideas/<slug>-idea.md]`. The file is optional.

## Steps

Keep a task list of this skill's steps (your to-do or task tool): add one item per numbered step below, in your own short words, mark each in progress and then done as you go. The board's assembly line shows that list as this stage's steps.

1. **Pick the idea file.** Use the file I gave. If I didn't say which file, list the files in `docs/ideas/` (newest first) and ask me to pick one (as clickable options if you can). Work out the slug from the file name (`docs/ideas/<slug>-idea.md`); don't ask me for it.

2. **Read** that idea file.

3. **Draft the PRD.** Fill in the template at `${CLAUDE_SKILL_DIR}/templates/prd-template.md`:
   - Keep its headings exactly, and replace every `[placeholder]`.
   - Sections: Problem, Goals, Users, Requirements (split into Must Have and Nice to Have, with IDs R1, R2… and N1, N2…), Out of Scope, Open Questions.
   - Link the Source idea to the idea file.
   - If the idea doesn't give the information for a field, write "Not known yet" (or add it to Open Questions). Never invent numbers, quotes, competitors or dates.

4. **Out of Scope always names at least one thing.** If nothing obvious is out of scope, ask me what to exclude before saving the PRD. Never save an empty Out of Scope section.

5. **Check the output file.** If `docs/prds/<slug>-prd.md` already exists, ask me (as clickable options if you can): **Overwrite it** / **Save as a new version** / **Cancel**. Don't ask if I already told you to overwrite.
   - Save as a new version: use the slug `<slug>-v2`, or the next number not already used by any file in `docs/`, and tell me the new slug. Use that slug for every file below.
   - Cancel: write nothing and stop.

6. **Feasibility review (before saving the PRD).**
   - Start a fresh general-purpose subagent (not a fork of this conversation). Give it only: `${CLAUDE_SKILL_DIR}/reviewers/engineering-lead.md` as its instructions, the draft PRD, and `CLAUDE.md`. For any ADRs it drafts, also give it `${CLAUDE_SKILL_DIR}/reviewers/adr-template.md`.
   - If subagents aren't available, do the same review yourself as a separate step, following `${CLAUDE_SKILL_DIR}/reviewers/engineering-lead.md`, before saving.
   - Save the feasibility note to `docs/reviews/<slug>-feasibility.md`.
   - Save each ADR the reviewer drafted to `docs/adrs/<slug>-adr-<NNN>-<short-title>.md` (NNN = the next free three-digit number in `docs/adrs/`), and list them in the feasibility note. Every ADR stays **Proposed**: never mark one Accepted, only the team can. Write "Not known yet" instead of inventing facts.
   - Add each of the reviewer's top concerns to the PRD's Open Questions, marked "(engineering lead)".
   - Don't change any requirement because of the review. That's the product owner's call.

7. **Save the PRD** to `docs/prds/<slug>-prd.md` in the folder I'm working in.

8. **Finish.** Tell me the PRD file, the feasibility note and any ADRs you created, say whether the review ran as a subagent, and suggest I run `/prd-to-epics docs/prds/<slug>-prd.md` next.

## Unattended runs

When the run is unattended (the request says UNATTENDED, or `factory.mjs` started it), nobody is
there to answer: never ask and never wait for approval. Wherever this skill would ask, take the
safe default — a new version rather than overwriting, Yes to syncing, the epic a request clearly
fits (otherwise standalone), your own best reading instead of clarifying questions — and still
show any preview you'd have shown. List every decision you made this way at the end of your
output, so a person can review them afterwards.
