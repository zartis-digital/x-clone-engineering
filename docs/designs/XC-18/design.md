# Design: Epic XC-18 — The poll card everywhere

**Epic:** [Epic 4: The poll card everywhere](../../epics/x-clone-polls-epics.md#epic-4-the-poll-card-everywhere) · **Stories:** XC-29, XC-30, XC-31
**Tracker:** Local board · **Project:** XC
**Design kit:** `design/x-clone-kit.css`, v1 layout (`xc-page`).

Three screens. This epic draws no new card — it takes the card from XC-15, XC-16 and XC-17 and shows
it in the conditions that break components: the other themes, no mouse, and a narrow screen. Each
screen is a checklist someone can hold up against the built thing.

---

## Screen 1 — `poll-themes.html`: light, dim and dark

**What it shows.** Three frames side by side, each pinned to a theme with `data-theme`, each holding
the same three card states: unvoted, voted (at the extremes — 100% and 0%), and closed.

**States drawn**
| State | Where | What it shows |
|---|---|---|
| Light | frame 1 | unvoted, voted at 100/0, closed |
| Dim | frame 2 | the same three |
| Dark | frame 3 | the same three |

**Data it needs.** None beyond a poll. This screen is about colour, not content.

**Actions.** Switching theme — which is why the card holds no colour of its own: every value comes
from the kit's variables, so a switch can't leave a stale colour behind.

**The rule this screen fixes.** The bar fill is the accent colour at low opacity over the card's
secondary background, and the closed bars use the muted text colour instead. That keeps three things
true in all three themes: the fill is visible against the row, the row is visible against the card,
and open and closed polls don't look alike.

**Accessibility.** Contrast of label text over a filled bar is the thing to check first, and in
particular over a 100% fill, where the label sits entirely on the fill rather than next to it.

---

## Screen 2 — `poll-keyboard.html`: keyboard and screen reader

**What it shows.** The tab order drawn onto a poll tweet as numbered pills (a mockup annotation, not
part of the card), and a panel giving the actual words a screen reader says in each state.

**States drawn**
| State | Where | What it shows |
|---|---|---|
| Focus order (main) | top | choices 1–3, then reply, retweet, like |
| What a screen reader says | card below | before voting, on voting, after voting, on closing, while results move |
| Focus after voting | frame 1 | the focus ring on the result row for the choice just made |
| Closed | frame 2 | rows that are text, not controls, and not in the tab order |

**Data it needs.** The viewer's own vote, so "your choice" can be a word in the announcement rather
than a colour.

**Actions.** Vote by keyboard; move through and past the poll.

**The rules this screen fixes.**
- Every share is in the text. The bar is decoration — a reader who never sees it misses nothing.
- After voting the choices stop being buttons, so focus would be lost; it moves to the result row
  for the choice just made, which is also what is announced.
- Moving totals are **not** announced (see XC-17). What is announced, once each: the vote being
  counted, the poll closing, a vote being refused.
- A closed poll has nothing focusable. Nothing that can't be voted on pretends it can.

---

## Screen 3 — `poll-phone.html`: phone width

**What it shows.** Four phone-width frames: four choices unvoted, a choice that wraps, results after
voting, and a closed poll.

**States drawn**
| State | Where | What it shows |
|---|---|---|
| Four choices | frame 1 | all four plus the tweet's actions, no sideways scrolling |
| A choice that wraps | frame 2 | the row grows; never an ellipsis |
| Results | frame 3 | label and percentage, with the percentage's space reserved |
| Closed | frame 4 | "2,041 votes · Final result" at narrow width |

**Data it needs.** The same poll. Nothing is dropped on a phone: the card has no mobile variant.

**Actions.** Tapping a choice with a thumb.

**The rules this screen fixes.** Each choice is at least 44px tall with 8px between rows, so
neighbouring choices can't both be hit. The percentage keeps its own space at the end of the row, so
a long label wraps or truncates before the number does — the number never does. "Your choice"
shortens to "Yours" at this width.

---

## Acceptance criteria → screen and state

| Story | Criterion | Screen | State |
|---|---|---|---|
| XC-29 | Options, bars, percentages, time left, closed state legible in light and dark | `poll-themes.html` | Light / Dim / Dark frames |
| XC-29 | Bar fill distinguishable from row and card in both themes | `poll-themes.html` | all three frames (voted rows) |
| XC-29 | Switching theme redraws correctly, nothing left over | `poll-themes.html` | the three frames are the same markup under three themes |
| XC-29 | 0% and 100% both still read as bars | `poll-themes.html` | the voted block in each frame |
| XC-29 | Uses only the design kit, so it follows the theme like every tweet | `poll-themes.html` | the rule above — no colour is written into the card |
| XC-30 | Reach every option, vote and move on by keyboard, focus visible | `poll-keyboard.html` | Focus order (main) |
| XC-30 | Screen reader announces options, whether I voted, open or closed, each share | `poll-keyboard.html` | What a screen reader says |
| XC-30 | Results available as text, not only a bar width | `poll-keyboard.html` | What a screen reader says — after voting |
| XC-30 | Live updates don't interrupt or repeat | `poll-keyboard.html` | What a screen reader says — while results move |
| XC-31 | Four options readable at phone width, no sideways scrolling | `poll-phone.html` | Four choices (frame 1) |
| XC-31 | Each option big enough to tap; neighbours not hit | `poll-phone.html` | Four choices (frame 1) — 44px rows, 8px gaps |
| XC-31 | A wrapping option shows in full, bar and percentage still aligned | `poll-phone.html` | A choice that wraps (frame 2), Results (frame 3) |
| XC-31 | Results, time left and closed state readable, not cut off | `poll-phone.html` | Results (frame 3), Closed (frame 4) |

---

## Open questions

Decisions made without asking (unattended run):

1. **Three themes, not two.** XC-29 says light and dark; the kit also has "dim", and the app's theme
   control offers all three, so the design covers three. If dim is not shipping, frame 2 is simply
   unused.
2. **The minimum tap target is 44px.** No requirement names a figure; the design fixes one so the
   criterion "big enough to tap accurately" can actually be checked. The PO or design lead may prefer
   a different number.
3. **"Your choice" shortens to "Yours" on a phone.** A space-saving decision, not in any story. If
   the wording matters, say so and both widths can use the full phrase.
4. **Moving totals are not announced** to a screen reader, repeated here from XC-17 because this is
   the epic that owns accessibility. It is a deliberate trade-off against XC-30's "doesn't interrupt"
   criterion and is the one item here most worth the PO's attention.
5. **Contrast was reasoned, not measured.** No browser was available in this unattended run, so no
   screenshots were taken and no contrast figures were computed. The label-over-a-100%-fill case is
   flagged as the first thing to measure when someone can open these files.
6. **No PNGs.** This repo has no `src/frontend/` and no Playwright, so the design is the HTML. Open
   the files in a browser to review them; they need no server and load nothing from the internet.
7. **The kit has no poll component.** As in XC-15 and XC-16: these rows are composed from kit tokens
   inline and should become `.xc-poll` classes in `x-clone-kit.css` when built — which is also what
   makes XC-29's last criterion ("uses only the design kit") literally true rather than nearly true.
