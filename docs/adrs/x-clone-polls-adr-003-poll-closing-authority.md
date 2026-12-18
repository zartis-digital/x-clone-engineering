# ADR-003: Who decides a poll is closed

## Status
**Proposed** | Accepted | Superseded | Rejected

## Context
R2 says the author chooses how long voting stays open and the closing time is fixed when the tweet is posted. R8 says that once the closing time has passed, nobody can vote and everyone sees the results. R4 says an open poll shows how long voting is still open, and N3 would tick that down on screen.

All of these turn on a single question the PRD does not answer: **whose clock decides**. A browser clock can be wrong by minutes or be in any timezone, and a card already on screen when the deadline passes must stop being tappable without the viewer reloading. The seed product has no precedent for this — nothing in the existing app changes behaviour at a deadline.

Constraints: the PRD puts backend work out of scope; the chosen durations and the maximum open time are still open questions; "a vote is final" (R6) means a vote accepted a second after closing cannot be taken back.

## Decision
**The server decides.** A poll is open or closed according to the server's clock, and the server enforces it: a vote arriving after the closing time is rejected, exactly as a second vote from the same account is rejected (R5).

The client treats closure as a **presentation state** derived from an absolute closing timestamp the server sends with the poll (see ADR-001), compared against the browser clock. The client uses this to stop offering the option buttons, to show the results, and to say the poll has closed — but it never treats its own verdict as authoritative. If the client believes a poll is open and the server rejects the vote as closed, the client accepts the server's answer, switches the card to its closed state, and tells the viewer the poll has closed rather than showing a generic error.

Durations the author may choose and the maximum open time are **Not known yet** and are the product owner's to decide.

## Consequences
### Positive
- A wrong browser clock can make a card look wrong, but can never let a vote count after closing or lose one before it.
- The flip to closed happens on screen without a reload, which R8 needs.
- The "rejected because closed" path becomes a designed state rather than an error, which also covers the race where the deadline passes between the tap and the request arriving.
- Remaining-time display (R4, N3) is a pure function of one timestamp, so it needs no extra request.

### Negative
- A viewer with a skewed clock may briefly see a poll as open when it is closed, or the reverse, until they interact. The product owner should accept this rather than expect perfection.
- Adds a state transition and a rejection path that both need designing and testing — more than "show a label".
- Every open poll on screen needs some timer to notice its own deadline, which interacts with the polling in ADR-002.

## Alternatives considered
### Client decides from a server-sent remaining-seconds value
- **Pros:** Immune to timezone mistakes; simple to render.
- **Cons:** Drifts as the page stays open; a tab asleep for an hour resumes with a badly wrong countdown; still needs the server to enforce anyway.
- **Why rejected:** It is strictly weaker than an absolute timestamp and does not remove the need for server enforcement.

### Server flips a stored `closed` flag by a scheduled job, and the client trusts only that flag
- **Pros:** One unambiguous source of truth; no client clock involved at all.
- **Cons:** Needs a scheduler — new backend work, which is out of scope; a poll stays votable until the job runs; the client cannot show a countdown without a timestamp anyway.
- **Why rejected:** Requires backend work the PRD rules out, and still leaves the remaining-time display unsolved.

### Client-only enforcement, with no server check
- **Pros:** Nothing to ask the backend team for.
- **Cons:** Trivially bypassed, and the totals in a closed poll could keep changing — which breaks R8 outright.
- **Why rejected:** It does not satisfy the requirement.

## Implementation notes
- Confirm the poll payload includes an absolute, timezone-unambiguous closing timestamp, and that the vote endpoint rejects late votes with a distinguishable reason (see ADR-001).
- Render remaining time from that timestamp; never store a countdown number in client state.
- Handle the tab-wake case: on regaining visibility, re-derive every visible poll's open/closed state before drawing it.
- Design the "you voted but the poll had just closed" state with the product owner — the PRD's open question about what a closed poll looks like should cover it.
- Let the closed state also stop the polling from ADR-002 for that poll.
- Test the boundary explicitly: at the closing second, one second before, one second after, and with a browser clock deliberately set wrong.

## Related
- Requirement: R2, R8 · Feasibility note: [docs/reviews/x-clone-polls-feasibility.md](../reviews/x-clone-polls-feasibility.md)

---
**Decision date:** Not decided yet · **Decided by:** Not decided yet
