# Idea: Polls

## Summary
Let anyone writing a tweet attach a two-to-four option poll with a closing time, so their followers
can answer with one tap instead of a reply, and everyone watches the bars move live.
Why now: people are already running polls by hand in replies, and engineering says the API supports
polls today, so this is a web-app change rather than new backend work.
**Recommendation:** GO

## Problem
**Problem:** There is no way to ask the timeline a quick multiple-choice question. Authors post the
question as ordinary tweet text and then count the replies themselves.
**Who has it:** People posting short questions to their followers ("tabs or spaces?"), and the
people answering them, who have to write a reply to say one word.
**How often, how bad:** Not known yet — the brief says "people already ask questions in tweets" but
gives no frequency or volume. The impact per poll is low but the counting is entirely manual and the
answer is never exact.
**Current workarounds:** Asking in tweet text and tallying the replies by hand. It falls short
because replies are unordered free text, the same person can answer several times, there is no
running total, and the thread fills with one-word replies that drown out real conversation.
**Evidence:** From the brief: people ask questions in tweets such as "tabs or spaces?" and count the
replies by hand. No usage data, quotes or research beyond that — Not known yet.

## Target users
- **Primary:** Tweet authors who want a quick read on their followers — they need to pose a question
  with fixed options, set how long it stays open, and see a clear tally without doing any counting.
- **Secondary:** Everyone else on the timeline — they need to answer in one tap and immediately see
  how their answer compares with everyone else's.

## Market and competition
- **Alternatives today:** Asking in tweet text and counting replies — strength: works now, needs no
  feature / gap: manual, inexact, repeat answers, noisy thread.
- **Alternatives today:** Polls on the large social platforms — strength: mature and familiar, which
  sets the expectations our version has to meet / gap: those platforms are the noisy, ad-heavy
  products our users left.
- **Our differentiation:**
  - The poll is part of the ordinary tweet, in the same composer and the same timeline card — no
    separate tool or screen.
  - Deliberately small: vote once, watch the bars, done. No vote changing, no voter lists, no
    analytics.
  - Live results in a timeline that is already a single shared feed, so a poll's bars move while you
    watch it.

## Goal
Success looks like authors asking their followers questions as polls instead of as plain tweets, and
most people who see a poll voting in it, with the tally correct and visibly live without anyone
counting anything by hand.

## Proposed build
Add a poll to the existing tweet composer. Alongside the text and the optional image, the author can
open a poll editor, type two to four options and choose how long voting stays open. Posting works
exactly as it does today; the poll travels with the tweet and appears in the home timeline like any
other tweet.

In the timeline, a tweet with a poll renders its options inside the tweet card. Before you vote you
see the options as buttons, plus how long is left. Tapping one casts your vote — one vote per person
per poll, and that is final. After you vote, the buttons become bars with percentages, and the same
is true for everyone once the poll has closed, whether or not they voted. The bars update live as
other people vote, so a poll you are looking at keeps moving.

Everything else stays as it is. A poll tweet still likes, retweets and replies like any other tweet,
and a tweet with no poll is unchanged. The brief says the API already supports polls, so the work is
the composer editor, the timeline card's two states, casting the vote, and the live updates.

### Must-have features
1. **Poll in the composer:** add two to four options to a tweet being written, and pick how long
   voting stays open — user value: the author asks the question in the place they already write.
2. **Unvoted poll in the timeline:** a tweet's poll shows its options and the time remaining before
   you have voted — user value: you can read the choices before committing to one.
3. **Casting a vote:** one tap votes, once per person per poll, and the vote is final — user value:
   answering costs nothing and the tally is trustworthy.
4. **Results as bars:** after you vote, and for everyone once the poll closes, each option shows a
   bar with its percentage — user value: the answer is readable at a glance instead of counted.
5. **Live results:** the bars and percentages move as other people vote, without reloading — user
   value: a poll feels like something happening now, not a form you submitted.

### Nice to have (later)
- Changing or withdrawing a vote
- Seeing who voted for which option
- More than four options, or an "other" free-text option
- Poll results on a closed poll shown to people who never voted in a distinct way
- Reminders or notifications when a poll you voted in closes
- Images on poll options

### Out of scope
- Changing or withdrawing a vote once cast (explicitly ruled out in the brief)
- Seeing who voted for what — voters stay anonymous (explicitly ruled out in the brief)
- Any backend work: the brief says the API already supports polls
- Polls anywhere other than a tweet in the home timeline (no polls in replies as a separate feature,
  no standalone poll pages — the product has no profile or search screens to put them on)
- Editing a poll's options or its closing time after posting
- Deleting a poll separately from its tweet

## Success metrics
- **Share of question tweets posted as polls:** target Not known yet — measured by polls posted
  against tweets posted.
- **Vote rate on a poll:** target Not known yet — measured by distinct voters against the people who
  saw the poll.
- **Polls completed by their author's intent:** target Not known yet — measured by polls that reach
  their closing time with at least one vote.
- **Manual tallying stops:** target Not known yet — measured by one-word replies on question tweets
  before and after launch.
- Note: the seed product brief records that v1's success metrics were never agreed, so no baseline
  exists to set these targets against yet.

## Risks
- **Vote integrity:** impact High — one vote per person is the whole promise of the feature; if it
  can be bypassed the tally is worthless. Mitigation: the app is auth-gated, so a vote is tied to the
  signed-in account and the API enforces one vote per account per poll rather than the browser.
- **Live results and the existing optimistic UI:** impact Medium — likes and retweets are meant to
  feel instant, and live-updating bars add a second source of truth that can disagree with what the
  voter just tapped. Mitigation: show the voter's own choice immediately and reconcile with the
  server's totals when they arrive; the server's totals always win.
- **Open product questions unanswered at build time:** impact Medium — whether the author can vote in
  their own poll, what a closed poll looks like, and how results read to a screen reader are all open
  in the brief. Mitigation: settle them in the PRD, before stories; they are listed in Open questions
  below.
- **"The API already supports it" is second-hand:** impact Medium — the brief reports engineering's
  word without naming the endpoints, the poll's fields, or how live updates arrive. Mitigation: the
  feasibility review at the PRD stage confirms what exists before any story is written.
- **Accessibility of a results bar:** impact Medium — percentage bars are a visual answer, and the
  brief flags screen readers as unresolved. Mitigation: treat the screen-reader reading of options,
  state and results as an acceptance criterion, not a polish item.
- **Infinite scroll and live updates together:** impact Low — the timeline already loads as you
  scroll; polls add per-tweet updates on top. Mitigation: keep updates to polls that are on screen.

## Opportunity score
Problem severity 2 + User need 2 + Competition (strong) 1 + Fit with the existing product 3 =
**8 / 12**

## Recommendation
**GO** — polls fit the existing product exactly: same tweet, same composer, same timeline card, same
auth-gated app, and no new screens. The brief says the API already supports them, so the cost is
front-end work on a feature people are visibly faking today. The score is held down by strong
competition (every large platform has polls) rather than by any doubt about the build.
**Confidence:** Medium
**Assumptions:** That the API genuinely covers creating a poll, casting a vote and reading live
totals, including enforcing one vote per account; that polls belong on the home timeline only; and
that voters staying anonymous is acceptable to the people who will run polls.

## Open questions
- Can the author vote in their own poll? (Open in the brief.)
- What does a closed poll look like — to someone who voted, and to someone who didn't? (Open in the
  brief.)
- How do the results read to a screen reader? (Open in the brief.)
- How long can voting stay open, and what durations can the author choose from?
- How long is a poll option allowed to be?
- Must a poll tweet also have text, or can the question live in the options alone?
- What happens to a poll's results if its tweet is deleted?
- What are the success metric targets? No baseline exists.

## Next steps
- If GO: run /idea-to-prd docs/ideas/x-clone-polls-idea.md

---
Created: 2026-12-18 · Status: Draft
