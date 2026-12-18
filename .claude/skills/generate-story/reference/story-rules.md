# Story rules

## INVEST self-check (every story, before saving)

| Letter | Check | If it fails |
|---|---|---|
| Independent | It can be built without another story in this file | Restructure it, or name the blocker in a `**Depends on:**` line |
| Negotiable | It says what, not how | Take the implementation detail out |
| Valuable | The "so that" names a real benefit for the user | Rewrite it: "so that the system works better" is not a benefit |
| Estimable | A team could size it | Add acceptance criteria, or split it |
| Small | It fits in a few days of work | Split it |
| Testable | Every acceptance criterion can pass or fail | Rewrite vague words ("fast", "easy", "better") |

## Acceptance criteria

- 2-5 per story, as checkboxes: - [ ] …
- One thing per criterion, something a single short video can show. Don't pile several checks into one
- Observable outcomes only: what the user sees or can do. Never databases, code or APIs
- At least one is about an error or an edge case: wrong input, no connection, an empty list, someone else's content
- A story with a screen also gets one for accessibility: it works with a keyboard and a screen reader. Themes and phone width belong to the design note, not to this criterion

## Depends on

- Add `**Depends on:** Story N.M` only when this story can't be built or tested before that one: it uses a screen, an endpoint call or a component that story creates. A guess made before the code exists, so keep it to the obvious cases
- Stories that touch different screens and different data don't depend on each other, even in the same epic

## Not a story

- "As a developer, I want…" is technical work, not a user story. Leave it out and mention it in your reply
- Anything the PRD lists as Out of Scope. Leave it out, even if the epic hints at it
- Invented personas. Use the product's real users, such as a visitor or a signed-in user
