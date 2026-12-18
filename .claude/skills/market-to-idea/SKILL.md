---
name: market-to-idea
description: Turn a short idea or a brief file into an idea doc from the skill's idea template, saved to docs/ideas/<slug>-idea.md. Usage: /market-to-idea [idea-or-brief-path] [slug]
---

# Market to Idea

Turns a raw idea, or a one-page brief file in this folder, into a structured idea document.

Invoked as `/market-to-idea [a short idea description, or the path to a brief file in this folder] [slug]`. Both arguments are optional.

## Steps

Keep a task list of this skill's steps (your to-do or task tool): add one item per numbered step below, in your own short words, mark each in progress and then done as you go. The board's assembly line shows that list as this stage's steps.

1. **Get the idea.**
   - If I pointed at a file, read that file. If I gave a plain description, use that.
   - If I gave nothing, ask me for the idea (as clickable options if you can): offer the `.md` brief files in this folder's root, plus an option to describe an idea in my own words.

2. **Ask before guessing.** If my input is only a sentence or two, or leaves the problem unclear, ask me up to 3 clarifying questions (in one message, as clickable options if you can) before writing anything. Don't invent a product to fill the gaps.

3. **Pick the slug.** Use the slug I gave. If I didn't give one, suggest a short kebab-case slug from the idea's name (e.g. `bookmarks`) and let me confirm or change it.

4. **Write the idea document.** Fill in the template at `${CLAUDE_SKILL_DIR}/templates/idea-template.md`:
   - Keep its headings exactly, and replace every `[placeholder]`.
   - If the input doesn't give the information for a field, write "Not known yet" (or add it to Open questions).
   - Never invent numbers, quotes, competitors or dates.
   - Name a specific, scoped build, and say what is deliberately left out, rather than a vague aspiration.

5. **Save it** to `docs/ideas/<slug>-idea.md` in the folder I'm working in.
   - Before saving, if that file already exists, ask me (as clickable options if you can): **Overwrite it** / **Save as a new version** / **Cancel**. Don't ask if I already told you to overwrite.
   - Save as a new version: use the slug `<slug>-v2`, or the next number not already used by any file in `docs/`, and tell me the new slug.
   - Cancel: write nothing and stop.

6. **Finish.** Tell me the file you created and suggest I run `/idea-to-prd docs/ideas/<slug>-idea.md` next.

## Unattended runs

When the run is unattended (the request says UNATTENDED, or `factory.mjs` started it), nobody is
there to answer: never ask and never wait for approval. Wherever this skill would ask, take the
safe default — a new version rather than overwriting, Yes to syncing, the epic a request clearly
fits (otherwise standalone), your own best reading instead of clarifying questions — and still
show any preview you'd have shown. List every decision you made this way at the end of your
output, so a person can review them afterwards.
