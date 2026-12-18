# Backlog version: x-clone-v3

Which version of the PRD, epics, stories and designs in `docs/` this repo builds. Don't edit the
story or design text here: a story or a screen that looks wrong is a question for the product
owner. Building only changes the board state (status and comments, through `board-server.mjs`).

- **Source:** `zartis-digital/x-clone-product`, `examples/` (x-clone-v3, the synced hand-off, with
  a design per epic from `/design`) and its design kit `design/`
- **Source commit:** product branch `feature/design-stage` (designs added); before that, `1d1f913`,
  merged to `main` as `f79f6bb` (PR #1). Replace with the merge commit once the design stage is merged
- **Copied:** 2026-11-13
- **Contract:** hand-off contract v0.5.3 (eight states; a design per epic, on every ticket; the stories
  designed, in Ready for Approval, where the product track ends)
- **Path change:** `examples/…` became `docs/…` in links, board sources and design paths
- **Status:** every story is in Ready for Approval, as the product track leaves it (contract v0.5.2 §2);
  approving them (to Ready for Dev) is the workshop's first step; nothing else changed

| File | SHA-256 (first 12) |
|---|---|
| `design/README.md` | `0f33598a9910` |
| `design/screen-template.html` | `d569f4ac4fab` |
| `design/x-clone-kit.css` | `52b6c0861af2` |
| `docs/designs/XC-1/design.md` | `6c9e563abe68` |
| `docs/designs/XC-1/sign-in.html` | `cfb88e21446f` |
| `docs/designs/XC-1/sign-up.html` | `4a83a383a51a` |
| `docs/designs/XC-2/compose.html` | `cfe89695c5df` |
| `docs/designs/XC-2/design.md` | `c7cf9ea577e0` |
| `docs/designs/XC-2/home-timeline.html` | `4ed84430993f` |
| `docs/designs/XC-3/design.md` | `ff56dd783c98` |
| `docs/designs/XC-3/inline-replies.html` | `e1013465776c` |
| `docs/designs/XC-3/like-retweet.html` | `47c09cf714cf` |
| `docs/designs/XC-4/design.md` | `60dc2eb423fb` |
| `docs/designs/XC-4/phone.html` | `94d3c453420e` |
| `docs/designs/XC-4/themes.html` | `1f27063b8c24` |
| `docs/epics/x-clone-v3-epics.md` | `1c60104da43f` |
| `docs/ideas/x-clone-v3-idea.md` | `4b0877f9ad30` |
| `docs/prds/x-clone-v3-prd.md` | `38b8c9e0931d` |
| `docs/stories/x-clone-v3-epic-1-stories.md` | `ec29b2f94fe9` |
| `docs/stories/x-clone-v3-epic-2-stories.md` | `e988ce87ed17` |
| `docs/stories/x-clone-v3-epic-3-stories.md` | `d84e5d4dc684` |
| `docs/stories/x-clone-v3-epic-4-stories.md` | `f39618094718` |
| `docs/tracker/board-data.js` | `57558c756160` |
| `docs/tracker/tracker.md` | `5d940b75a38e` |

Instructors update this backlog through `x-clone-program` (`PROPAGATE.md`); never edit these
files by hand.

## Polls (x-clone-polls)

The product track's last run, so this board starts where product ends: the polls brief
(`docs/tracker/briefs/polls-brief.md`), discovered unattended from the board (product Part 9), with its
idea, PRD, ADRs, feasibility review, epics, stories and designs.

- **Source:** product track dry run, 18 Dec 2026 (`x-clone-product` `feature/board-timing` at `49bc8c7`,
  discovery 08:15 to 08:38, 4 epics, 13 stories, every story designed, in Ready for Approval)
- **Renumbered:** keys +14 (product's XC-1–XC-17 are XC-15–XC-31 here, design folders too), so they follow
  x-clone-v3 on one board; nothing else changed
- **Status:** every story in Ready for Approval, as product leaves it
- **Blocked on the API:** the shared API has no polls (no route, and `POST /api/tweets` takes no poll), the PRD's
  first open question. A factory build of XC-19 on 18 Dec stopped before writing code and said so
