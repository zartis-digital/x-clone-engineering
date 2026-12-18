# Stories: Epic 4 — The poll card everywhere
**Epic:** [Epic 4: The poll card everywhere](../epics/x-clone-polls-epics.md#epic-4-the-poll-card-everywhere)

## Story 4.1: Read a poll in light and in dark
**Work Item:** [XC-29](../../board.html#XC-29)
**As a** signed-in user who uses dark mode, **I want** the poll card to look as deliberate as the rest of the app in whichever theme I'm in, **so that** polls don't stand out as an afterthought in my timeline.
**Covers:** R12

**Acceptance criteria:**
- [ ] The poll card — options, bars, percentages, time remaining and closed state — is legible in light mode and in dark mode
- [ ] A bar's fill is distinguishable from the bar's background and from the card behind it in both themes
- [ ] Switching theme while a poll is on screen redraws it correctly, with no leftover colours from the other theme
- [ ] An option at 0% and an option at 100% are both still recognisable as bars in both themes
- [ ] The card uses only the app's existing design kit, so it changes with the theme the same way every other tweet does

## Story 4.2: Use a poll with a keyboard and a screen reader
**Work Item:** [XC-30](../../board.html#XC-30)
**As a** signed-in user who doesn't use a mouse, **I want** to read and answer a poll with the keyboard and hear it described properly, **so that** I can take part in polls like everyone else.
**Covers:** R13
**Depends on:** Story 2.2

**Acceptance criteria:**
- [ ] I can reach every option, vote and move past the poll using the keyboard alone, with the focused option always visible
- [ ] A screen reader announces the poll's options, whether I have voted, whether it is open or closed, and each option's share
- [ ] Results are available as text, not only as the width of a bar
- [ ] A poll whose results are updating live does not interrupt or repeat itself while I'm reading the card

## Story 4.3: Answer a poll on my phone
**Work Item:** [XC-31](../../board.html#XC-31)
**As a** signed-in user reading on my phone browser, **I want** the poll card to fit the screen, **so that** I can read the options and tap one without zooming or mis-tapping.
**Covers:** R14
**Depends on:** Story 2.1

**Acceptance criteria:**
- [ ] A poll with four options is fully readable at phone width inside the timeline card, with no sideways scrolling
- [ ] Every option is big enough to tap accurately, and tapping one never hits the option next to it
- [ ] An option long enough to wrap onto more than one line still shows in full and keeps its bar and percentage aligned with it
- [ ] The results, the time remaining and the closed state are all readable at phone width, not cut off
