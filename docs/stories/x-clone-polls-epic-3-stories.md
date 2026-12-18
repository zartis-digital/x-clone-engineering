# Stories: Epic 3 — Live results
**Epic:** [Epic 3: Live results](../epics/x-clone-polls-epics.md#epic-3-live-results)

## Story 3.1: Watch a poll's results move as others vote
**Work Item:** [XC-27](../../board.html#XC-27)
**As a** signed-in user looking at a poll, **I want** its bars and percentages to move as other people vote, **so that** the answer feels like something happening now rather than a number frozen when the page loaded.
**Covers:** R9
**Depends on:** Story 2.3

**Acceptance criteria:**
- [ ] A vote cast by someone else changes the bars and percentages of an open poll I'm looking at, without me reloading the page or scrolling
- [ ] The totals I end up seeing are the server's, even when they disagree with what was on screen a moment before
- [ ] A poll that has closed stops changing, and its final result stays put
- [ ] When the connection drops, the card keeps showing the last totals it had and carries on updating once the connection is back, instead of showing an error or emptying the bars
- [ ] A screen reader is not interrupted by results that move while I'm reading the card

## Story 3.2: Keep my own vote while live results arrive
**Work Item:** [XC-28](../../board.html#XC-28)
**As a** signed-in user who has just voted, **I want** my own choice to stay correct while other people's votes come in, **so that** I never see my vote disappear or land on the wrong option.
**Covers:** R9
**Depends on:** Story 3.1

**Acceptance criteria:**
- [ ] After I vote, the option I chose stays marked as mine through every later update to the totals
- [ ] My own vote is counted in the totals I see, and counted only once however many updates arrive
- [ ] Results never move backwards: an update that is older than what I'm already seeing is ignored
- [ ] If my vote is rejected after I tapped — because I had already voted, or the poll had just closed — the card settles on the server's answer and tells me what happened, rather than leaving my tap showing as a vote
