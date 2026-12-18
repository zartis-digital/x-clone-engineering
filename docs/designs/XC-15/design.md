# Design: Epic XC-15 — Creating a poll in the composer

**Epic:** [Epic 1: Creating a poll in the composer](../../epics/x-clone-polls-epics.md#epic-1-creating-a-poll-in-the-composer) · **Stories:** XC-19, XC-20, XC-21
**Tracker:** Local board · **Project:** XC
**Design kit:** `design/x-clone-kit.css`. Screens are drawn in the v1 layout (`xc-page` — a top bar over one column), because this product has no nav rail, profile or notifications.

Two screens. Both leave `data-theme` off, so one file shows light and dark.

---

## Screen 1 — `composer-poll.html`: the composer with a poll

**What it shows.** The existing tweet composer with a poll editor open inside it: the choices as
labelled text fields, an "Add a choice" control, a count of how many choices are used, the duration
control, and "Remove poll". The composer's own tools (Image, Poll, the character counter, Post) stay
where they are.

**States drawn**
| State | Where | What it shows |
|---|---|---|
| Poll editor open (main) | top of the page | three choices typed, one focused, duration chosen, Post available |
| No poll | frame 1 | the ordinary composer — Poll is simply another tool next to Image |
| Four choices | frame 2 | the "Add a choice" control is gone, with "4 of 4 — the most a poll can have" |
| Fewer than two choices | frame 3 | the empty choice marked invalid, an inline error, Post unavailable |
| Posting failed | frame 4 | an alert, with the text, every choice and the duration still in place |

Two more states are described rather than drawn, because they are the absence of a control: at two
choices the Remove buttons disappear the same way "Add a choice" does at four; and an empty composer
with no poll is frame 1.

**Data it needs.** Nothing from the server to open the editor. On post: the tweet text, the optional
image, the choices in the author's order, and the chosen duration. The server replies with the
posted tweet including its poll and an absolute closing time.

**Actions.** Open the poll editor · type, add and remove choices · choose a duration · remove the
poll · post · retry after a failure.

**Accessibility.** Each choice is a real labelled field ("Choice 1", "Choice 2"…), so a screen
reader announces which one it is on; the labels renumber when a choice is removed. The duration
control is a group of buttons with the chosen one marked, reachable in the tab order between the
last choice and the composer tools. Focus order is: text → choice 1…n → Add a choice → duration →
Remove poll → Image → Poll → Post. The "at least two choices" error and any posting failure are
announced when they appear, and focus moves to the field that needs fixing. Add and Remove controls
carry the choice number in their accessible name, so "Remove" alone is never the whole label.

---

## Screen 2 — `poll-posted.html`: the posted poll in the timeline

**What it shows.** The moment after posting: an empty composer again, the new poll tweet first in
the timeline with its options still unvoted and its closing time, and ordinary tweets below it.

**States drawn**
| State | Where | What it shows |
|---|---|---|
| Just posted (main) | top of the page | the poll tweet at the top, "now", counts at zero, options tappable |
| Four hours later | frame 1 | the same poll with "Closes in 20 hours" — the closing time itself hasn't moved |

**Data it needs.** The posted tweet: author name, handle, time, text, the poll's options in order,
and the poll's absolute closing time. Vote totals are not shown on this screen — the author has not
voted (see the open question below).

**Actions.** None new: this screen is the result of posting. Voting lives in Epic XC-16.

**Accessibility.** The poll's options are buttons inside the tweet's article, after the tweet text
and before the reply/retweet/like controls, so the tab order reads the tweet then its poll then its
actions. The remaining time is text, not only a visual hint.

---

## Acceptance criteria → screen and state

| Story | Criterion | Screen | State |
|---|---|---|---|
| XC-19 | Options I typed appear on the posted tweet, in order | `poll-posted.html` | Just posted |
| XC-19 | Starts at two choices, adds up to four | `composer-poll.html` | Poll editor open / Four choices |
| XC-19 | At four, no control to add another | `composer-poll.html` | Four choices (frame 2) |
| XC-19 | Remove back to two; at two no Remove offered | `composer-poll.html` | Poll editor open — annotated; the control disappears as "Add a choice" does |
| XC-19 | Can close the editor and post an ordinary tweet | `composer-poll.html` | No poll (frame 1) + "Remove poll" in the main state |
| XC-19 | Keyboard and screen reader through the editor | `composer-poll.html` | Accessibility section above |
| XC-20 | Choose how long voting stays open | `composer-poll.html` | Poll editor open — duration control |
| XC-20 | The duration survives editing a choice | `composer-poll.html` | Posting failed (frame 4) shows the duration held through a round trip; otherwise state, not picture |
| XC-20 | A poll I never set a duration on still posts with one, visible first | `composer-poll.html` | Poll editor open — one duration is always selected, with "Closes about this time tomorrow" |
| XC-20 | The posted closing time does not change | `poll-posted.html` | Just posted + Four hours later (frame 1) |
| XC-20 | Duration control by keyboard, announced | `composer-poll.html` | Accessibility section above |
| XC-21 | Posts like any tweet, appears at the top straight away | `poll-posted.html` | Just posted |
| XC-21 | Shows name, handle, time, text, options | `poll-posted.html` | Just posted |
| XC-21 | Fewer than two choices: cannot post, told why | `composer-poll.html` | Not enough choices (frame 3) |
| XC-21 | A failure keeps text, choices and duration | `composer-poll.html` | Posting failed (frame 4) |
| XC-21 | Both messages announced to a screen reader | `composer-poll.html` | Accessibility section above |

---

## Open questions

Decisions this design had to make, for the PO to confirm (the run was unattended, so nothing was asked):

1. **The durations on offer.** The PRD lists this as open. The screens draw the duration as a small
   group of buttons with one always selected, labelled "Shorter / 1 day / Longer" as placeholders. The
   real list — and the default — is still the PO's to set; the layout holds three to five choices
   without changing.
2. **A default duration always exists.** XC-20 says a poll with no duration set still posts with one,
   so the design selects a duration from the start rather than leaving the control empty. "1 day" is
   drawn as that default; the actual value is not decided.
3. **A poll and an image together.** Not covered by the PRD. The design keeps the Image tool
   available and only disables the Poll tool once a poll is attached. If the two should be mutually
   exclusive, the Image tool disables the same way — a small change to this screen.
4. **"Remove poll" is how you get back to an ordinary tweet.** XC-19 says the author can close the
   editor; the design makes that an explicit destructive-looking button inside the editor rather than
   a second click on the Poll tool, so it can't be hit by accident.
5. **The author's own poll is drawn unvoted.** Whether an author may vote in their own poll is open
   in the PRD, so `poll-posted.html` shows the options as tappable to the author without asserting
   that tapping works. If authors may not vote, this screen needs a non-tappable variant.
6. **The kit has no poll component.** `x-clone-kit.css` has no option or results-bar class, so these
   mockups compose one from the kit's own tokens (`--accent`, `--border`, `--bg-secondary`) inline. A
   `.xc-poll` set of classes should be added to the kit when this is built, so every track draws the
   same poll.
7. **The API was not read.** The design skill normally reads `/api/openapi.json` from the running
   app; this unattended session had no network access to it, so every screen follows the PRD and the
   brief only. The PRD's first open question — whether the API supports polls at all — is untouched
   by this design.
