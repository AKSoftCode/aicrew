---
name: aicrew-harness
description: Implement and verify scoped code changes with minimal context. Use for bug fixes, small features, and refactors when the user wants the AICrew workflow or a concise inspect, edit, and test loop.
license: MIT
---

# AICrew Harness

1. **Define done.** Use the user's goal and repository instructions to identify the expected behavior and constraints. Ask when a missing requirement would materially change the result or when approval is required.
2. **Inspect locally.** Start with the named files, changed paths, or a targeted symbol search. Use graph tools if they answer a call-chain question faster. Read the relevant code and tests, expanding only when there is a concrete gap. Confirm paths and behavior against the checkout before editing.
3. **Change the normal entry point.** Preserve existing work and caller behavior outside the request. Prefer a small regression check for a reproducible bug. Implement the smallest change that meets the acceptance criteria.
4. **Verify before reporting.** Run the relevant repository checks after the final edit. Read the exit status and inspect the diff for scope and accidental changes. Broaden validation when shared behavior changes. Report what changed, which checks ran, and any gap.

Keep routine work in one session. If scope grows into a design decision or a risky operation, pause at that decision. Use a compact checkpoint when handing off interrupted work.
