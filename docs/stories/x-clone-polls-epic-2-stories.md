# Stories: Epic 2 — Voting and results in the timeline
**Epic:** [Epic 2: Voting and results in the timeline](../epics/x-clone-polls-epics.md#epic-2-voting-and-results-in-the-timeline)

## Story 2.1: See a poll's options before I vote
**Work Item:** [XC-22](../../board.html#XC-22)
**As a** signed-in user scrolling the timeline, **I want** to see a poll's options and how long is left before I answer, **so that** I can read all the choices before committing to one.
**Covers:** R4, R11

**Acceptance criteria:**
- [ ] A tweet with a poll I haven't voted in shows its options as tappable choices inside the tweet card, along with how long voting is still open
- [ ] No percentages, bars or vote counts are shown anywhere on the card before I vote
- [ ] The tweet's author, handle, time, text and image behave exactly as on a tweet without a poll, and its like, retweet and reply controls work the same way
- [ ] A poll whose options are long enough to wrap still shows every option in full, without hiding any of them
- [ ] A screen reader reads out the question, every option and the time remaining, and I can move between the options with the keyboard

## Story 2.2: Vote in a poll
**Work Item:** [XC-23](../../board.html#XC-23)
**As a** signed-in user, **I want** to answer a poll with one tap, **so that** I can take part without writing a reply.
**Covers:** R5, R6
**Depends on:** Story 2.1

**Acceptance criteria:**
- [ ] Tapping an option casts my vote and the card changes to show the results straight away
- [ ] After voting I can still tell which option was mine when I come back to the tweet later
- [ ] There is no control anywhere on the card to change my vote or take it back
- [ ] If my vote doesn't reach the server, the card tells me and leaves the options tappable so I can try again — it never shows a vote that wasn't recorded
- [ ] I can cast my vote with the keyboard alone, and a screen reader announces that my vote was recorded

## Story 2.3: See the results as bars
**Work Item:** [XC-24](../../board.html#XC-24)
**As a** signed-in user who has voted, **I want** to see each option's share as a bar with a percentage, **so that** I can read the answer at a glance instead of counting replies.
**Covers:** R7
**Depends on:** Story 2.2

**Acceptance criteria:**
- [ ] Once I have voted, every option shows a bar sized to its share and its percentage
- [ ] The percentages shown cover every option and add up to 100%
- [ ] A poll where every vote is on one option shows that option at 100% and the rest at 0%, with their bars empty
- [ ] A poll with no votes yet shows every option at 0% with empty bars, and no error
- [ ] A screen reader reads each option together with its share as text, not only as a bar

## Story 2.4: See a closed poll's result
**Work Item:** [XC-25](../../board.html#XC-25)
**As a** signed-in user, **I want** a poll that has closed to show its result whether or not I voted, **so that** I can see how it ended without having taken part.
**Covers:** R8
**Depends on:** Story 2.3

**Acceptance criteria:**
- [ ] Once a poll's closing time has passed, the card says the poll has closed and shows the results — including to me when I never voted in it
- [ ] A closed poll's options cannot be tapped
- [ ] A poll open on my screen when its closing time passes switches to its closed state without me reloading or scrolling
- [ ] If I tap an option at the very moment the poll closes, I'm told the poll has closed rather than shown an error, and no vote of mine is recorded
- [ ] A screen reader announces that the poll is closed as well as the results

## Story 2.5: Vote without being named
**Work Item:** [XC-26](../../board.html#XC-26)
**As a** signed-in user, **I want** my vote to stay anonymous, **so that** I can answer honestly without anyone knowing what I picked.
**Covers:** R10
**Depends on:** Story 2.2

**Acceptance criteria:**
- [ ] No part of a poll card names, lists or links to anyone who voted, before or after voting
- [ ] The poll's author sees exactly the same card as everyone else, with no extra detail about who voted
- [ ] A closed poll shows no voter names either
- [ ] A screen reader finds no voter names in the card's text or in any label
