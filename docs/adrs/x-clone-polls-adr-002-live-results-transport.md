# ADR-002: How live poll results reach an open page

## Status
**Proposed** | Accepted | Superseded | Rejected

## Context
R9 requires that bars and percentages move as other people vote, without the viewer reloading or scrolling, and that the server's totals win over anything shown optimistically.

Nothing in the product does this today. Likes and retweets feel instant because they are the *viewer's own* action applied optimistically in the client; no other person's action has ever changed a page that is already open. The home timeline loads more tweets as you scroll and otherwise stays as it was drawn. There is therefore no existing transport — no WebSocket, no server-sent events, no polling loop — to reuse, and whether the API offers any of them is **Not known yet**.

Constraints: the PRD puts backend work out of scope, so a mechanism that needs new server infrastructure contradicts the PRD as written. The timeline can hold many tweets after scrolling, so anything that scales with the number of loaded polls rather than the number of *visible open* polls will not hold up. Mobile browsers are in scope (R14), where an always-open connection and a frequent timer both cost battery.

## Decision
Live results are refreshed by the **client polling the server for the polls that are currently on screen, open, and in a visible tab** — not by a pushed connection — unless the backend team confirms an existing push mechanism we can consume, in which case that is preferred and this ADR is superseded.

Concretely: one batched request on a fixed interval carrying the ids of open polls currently in the viewport; the response replaces the totals for those polls. Polls that are closed, off-screen, or in a backgrounded tab are not polled. The response is authoritative and overwrites any optimistic totals, satisfying R9's second clause.

The interval is **Not known yet** and should be chosen with the backend team against the load it implies.

## Consequences
### Positive
- Needs no new server infrastructure and no connection lifecycle, so it stays inside the PRD's "web app only" scope if the API can answer a totals request.
- Degrades honestly: a failed poll leaves the last known totals on screen rather than breaking the card.
- Cost is bounded by what the viewer can actually see, not by how far they have scrolled.
- Easy to tune or switch off per environment if load turns out to be a problem.

### Negative
- "Live" means "within one interval", not instant. The product owner should see the chosen interval and agree it reads as live.
- Repeated requests from every reader of a popular poll are real server load, which the backend team must size.
- Viewport tracking and tab-visibility handling are new machinery in the timeline, and a source of subtle bugs around infinite scroll.
- Results can appear to move backwards if two responses arrive out of order; needs explicit handling.

## Alternatives considered
### WebSocket or server-sent events pushing vote updates
- **Pros:** Genuinely instant; no polling load; the natural fit for "live".
- **Cons:** Needs server support that is Not known yet and is very likely new backend work; adds connection, reconnection, auth-expiry and subscription handling to the client; contradicts the PRD's out-of-scope line.
- **Why rejected:** Rejected only as an assumption. If the backend team confirms it exists, choose it instead — it is the better answer and this ADR should be superseded.

### Refresh totals only on an interaction (vote, scroll, tab focus)
- **Pros:** Almost free; no timers, no load.
- **Cons:** Does not satisfy R9, which explicitly says "without the viewer reloading or scrolling".
- **Why rejected:** It fails the requirement as written. Worth re-proposing to the product owner only if R9 is demoted to Nice to Have.

### Re-fetch the whole timeline page on an interval
- **Pros:** Reuses the existing endpoint exactly; no new API surface at all.
- **Cons:** Heavy; risks reordering or re-rendering tweets under the reader mid-scroll, which is far worse than stale percentages.
- **Why rejected:** Disrupts the core loop to fix a detail of one card.

## Implementation notes
- Ask the backend team three questions before building: is there a push mechanism; is there an endpoint that returns totals for several polls at once; what request rate is acceptable.
- Pause polling when the tab is hidden and when the poll has closed. Never poll a closed poll.
- Attach a server-side version or timestamp to totals and ignore any response older than what is already rendered, so bars never move backwards.
- Keep the optimistic vote in a separate layer from server totals (see ADR-001) so that "the server wins" is a discard, not a merge.
- Do not wire results into an interrupting `aria-live` region — a bar that updates every few seconds would talk over a screen-reader user continuously (R13).
- Size R9 separately from the rest of the PRD when planning. It is the only requirement here that introduces a capability the product has never had.

## Related
- Requirement: R9 · Feasibility note: [docs/reviews/x-clone-polls-feasibility.md](../reviews/x-clone-polls-feasibility.md)

---
**Decision date:** Not decided yet · **Decided by:** Not decided yet
