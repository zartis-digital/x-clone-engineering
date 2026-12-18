# Design: Epic XC-16 — Voting and results in the timeline

**Epic:** [Epic 2: Voting and results in the timeline](../../epics/x-clone-polls-epics.md#epic-2-voting-and-results-in-the-timeline) · **Stories:** XC-22, XC-23, XC-24, XC-25, XC-26
**Tracker:** Local board · **Project:** XC
**Design kit:** `design/x-clone-kit.css`, v1 layout (`xc-page`). No `data-theme`, so each file shows light and dark.

Three screens, which are the poll card's three lives: before you vote, after you vote, and after it
closes. All three live inside the ordinary `xc-tweet` card — there is no new page anywhere in this
epic.

---

## Screen 1 — `poll-unvoted.html`: before you vote

**What it shows.** A tweet whose poll is open and unanswered: the choices as buttons, the time
remaining under them, and the tweet's ordinary reply / retweet / like row below that.

**States drawn**
| State | Where | What it shows |
|---|---|---|
| Open, not voted (main) | top | three choices, "Closes in 20 hours", no counts of any kind |
| Long choices | frame 1 | a choice that wraps onto two lines, shown in full |
| Two choices | frame 2 | the smallest poll |
| Keyboard focus | frame 3 | focus ring on a choice, with what a screen reader says |

**Data it needs.** The tweet (author, handle, time, text, image) plus its poll: the choices in the
author's order with stable ids, and the poll's absolute closing time. Whether the viewer has voted —
here, no. Totals are not displayed in this state (see the note on R4 in ADR-001: hiding them is a
presentation rule, not a secrecy guarantee).

**Actions.** Tap a choice to vote (Screen 2) · everything the tweet could already do.

**Accessibility.** The choices are real buttons in a group labelled by the tweet's text, announced
as "choice 2 of 3". Tab order: tweet text → choice 1…n → reply → retweet → like. Focus is visible on
the choice itself. The remaining time is text in the card, not a tooltip or a title attribute.

---

## Screen 2 — `poll-voted.html`: after you vote

**What it shows.** The same card with its choices replaced in place by result rows: each choice with
a bar sized to its share and its percentage, the viewer's own choice marked, and the total votes
with the time remaining.

**States drawn**
| State | Where | What it shows |
|---|---|---|
| Voted (main) | top | 31 / 54 / 15%, "Your choice" on the middle row, 1,284 votes |
| Everything on one choice | frame 1 | 100% and 0%, the 0% row still present with an empty bar |
| No votes yet | frame 2 | every choice at 0%, no error |
| Vote failed | frame 3 | an alert and the choices back as buttons — never results |
| The author's own view | frame 4 | identical to everyone else's: no names, no breakdown |

**Data it needs.** Per-choice totals, the overall total, and which choice is the viewer's. Nothing
that identifies any voter — that absence is the point of XC-26.

**Actions.** None. After voting the card has no controls of its own; the tweet's own actions carry
on working. There is deliberately nothing to change or undo a vote with.

**Accessibility.** Each result row is read as its label and its share as text ("Spaces, 54 percent,
your choice"), so the bar is decoration, not the information. "Your choice" is part of that text,
not a colour alone. When the card switches from choices to results, focus moves to the result row
for the choice just voted for, and the change is announced once.

---

## Screen 3 — `poll-closed.html`: after it closes

**What it shows.** The final result, to everyone, voter or not. The countdown is replaced by "Final
result" and the bars are drawn in the muted colour instead of the accent, so a closed poll doesn't
read as a live one.

**States drawn**
| State | Where | What it shows |
|---|---|---|
| Closed, never voted (main) | top | the result, and nothing tappable |
| Closed, I voted | frame 1 | the same, with "Your choice" kept |
| Closed while on screen | frame 2 | "This poll has just closed", card swapped in place |
| Tapped as it closed | frame 3 | a plain sentence, no vote recorded, result shown |
| Closed with no votes | frame 4 | every choice 0%, "No votes · Final result" |

**Data it needs.** The same poll object; the closing time has passed. The "tapped as it closed"
state needs the server's refusal reason, so the card can say what happened instead of showing an
error.

**Actions.** None — that is the requirement. The rows are not buttons and are not in the tab order.

**Accessibility.** The closed state is announced as text ("Poll closed. Final result."), not implied
by colour. The automatic open→closed swap announces itself once, politely, and does not steal focus.

---

## Acceptance criteria → screen and state

| Story | Criterion | Screen | State |
|---|---|---|---|
| XC-22 | Options tappable, with time remaining | `poll-unvoted.html` | Open, not voted |
| XC-22 | No percentages, bars or counts before voting | `poll-unvoted.html` | Open, not voted |
| XC-22 | Byline, media, like / retweet / reply unchanged | `poll-unvoted.html` | Open, not voted (+ the ordinary tweet below it) |
| XC-22 | Long options shown in full, none hidden | `poll-unvoted.html` | Long choices (frame 1) |
| XC-22 | Screen reader reads question, options, time left; keyboard moves between them | `poll-unvoted.html` | Keyboard focus (frame 3) |
| XC-23 | One tap votes and the card shows results straight away | `poll-voted.html` | Voted |
| XC-23 | My choice is still identifiable later | `poll-voted.html` | Voted — "Your choice" |
| XC-23 | No control to change or undo | `poll-voted.html` | Voted (annotated: the card has no such control) |
| XC-23 | A failed vote says so and leaves the options tappable | `poll-voted.html` | Vote failed (frame 3) |
| XC-23 | Vote by keyboard; the recorded vote is announced | `poll-voted.html` | Accessibility section above |
| XC-24 | Every choice has a bar and a percentage | `poll-voted.html` | Voted |
| XC-24 | Percentages cover every option and total 100% | `poll-voted.html` | Voted (31 + 54 + 15) |
| XC-24 | All on one option: 100% and 0%, empty bars | `poll-voted.html` | One choice (frame 1) |
| XC-24 | No votes yet: all 0%, no error | `poll-voted.html` | No votes (frame 2) |
| XC-24 | Shares read as text to a screen reader | `poll-voted.html` | Accessibility section above |
| XC-25 | Closed: says so, shows results, including to non-voters | `poll-closed.html` | Closed, never voted |
| XC-25 | A closed poll's options can't be tapped | `poll-closed.html` | Closed, never voted (plain rows, out of the tab order) |
| XC-25 | Switches to closed on screen, no reload or scroll | `poll-closed.html` | Closed while on screen (frame 2) |
| XC-25 | Tapping as it closes: told, not errored; no vote kept | `poll-closed.html` | Tapped as it closed (frame 3) |
| XC-25 | Closed state announced as well as results | `poll-closed.html` | Accessibility section above |
| XC-26 | No voter named, before or after voting | `poll-unvoted.html`, `poll-voted.html` | every state — there is no element for it |
| XC-26 | The author sees the same card as everyone | `poll-voted.html` | Author's own view (frame 4) |
| XC-26 | A closed poll shows no names either | `poll-closed.html` | every state |
| XC-26 | No voter names in text or labels | `poll-voted.html` | Accessibility section above |

---

## Open questions

Decisions made without asking (unattended run), for the PO to confirm:

1. **What a closed poll looks like** — open in the PRD, and answered here as: muted bars instead of
   accent ones, "Final result" instead of a countdown, rows that are not buttons and not focusable.
   This is the design's proposal, not a decision already taken.
2. **How results read to a screen reader** — also open in the PRD. Drawn as "choice, percent, your
   choice" text per row, with the bar purely decorative. The alternative the PO may prefer is raw
   counts ("712 of 1,284"), which would change the row text but not the layout.
3. **The "Your choice" marker** is Nice to Have N2, but XC-23 requires that my choice stays
   identifiable to me, so some marker is needed. Drawn as a small pill next to the label — readable
   without colour.
4. **The total vote count** ("1,284 votes") is Nice to Have N1, drawn because the figure has to be
   fetched for the percentages anyway. Dropping it changes one line of the card.
5. **Rounding** — the drawn percentages are whole numbers that sum to 100 (31/54/15, 29/57/14). The
   rounding rule itself is an open question on the PRD; the design only assumes whole numbers and
   that they are made to total 100.
6. **Can the author vote in their own poll?** Still open. Frame 4 draws the author having *not*
   voted (no "Your choice"), which is correct either way.
7. **The kit has no poll component** — the rows and bars here are composed from the kit's tokens
   inline. They should become `.xc-poll` classes in `x-clone-kit.css` when this is built.
8. **The API was not read** in this unattended run, so the states follow the PRD and brief alone.
   Whether the API can report the viewer's own vote (which XC-23 and XC-26 both need) is still the
   PRD's third open question.
