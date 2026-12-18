# ADR-001: Poll data contract in the tweet payload

## Status
**Proposed** | Accepted | Superseded | Rejected

## Context
Five requirements in the Polls PRD depend not on what we draw but on what the server sends with each tweet:

- R4 says a viewer who has not voted sees no percentages or counts.
- R5 says the viewer's own choice stays identifiable to them after voting.
- R7 says every option shows its share, including when a poll has no votes.
- R10 says no part of the product shows who voted for which option.
- R11 says a poll tweet behaves like any other tweet, which matters for how the timeline loads.

The home timeline is infinite-scroll and loads tweets in pages. The existing tweet object already carries per-viewer state for likes and retweets, so there is a precedent for a viewer-specific field. What the poll endpoints actually return is **Not known yet** — the stakeholder brief states the API supports polls, but the seed product brief's *What we already have* lists only accounts, tweets, likes/retweets, replies and image upload.

Constraints: the PRD puts backend work out of scope, so ideally this is a contract we confirm rather than one we ask for. Timing matters — the product wants this in weeks, and a design that needs a second request per poll would slow every timeline page.

## Decision
The poll travels **inside the tweet object** returned by the existing timeline and single-tweet endpoints, as one nested object, never as a separate per-tweet fetch. That object carries, at minimum: the options in author order with stable ids, the poll's closing time, the per-option totals, the overall total, and a viewer-specific field naming the option the signed-in viewer voted for (or null). It carries **no voter identities in any form** — no ids, handles, counts-by-user or sample lists.

Withholding results from a viewer who has not voted (R4) is treated as a **presentation rule, not a secrecy rule**: the server may send the totals to everyone, and the client simply does not render them until the viewer has voted or the poll has closed. Voter anonymity (R10) is the opposite — a **contract rule** the server must honour, because the client cannot un-send data.

If the API as built does not match this shape, that is a backend change and the PRD's "backend work is out of scope" no longer holds; it must go back to the product owner rather than be worked around in the client.

## Consequences
### Positive
- One request per timeline page, unchanged from today; polls cost nothing extra to load.
- R5, N1 and N2 become presentation work once the viewer field exists.
- Drawing a poll card is a pure function of the tweet object, which makes the zero-vote and all-on-one-option cases in R7 easy to test without a server.
- Separating "presentation rule" from "contract rule" tells the team which of R4 and R10 can be solved in the client and which cannot.

### Negative
- A determined viewer can read pre-vote totals from the network response. R4 is then an honesty feature, not a guarantee — the product owner should know this and confirm it is acceptable.
- Totals are as fresh as the page that delivered them; keeping them live is a separate problem (see ADR-002).
- Coupling the poll to the tweet object means any change to poll fields is a change to the timeline response that every client must tolerate.

## Alternatives considered
### Separate poll endpoint fetched per visible tweet
- **Pros:** Lets the server genuinely withhold results until the viewer votes, making R4 a real guarantee; keeps the tweet object unchanged.
- **Cons:** One extra request per poll on screen, on top of infinite scroll; new loading and error states inside a timeline card; visible lag before a poll card is usable.
- **Why rejected:** The cost falls on the timeline, which is the product's core loop, and it buys a guarantee the PRD does not actually ask for — R4 is written in terms of what the viewer *sees*.

### Server omits totals until the viewer has voted, within the tweet object
- **Pros:** R4 becomes a real guarantee at no extra request cost.
- **Cons:** Requires the server to vary the response per viewer per poll, which may not be how the existing endpoint is built; makes the closed-poll case (R8, where everyone sees results) a second conditional branch; whether the API does this is Not known yet.
- **Why rejected:** Not rejected on merit — if the API already behaves this way, prefer it and treat this ADR's client rule as a harmless belt-and-braces. Rejected only as something to *ask the backend team to build*, given backend work is out of scope.

## Implementation notes
- Confirm the real response shape with the backend team **before** sizing R4, R5, R7, R10, N1 and N2; everything here is contingent on it.
- Option ids must be stable and sent by the server. Do not key votes or render state on array position or option text — editing is out of scope today, but duplicate option text is not prevented by anything in the PRD.
- Render from the server object only. Keep any optimistic state in a separate layer so that R9's rule — the server's totals win — is a matter of discarding the optimistic layer, not reconciling two sources of truth.
- Compute percentages client-side from the totals, so a zero-vote poll is an explicit branch rather than a division by zero. Agree the rounding rule with the product owner (R7).
- Add an assertion or a test that fails if any voter-identifying field ever appears in a poll payload, so R10 is caught at the contract, not in review.

## Related
- Requirement: R4, R5, R7, R10, R11 · Feasibility note: [docs/reviews/x-clone-polls-feasibility.md](../reviews/x-clone-polls-feasibility.md)

---
**Decision date:** Not decided yet · **Decided by:** Not decided yet
