# PRD: Polls
**Source idea:** [docs/ideas/x-clone-polls-idea.md](../ideas/x-clone-polls-idea.md)

## Problem
People already ask their followers multiple-choice questions in ordinary tweets ("tabs or spaces?") and then count the replies by hand. Replies are unordered free text, the same person can answer more than once, there is no running total, and the thread fills with one-word answers. There is no way to ask the timeline a quick question and get an exact, live tally.

## Goals
- Authors can ask a multiple-choice question from the tweet composer, without leaving it.
- Anyone who sees a poll can answer it in one tap, once.
- A poll's result is exact and visibly live, so nobody counts replies by hand again.
- Polls add nothing to the app's shape: same tweet, same timeline card, same auth-gated app, no new screens.
- Measurable targets: Not known yet — the seed product brief records that v1's success metrics were never agreed, so there is no baseline.

## Users
- **Tweet authors** — need to pose a question with fixed options, choose how long voting stays open, and see a tally without doing any counting.
- **Everyone else on the timeline** — need to read the options, answer in one tap, and immediately see how their answer compares with everyone else's.
- Both are signed-in users: the whole app sits behind sign-in, so there are no anonymous voters.

## Requirements
### Must Have
- **R1 Poll editor in the composer:** while writing a tweet, the author can open a poll editor, and add, edit and remove options — done when: the editor accepts no fewer than 2 and no more than 4 options, options can be removed back down to 2, and the author can close the editor again to post an ordinary tweet with no poll.
- **R2 Voting duration:** the author chooses how long voting stays open before posting — done when: a duration is set on every poll, and the poll's closing time is fixed at the moment the tweet is posted.
- **R3 Posting a poll tweet:** a tweet with a poll posts exactly like any other tweet and appears at the top of the timeline straight away — done when: the posted tweet shows its author, handle, time, text and its poll, and posting is blocked while the poll has fewer than 2 non-empty options.
- **R4 Unvoted poll:** a viewer who has not voted and whose poll is still open sees the options as tappable choices, plus how long voting is still open — done when: no percentages or counts are shown before the viewer votes.
- **R5 Casting a vote:** tapping an option casts the viewer's vote — done when: the vote is recorded against the signed-in account, a second vote on the same poll is refused, and the viewer's own choice stays identifiable to them afterwards.
- **R6 A vote is final:** a cast vote cannot be changed or withdrawn — done when: no control to change or undo a vote exists anywhere in the poll card.
- **R7 Results as bars:** once the viewer has voted, each option shows a bar sized to its share and its percentage — done when: percentages cover every option, and the bars read correctly when a poll has no votes yet and when every vote is on one option.
- **R8 Closed poll:** once the closing time has passed, nobody can vote and everyone sees the results, whether or not they voted — done when: the options are no longer tappable, the results are shown, and the card says the poll has closed.
- **R9 Live results:** the bars and percentages move as other people vote, without the viewer reloading or scrolling — done when: a vote cast elsewhere is reflected on an on-screen open poll, and the server's totals win over anything shown optimistically.
- **R10 Voters stay anonymous:** no part of the product shows who voted for which option — done when: neither the poll card nor any tooltip, count or list names a voter.
- **R11 A poll tweet is still a tweet:** liking, retweeting and replying to a poll tweet work exactly as they do on any other tweet — done when: a poll tweet's like, retweet and reply controls behave identically to a tweet without a poll.
- **R12 Light and dark:** the poll card — options, bars, percentages, closed state — is legible and looks deliberate in both themes — done when: it is styled by the app's existing design kit, with no theme-specific gaps.
- **R13 Screen-reader accessible:** a screen reader conveys the options, whether the viewer has voted, whether the poll is open or closed, and each option's share — done when: results are announced as text, not only as a visual bar, and voting is reachable from the keyboard.
- **R14 Mobile browser:** the poll card works on a phone browser as well as on a laptop — done when: 4 options and their bars are readable and tappable at phone width inside the timeline card.

### Nice to Have
- **N1 Total vote count:** the card shows how many votes have been cast in total alongside the bars.
- **N2 Your choice marked:** the option the viewer voted for is visually marked in the results.
- **N3 Live countdown:** the time remaining ticks down on screen rather than only being correct when the card is drawn.
- **N4 Confirm before voting:** because a vote is final, the viewer gets a chance to confirm before it is cast.

## Out of Scope
- Changing or withdrawing a vote once it is cast — the stakeholder brief rules this out.
- Seeing who voted for what — the stakeholder brief rules this out; voters stay anonymous.
- Backend work: the brief states the API already supports polls. This PRD covers the web app only. (See the first open question below — the engineering lead disputes that this is established.)
- Editing a poll's options or its closing time after the tweet is posted.
- Deleting a poll separately from its tweet.
- More than 4 options, an "other" free-text option, or images on options.
- Polls anywhere other than a tweet in the home timeline — the product has no profile, search or notification screens to put them on.
- Notifying anyone that a poll they voted in has closed — the product has no notifications.

## Open Questions
- **(engineering lead)** "The API already supports polls" is unverified and contradicts the seed product brief's list of existing endpoints (accounts, tweets, likes/retweets, replies, image upload). If it is wrong, the "Backend work" line in Out of Scope collapses and this becomes a two-team release. Verify before this PRD is treated as final. (Product owner with the backend team.)
- **(engineering lead)** R9 live results needs a push or polling mechanism the product has never had; whether the API offers one is not known yet, and it is the single largest unknown in the release. (Engineering — see [ADR-002](../adrs/x-clone-polls-adr-002-live-results-transport.md).)
- **(engineering lead)** R5, R10, N1 and N2 all depend on exactly what the poll payload carries — the viewer's own vote, the totals, and crucially *not* voter identities. One unanswered data-contract question gates four requirements. (Engineering — see [ADR-001](../adrs/x-clone-polls-adr-001-poll-data-contract.md).)
- Can the author vote in their own poll? (Product owner — open in the stakeholder brief.)
- What exactly does a closed poll look like, to someone who voted and to someone who didn't? (Product owner / design — open in the stakeholder brief.)
- How should the results read to a screen reader — percentages, raw counts, or both? (Product owner / design — open in the stakeholder brief.)
- What durations can the author choose from, and what is the longest a poll may stay open? (Product owner.)
- How long can a single poll option be? (Product owner.)
- Must a poll tweet also have text, or can the question live in the options alone? (Product owner.)
- Can a tweet carry both a poll and an image? (Product owner — raised by the engineering lead against R1.)
- How should percentages be rounded so they read sensibly and still sum to 100? (Product owner — raised by the engineering lead against R7.)
- What happens to a poll and its votes if its tweet is deleted? (Product owner with engineering.)
- What are the targets for the success metrics? No baseline exists. (Product owner.)

---
Status: Draft

**Feasibility review:** [docs/reviews/x-clone-polls-feasibility.md](../reviews/x-clone-polls-feasibility.md) · **Proposed ADRs:** [001 poll data contract](../adrs/x-clone-polls-adr-001-poll-data-contract.md), [002 live results transport](../adrs/x-clone-polls-adr-002-live-results-transport.md), [003 poll closing authority](../adrs/x-clone-polls-adr-003-poll-closing-authority.md)
