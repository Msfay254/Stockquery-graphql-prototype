# Learning & Blocker Journal — StockQuery GraphQL Prototype

---

### Entry 1: Wrong working directory when running Node sanity checks

**Date/Time:** 17/08/2026
**Task or Goal:** Run a quick sanity-check command (`node -e "console.log(require('./data.js'))"`) to confirm my mock product data loaded correctly before wiring it into a resolver.
**What I was trying to do:** Verify `data.js` exported the array properly from the terminal.
**What happened:** The command failed instead of printing my data.
**Exact error or unexpected behaviour:** `Error: Cannot find module './data.js'` with the require stack showing `C:\Users\Hp\[eval]`.
**My initial hypothesis:** I thought the file was not saved correctly.
**What I tried:** Ran `cd Stockquery-graphql-prototype`, which also failed with a path-not-found error, because the folder isn't directly inside `C:\Users\Hp` — it's nested one level deeper, inside `Documents`.
**Resources consulted:** Claude as a debugging guide — asked me to compare my current terminal path to my project's actual folder location rather than giving the fix directly.
**What eventually worked:** Ran `cd C:\Users\Hp\Documents\Stockquery-graphql-prototype` using the full absolute path instead of a relative folder name.
**Why the solution worked:** Relative `cd` commands depend entirely on the terminal's current location, which I'd assumed incorrectly. The absolute path removed that ambiguity by pointing directly to the exact folder regardless of where the terminal session starts.
**What I learned:** The difference between relative and absolute paths, and that `require()` errors involving `[eval]` in the stack usually mean I'm not in the folder I think I'm in.
**Time spent:** 3 minutes

---

### Entry 2: Typo — `resolver` vs `resolvers` in index.js

**Date/Time:** 17/08/2026
**Task or Goal:** Wire `typeDefs` and `resolvers` into `createSchema()` inside `index.js` to start the GraphQL server.
**What I was trying to do:** Pass my imported `resolvers` variable into the schema configuration object.
**What happened:** I wrote `resolvers: resolver` (missing the "s") instead of `resolvers: resolvers`.
**Exact error or unexpected behaviour:**  Node throw a ReferenceError
**My initial hypothesis:** I could not catch where the issue was. 
**What I tried:** Compared the variable name to the exact `require()` statement at the top of the file.
**Resources consulted:** Claude — pointed out that JavaScript variable names must match exactly, character for character.
**What eventually worked:** Corrected `resolver` to `resolvers` to match the actual imported variable name.
**Why the solution worked:** JavaScript is case- and spelling-sensitive — `resolver` and `resolvers` are two completely different (and in this case, one non-existent) identifiers.
**What I learned:** Small naming mismatches are a common and easy-to-miss source of bugs; always cross-check variable names against their original declaration.
**Time spent:** 2 minutes.

---

### Entry 3: schema.js edits not reflected when server restarted

**Date/Time:** 18/08/2026
**Task or Goal:** Add a `product(id: ID!): Product` field to my `Query` type in `schema.js`, then test it via GraphiQL.
**What I was trying to do:** Query the new `product` field after restarting my server.
**What happened:** GraphiQL returned a validation error saying `product` didn't exist on the `Query` type, even after I restarted the server.
**Exact error or unexpected behaviour:** `"Cannot query field \"product\" on type \"Query\". Did you mean \"products\"?"` — happened twice, even after a confirmed restart.
**My initial hypothesis:** I thought I was missing something in my syntax.
**What I tried:** Confirmed the server process had actually stopped and restarted (checked for the prompt returning in the terminal). Then directly inspected the file on disk with `node -e "console.log(require('./schema.js').typeDefs)"`.
**Resources consulted:** Claude — suggested checking the actual file contents on disk rather than trusting what I remembered editing.
**What eventually worked:** Discovered the `product(id: ID!): Product` line wasn't actually saved in `schema.js` on disk. Re-added the line, saved explicitly, and verified it printed correctly before restarting the server again.
**Why the solution worked:** The code shown in my editor didn't match what was actually saved to disk — Node only ever reads what's saved, not what's visible unsaved in an editor tab.
**What I learned:** Always verify a file's actual saved contents (via a quick `node -e` print or reopening the file) when behaviour doesn't match an edit I believe I made — don't assume the editor and disk are in sync.
**Time spent:** 5 minutes.

---

### Entry 4: resolvers.js accidentally overwritten instead of edited

**Date/Time:** 18/08/2026
**Task or Goal:** Update my `product` resolver to throw an error instead of returning `null` when no matching product is found.
**What I was trying to do:** Replace just the `product` function inside `resolvers.js` with an improved version.
**What happened:** The entire file got replaced with only the new `product` function fragment — the `require` statement, the `products` function, and the `module.exports` line were all lost, plus a stray backtick and broken `module.exports = { product };` line were left over.
**Exact error or unexpected behaviour:** `SyntaxError: Unexpected end of input` when starting the server.
**My initial hypothesis:** i thought the code needed debugging.
**What I tried:** Pasted the full current file contents back for review instead of guessing at the fix.
**Resources consulted:** Claude — walked through rebuilding the file structure from scratch, field by field.
**What eventually worked:** Rewrote the entire `resolvers.js` file cleanly, including the missing `require`, both resolver functions, and correct `module.exports = { resolvers };`.
**Why the solution worked:** A full, structurally complete file was needed — partial edits/pastes had left the file in an inconsistent, syntactically broken state.
**What I learned:** When a paste/edit goes wrong in a small file, it's often faster and safer to rebuild the whole file cleanly than to patch a broken version piece by piece. Also learned the difference between regular quotes and backticks — template literals like `${args.id}` only work inside backticks, not `"..."`.
**Time spent:** 10 minutes.

---

### Entry 5: "Failed to fetch" — server not actually running when queried

**Date/Time:** 18/08/2026
**Task or Goal:** Test that my `product` resolver correctly threw an error for a non-existent product id (`"999"`).
**What I was trying to do:** Run the query in GraphiQL immediately after restarting the server.
**What happened:** GraphiQL returned a network-level error instead of a GraphQL response.
**Exact error or unexpected behaviour:** `"message": "Failed to fetch"`, `"code": "SUBREQUEST_HTTP_ERROR"` — indicating the browser couldn't reach the server at all, not a GraphQL validation/runtime error.
**My initial hypothesis:** The code is wrong.
**What I tried:** Checked the terminal running the server — noticed it had printed "Server is running..." but then immediately returned to a prompt, meaning the process had exited instead of staying alive. Re-ran `node index.js` and confirmed it stayed running (no prompt returned) before testing again.
**Resources consulted:** Claude — pointed out that a healthy server process shouldn't return to a prompt after starting.
**What eventually worked:** Waiting for the server to be confirmed alive (no returned prompt) before running the query in GraphiQL again.
**Why the solution worked:** The earlier failure was a timing issue — the query was sent while the server had already exited or hadn't fully started, so there was nothing listening on port 4000 to respond to.
**What I learned:** Always confirm a server process is actually alive and listening (terminal shows no returned prompt) before testing against it — restarting isn't complete until the process visibly stays running.
**Time spent:** 6 minutes.

---

