# Stories: Epic 1 — Creating a poll in the composer
**Epic:** [Epic 1: Creating a poll in the composer](../epics/x-clone-polls-epics.md#epic-1-creating-a-poll-in-the-composer)

## Story 1.1: Add a poll to a tweet
**Work Item:** [XC-19](../../board.html#XC-19)
**As a** signed-in user, **I want** to attach a poll of two to four options to the tweet I'm writing, **so that** I can ask my followers a question they can answer in one tap instead of in a reply.
**Covers:** R1

**Acceptance criteria:**
- [ ] From the composer I can open a poll editor, type my options, and the tweet I post shows exactly the options I typed, in the order I typed them
- [ ] The editor starts with two empty options and lets me add more up to four; at four, no control to add another is offered
- [ ] I can remove options back down to two; at two, no control to remove one is offered
- [ ] I can close the poll editor again and post an ordinary tweet with no poll on it
- [ ] The poll editor can be opened, filled in and closed with the keyboard alone, and a screen reader announces each option field and the add and remove controls

## Story 1.2: Choose how long voting stays open
**Work Item:** [XC-20](../../board.html#XC-20)
**As a** signed-in user, **I want** to choose how long my poll stays open before I post it, **so that** I get my answer within a time that suits the question.
**Covers:** R2
**Depends on:** Story 1.1

**Acceptance criteria:**
- [ ] While the poll editor is open I can choose how long voting stays open, from the durations the app offers (the exact list is Not known yet — an open question in the PRD)
- [ ] The duration I chose is still the one shown after I add, edit or remove an option
- [ ] A poll I never set a duration on still posts with a duration, and I can see which one before I post
- [ ] Once the tweet is posted, the poll shows a closing time that does not change afterwards
- [ ] The duration control is operable by keyboard alone, and a screen reader announces the duration currently chosen

## Story 1.3: Post a tweet with its poll
**Work Item:** [XC-21](../../board.html#XC-21)
**As a** signed-in user, **I want** my poll tweet to post and appear like any other tweet, **so that** my followers see the question straight away in the timeline they already read.
**Covers:** R3
**Depends on:** Story 1.1

**Acceptance criteria:**
- [ ] A tweet with a poll posts the same way as any other tweet and appears at the top of my timeline straight away
- [ ] The posted tweet shows my name, my handle, when it was posted, my text and the poll's options
- [ ] While fewer than two options have any text in them, I cannot post the tweet, and the composer tells me why
- [ ] If posting fails, my text, my options and my chosen duration are all still in the composer so I can try again
- [ ] A screen reader announces both the reason I cannot post yet and any posting failure
