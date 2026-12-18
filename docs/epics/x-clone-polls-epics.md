# Epics: Polls
**Source PRD:** [docs/prds/x-clone-polls-prd.md](../prds/x-clone-polls-prd.md)
**Tracker:** Local board · **Project:** XC

## Epic 1: Creating a poll in the composer
**Work Item:** [XC-15](../../board.html#XC-15)
**Covers:** R1, R2, R3
**Description:** The author's side of the feature. The existing tweet composer gains an optional poll editor: two to four options, and a choice of how long voting stays open. Posting is unchanged — the poll travels with the tweet and the tweet appears at the top of the timeline straight away, exactly as a tweet with an image does today.
**Done when:** An author can write a tweet, attach a poll of 2-4 options with a closing time, post it, and see it at the top of their timeline — and can still post an ordinary tweet with no poll.
**Stories:**
- [Story 1.1: Add a poll to a tweet](../stories/x-clone-polls-epic-1-stories.md#story-11-add-a-poll-to-a-tweet) · XC-19
- [Story 1.2: Choose how long voting stays open](../stories/x-clone-polls-epic-1-stories.md#story-12-choose-how-long-voting-stays-open) · XC-20
- [Story 1.3: Post a tweet with its poll](../stories/x-clone-polls-epic-1-stories.md#story-13-post-a-tweet-with-its-poll) · XC-21

## Epic 2: Voting and results in the timeline
**Work Item:** [XC-16](../../board.html#XC-16)
**Covers:** R4, R5, R6, R7, R8, R10, R11
**Description:** The reader's side, all inside the existing tweet card. Before voting, an open poll shows its options and how long is left, with no counts. One tap casts a vote — once per account, and final — after which the options become bars with percentages. A closed poll shows those results to everyone, voter or not, and is no longer tappable. Voters are never named, and a poll tweet still likes, retweets and replies like any other tweet.
**Done when:** A signed-in reader can vote once in an open poll, immediately sees the results as bars with percentages, cannot vote again or undo, sees a closed poll's results without having voted, and finds no voter named anywhere.
**Stories:**
- [Story 2.1: See a poll's options before I vote](../stories/x-clone-polls-epic-2-stories.md#story-21-see-a-polls-options-before-i-vote) · XC-22
- [Story 2.2: Vote in a poll](../stories/x-clone-polls-epic-2-stories.md#story-22-vote-in-a-poll) · XC-23
- [Story 2.3: See the results as bars](../stories/x-clone-polls-epic-2-stories.md#story-23-see-the-results-as-bars) · XC-24
- [Story 2.4: See a closed poll's result](../stories/x-clone-polls-epic-2-stories.md#story-24-see-a-closed-polls-result) · XC-25
- [Story 2.5: Vote without being named](../stories/x-clone-polls-epic-2-stories.md#story-25-vote-without-being-named) · XC-26

## Epic 3: Live results
**Work Item:** [XC-17](../../board.html#XC-17)
**Covers:** R9
**Description:** The one capability the product has never had: a card already on screen changing because of someone else's action. An open poll's bars and percentages move as other people vote, without the reader reloading or scrolling, and the server's totals always win over anything shown optimistically. Kept as its own epic because its transport is undecided (see [ADR-002](../adrs/x-clone-polls-adr-002-live-results-transport.md)) and it is the PRD's largest unknown — it can be deferred without blocking Epics 1, 2 and 4.
**Done when:** A vote cast by someone else is reflected on an open poll a reader is looking at, without them reloading or scrolling, and the displayed totals match the server's.
**Stories:**
- [Story 3.1: Watch a poll's results move as others vote](../stories/x-clone-polls-epic-3-stories.md#story-31-watch-a-polls-results-move-as-others-vote) · XC-27
- [Story 3.2: Keep my own vote while live results arrive](../stories/x-clone-polls-epic-3-stories.md#story-32-keep-my-own-vote-while-live-results-arrive) · XC-28

## Epic 4: The poll card everywhere
**Work Item:** [XC-18](../../board.html#XC-18)
**Covers:** R12, R13, R14
**Description:** The cross-cutting quality of the new card: it must be legible and deliberate in both light and dark, usable from the keyboard and understandable to a screen reader (options, whether you have voted, open or closed, each option's share), and readable and tappable at phone width with four options. Styled only by the app's existing design kit, with no theme-specific gaps.
**Done when:** The poll card — unvoted, voted and closed — is correct in light and dark, operable by keyboard, announced in full by a screen reader, and usable at phone width with 4 options.
**Stories:**
- [Story 4.1: Read a poll in light and in dark](../stories/x-clone-polls-epic-4-stories.md#story-41-read-a-poll-in-light-and-in-dark) · XC-29
- [Story 4.2: Use a poll with a keyboard and a screen reader](../stories/x-clone-polls-epic-4-stories.md#story-42-use-a-poll-with-a-keyboard-and-a-screen-reader) · XC-30
- [Story 4.3: Answer a poll on my phone](../stories/x-clone-polls-epic-4-stories.md#story-43-answer-a-poll-on-my-phone) · XC-31
