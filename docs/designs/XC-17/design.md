# Design: Epic XC-17 — Live results

**Epic:** [Epic 3: Live results](../../epics/x-clone-polls-epics.md#epic-3-live-results) · **Stories:** XC-27, XC-28
**Tracker:** Local board · **Project:** XC
**Design kit:** `design/x-clone-kit.css`, v1 layout (`xc-page`). No `data-theme`.

One screen. This epic adds no new furniture to the poll card — it is the same card from XC-16 with
its numbers moving — so the design is about what changes, what must never change, and what the card
says when an update can't be trusted.

---

## Screen — `poll-live.html`: results that move

**What it shows.** The same poll twice down the page, a moment apart, so the difference is the
design: 1,284 votes at 31 / 54 / 15 becomes 1,331 votes at 30 / 56 / 14, with no reload and no
scroll in between.

**States drawn**
| State | Where | What it shows |
|---|---|---|
| Totals before (main) | top | 1,284 votes, "Your choice" on Spaces |
| Totals after | below it | 1,331 votes, same row order, same marker |
| Connection dropped | frame 1 | the last totals kept, "as of a moment ago" added |
| Poll closed | frame 2 | muted closed styling, updates stop |
| Vote refused after tapping | frame 3 | the server's answer wins, said in a sentence |
| A late update | frame 4 | nothing drawn — the rule, written down so it gets tested |

**What must not change when totals move**
- Row order. Rows stay in the author's order and never re-sort by share, or the card would be
  unreadable while it updates.
- "Your choice". It stays on the choice the server recorded, through every update.
- Focus. An update never moves focus or closes anything the reader has open.
- Height. Rows keep their size, so the timeline below never jumps while someone is reading.

**Data it needs.** Per-choice totals, the overall total, the viewer's own choice, and a version or
timestamp on every answer so an older one can be dropped. Which mechanism delivers it — polling,
SSE or sockets — is undecided (ADR-002) and this design deliberately doesn't depend on the answer:
nothing in the card names or reveals the transport.

**Actions.** None new. The reader votes (XC-16) and then watches.

**Accessibility.** This is the part that can go wrong quietly. Updating totals are **not** in an
assertive live region: a bar that changes every few seconds would talk over a screen-reader user
continuously. The result rows are polite at most, and the recommendation here is that moving totals
are not announced at all — the reader hears the current figures whenever they read the row. The
events that *are* announced, once each, are the ones that change what the reader can do: the poll
closing, a vote being refused, and the connection coming back after being lost. The transition when
a poll closes does not move focus.

---

## Acceptance criteria → screen and state

| Story | Criterion | Screen | State |
|---|---|---|---|
| XC-27 | Someone else's vote moves the bars with no reload or scroll | `poll-live.html` | Totals before → Totals after |
| XC-27 | The server's totals win over what was on screen | `poll-live.html` | Vote refused (frame 3) — the clearest case of the rule |
| XC-27 | A closed poll stops changing and keeps its result | `poll-live.html` | Poll closed (frame 2) |
| XC-27 | A dropped connection keeps the last totals and resumes | `poll-live.html` | Connection dropped (frame 1) |
| XC-27 | A screen reader isn't interrupted by moving results | `poll-live.html` | Accessibility section above |
| XC-28 | My choice stays marked through every update | `poll-live.html` | Totals before → after, marker unmoved |
| XC-28 | My vote is counted once, however many updates arrive | `poll-live.html` | Totals after (the count rises by other people's votes, not by mine repeating) |
| XC-28 | Results never move backwards | `poll-live.html` | Late update (frame 4) |
| XC-28 | A refused vote settles on the server's answer and says why | `poll-live.html` | Vote refused (frame 3) |

---

## Open questions

Decisions made without asking (unattended run):

1. **How often "live" is.** The PRD says the bars move; it doesn't say within how long, and ADR-002
   leaves the interval open. The screens show two states, not a rate. The PO should see the chosen
   interval and agree it reads as live — at the slow end this feature stops being worth its cost.
2. **Moving totals are not announced.** The design chooses silence over a polite live region for the
   numbers themselves, because repeated announcements make the card unusable with a screen reader.
   This is a real accessibility trade-off and the PO may want to hear the alternative (announce once,
   on a long interval).
3. **Rows never re-sort.** Nothing in the stories says so; the design fixes it because a card that
   reorders itself while being read is unusable. Worth confirming it matches what the PO pictured.
4. **"as of a moment ago"** is this design's wording for stale totals. Any phrasing works as long as
   the card never empties its bars or shows an error for a failed update.
5. **The refusal reasons** drawn are "you had already voted" and "the poll had just closed" (the
   latter in XC-16's closed screen). If the API can't distinguish them, both collapse into one
   sentence and the card can't be this specific — that depends on the data contract in ADR-001.
6. **The API was not read.** No access in this unattended run, so whether any live mechanism exists
   at all is untouched — it remains the PRD's second open question and the largest risk in the
   release. If the answer is "there is none", this epic is the one to defer: XC-15, XC-16 and XC-18
   stand without it.
