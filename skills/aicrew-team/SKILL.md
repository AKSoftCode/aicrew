---
name: aicrew-team
description: Coordinate a coding team for cross-module features, migrations, and risky changes. Use when asked to run an AICrew team, delegate independent work, or verify a multi-part change with separate roles.
license: MIT
---

# AICrew Team

The lead owns the user's goal, scoped permissions, integration, and final result. Read applicable repository instructions and record acceptance criteria with the checks that can prove them.

1. **Route by dependency.** Use one inspect → edit → check loop for coupled work or a small task. Use a sequential handoff when another role can independently verify or resolve a specific question. Use a parallel branch only when there are independent outputs and a clear merge point. Read [roles and handoffs](references/roles.md) before delegating.
2. **Assign only useful work.** Choose from Scout, Designer, Builder, Verifier, and Reviewer. Start at most two helpers concurrently unless the user or project sets a different limit. Give each a narrow brief, base revision and workspace, owned files or read-only scope, expected output, and stop condition. Use host-native subagents where supported and permitted. Otherwise perform the roles in the current session.
3. **Integrate at the dependency boundary.** Keep one writer per file and use isolated workspaces for simultaneous edits. If isolation or ownership is uncertain, delegate read-only work and keep one writer. Check returned evidence against the checkout. Review each patch before integration and rerun affected checks on the integrated result.
4. **Verify and stop.** When the user revises the task, retain earlier criteria unless clearly replaced. Update affected handoffs. Check revised behavior and all still-active criteria against fresh command results and the final diff. On a regression, preserve the original fix and rerun both the acceptance and regression checks. Retry a failed step only when there is a new diagnosis. After two repair attempts on the same failure, report the unresolved issue and evidence. Pause for decisions that change scope or require approval. Use [run state](references/run-state.md) when work spans sessions or has parallel dependencies.

Keep worker messages compact. Share relevant constraints and artifacts, and let each worker read its own scoped context. Preserve the exact wording of critical user constraints. Report what shipped, evidence from checks, and remaining gaps.
