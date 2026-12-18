# Local board

The local board is a stand-in for Jira that works offline: one file, docs/tracker/board-data.js, that board.html (in the root of the project folder) shows as a board.

**When the board's MCP tools are available** (`save_ticket`, from Step 12), save every item with `save_ticket` instead of writing the file: the board server makes each change, one at a time, so nothing a person or the factory does on the board at the same moment is lost. It gives a new item its key; you still write the `**Work Item:**` lines in the md files. **Without them**, write the file yourself, as below.

## The file

docs/tracker/board-data.js holds JSON, with "window.BOARD = " in front and ";" at the end:

window.BOARD = {
  "project": { "key": "XC", "name": "X Clone" },
  "nextNumber": 3,
  "items": [
    { "key": "XC-1", "type": "Epic", "title": "Sign in and sign up", "description": "…", "acceptanceCriteria": [], "parent": null, "status": "New", "source": "docs/epics/x-clone-epics.md#epic-1-sign-in-and-sign-up", "created": "2026-10-13T10:00", "updated": "2026-10-13T10:00", "updates": 0 },
    { "key": "XC-2", "type": "Story", "title": "Sign up with email", "description": "As a visitor, I want …", "acceptanceCriteria": ["…", "…"], "parent": "XC-1", "status": "New", "source": "docs/stories/x-clone-epic-1-stories.md#story-11-sign-up-with-email", "created": "2026-10-13T10:05", "updated": "2026-10-13T10:05", "updates": 0 }
  ]
};

## Rules

- If the file doesn't exist, create it with the project, "nextNumber": 1 and "items": []
- Create: the key is the project key, a dash and nextNumber. Add the item, then add 1 to nextNumber
- Update: find the item by its key, change its fields, set "updated" to now and add 1 to "updates"
- Update changes only "title", "description", "acceptanceCriteria", "parent" and "dependsOn". Keep "status", "comments" and "design" exactly as they are
- A story whose md has a `**Depends on:**` line gets "dependsOn": the keys of the stories it names, which must be Done before it is built. The line names them by key or by story number (`Story 1.1`); write keys. Create every story first, then set "dependsOn" in a second pass, so a story can depend on one further down the file. No line, no field
- A standalone story (no epic) has "parent": null
- Never remove an item, and never reuse a key
- Read the whole file before changing it, and write it back whole
- Keep it valid: double quotes, no trailing commas, "window.BOARD = " in front and ";" at the end
