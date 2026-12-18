---
name: design
description: Design every screen an epic or story needs, before any code - HTML mockups in the X clone's own look (the design kit), on the epic and its stories in the tracker, for the PO to check. Usage /design <EPIC-KEY, STORY-KEY or epics file>
argument-hint: <EPIC-KEY, STORY-KEY or docs/epics/<slug>-epics.md>
---

# Design the screens

The last stage of Discovery: a designer's job, done before anyone builds. A PO approves a feature by
**looking** at it, and an engineer builds from the same pictures, so every screen the stories need
is drawn in the app's own look and put on the tickets. Usage: `/design <KEY>` — an epic (every story
in it), one story, or an epics file (each epic in it). It never writes app code, never edits the
stories or the PRD, and never moves a ticket: when a story's design is saved, the board moves it to
Ready for Approval by itself, where the PO approves it.

## Steps

Keep a task list of this skill's steps (your to-do or task tool): add one item per numbered step below, in your own short words, mark each in progress and then done as you go. The board's assembly line shows that list as this stage's steps.

1. **Read the work.** The stories (`docs/stories/`) with their acceptance criteria, their epic, and
   the PRD they cover (`docs/prds/`): its scope, out-of-scope list and non-functional requirements.
   If the tickets have comments from a person since the last design, those are changes to make.
2. **Read the look.** `design/README.md` and `design/x-clone-kit.css`: the kit's classes are the
   app's layout, colours and components. If this repo has the app (`src/frontend/`), also read the
   components the screens sit next to, and `CODEBASE_MAP.md` and `docs/exploration/` if they exist,
   so a screen extends what's there rather than inventing a second version of it.
3. **Read the API, never guess it.** If the app runs (`curl -s http://localhost:5173/api/openapi.json`),
   read the endpoints and live events each screen needs. Otherwise use what the brief and PRD say.
   A screen that needs something the API doesn't have is an open question, not a silent assumption.
4. **Write the design note**, `docs/designs/<EPIC-KEY>/design.md`: one section per screen with what
   it shows, its states (loading, empty, error, success), the data and actions it needs, its
   accessibility (headings, labels, focus order, keyboard), and a table mapping every acceptance
   criterion to the screen and state that shows it. End with **Open questions**.
5. **Draw each screen**, `docs/designs/<EPIC-KEY>/<screen>.html`: start from
   `design/screen-template.html`, link `../../../design/x-clone-kit.css`, keep the app's layout
   around it, and use realistic content — names, tweets, counts, error messages — never lorem ipsum.
   Show the main state; put the other states that matter side by side with `.xc-frames`, and label
   anything a picture can't show with `.xc-note`. Leave `data-theme` off `<html>` (one file gives
   light and dark), and load nothing from the internet: the kit is all you need.
6. **Pictures, where there's a browser.** If this repo has `src/frontend/` with Playwright, take two
   per screen from `src/frontend` — desktop in light, phone in dark — and look at each with the Read
   tool; fix anything cut off or unreadable and take it again:

   ```sh
   pnpm exec playwright screenshot --viewport-size="1280,800" --full-page \
     "file://<repo>/docs/designs/<KEY>/<screen>.html" ../../docs/designs/<KEY>/<screen>-desktop.png
   pnpm exec playwright screenshot --device="iPhone 13" --color-scheme=dark --full-page \
     "file://<repo>/docs/designs/<KEY>/<screen>.html" ../../docs/designs/<KEY>/<screen>-phone.png
   ```

   Without a browser, the HTML files are the design: preview them if you can, and skip the PNGs.
7. **Put them on the tickets**, in the tracker named in `docs/tracker/tracker.md`. The epic gets
   every screen; each story gets the screens it needs.
   - **Local board:** each ticket's `design` is
     `{ "note": "docs/designs/<KEY>/design.md", "screens": [{ "title", "html", "images"? }] }`, with
     paths from the repo root (`images` only if you took PNGs). If the board server answers
     (`curl -s http://localhost:<port>/api/health`, port from `.board-server.json`, else 4000), set
     it with `PUT /api/items/<KEY>/design` (or the board's MCP tool, if the repo has one). If it
     doesn't, nothing else is writing the board: set the `design` field of each item in
     `docs/tracker/board-data.js` yourself, set each designed story that is still `New` to
     `Ready for Approval` (what the board does on a save), and change nothing else in that file.
   - **Jira or another tracker:** a comment on the epic and on each story naming its screens and
     their paths, with the HTML (and PNGs) attached when the tracker's tools can attach files.

End with the screens, the story each covers, and the open questions.

## Rules

- The design note is the contract the build follows; the pictures are what people check. Keep them
  in step: a change to one is a change to the other.
- No app code, no new dependencies, no scripts. Never edit the stories, the epics or the PRD: a
  story that can't be designed as written is an open question for the PO.
- **Unattended** (the request says UNATTENDED): ask nothing. Make the call, and list every decision
  under Open questions so the PO sees it at the check.
