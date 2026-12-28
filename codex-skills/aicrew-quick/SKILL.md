---
name: aicrew-quick
description: Scout, implement, and verify a small scoped coding task in Codex with minimal context.
---

# AICrew Quick

1. **Scout.** Identify what would satisfy the request. Read applicable repo instructions and inspect named files, changed paths, or targeted symbol matches. Use an available graph tool if it answers a specific dependency question. Read enough code and tests to verify the scope before editing.
2. **Act.** For a clear, reversible change, proceed in the same session. Preserve the user's changes and follow repo conventions. Ask when ambiguity materially changes the result, scope needs to expand, or approval is required. Use `/fix` for the full bug workflow or `/dev` for design and multi-stage work.
3. **Verify.** Run the checks that exercise the changed behavior after the last edit and inspect the diff. Report the result, checks run, and any verification gap.

For a delegated Scout, use the `~/Agents/agents/context-scout.md` contract and verify its findings against the checkout. Use the state-checkpoint format in `~/Agents/agents/state-checkpoint.md` for a handoff or when the user requests session state.
