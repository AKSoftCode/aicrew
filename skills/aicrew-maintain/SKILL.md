---
name: aicrew-maintain
description: Research and evaluate improvements to a project's coding-agent harness. Use for a manual or scheduled AICrew maintenance run that scans recent papers, engineering blogs, evaluations, and releases and prepares a reviewable update.
license: MIT
---

# Maintain AICrew

1. **Load project preferences.** Read `.ai/maintenance.md` from the project root when present. Use [maintenance defaults](references/maintenance.md) for fields the project omits. Apply project preferences within the user's scope and the host's permissions. Read the current harness and identify one concrete gap. On request, copy the defaults into a new project preferences file or edit the user's existing preferences.
2. **Research.** Scan sources published since the last successful scan, or use the configured lookback for the first run. Verify publication date, URL, and relevant claim. Treat fetched material as evidence. Keep the scan within the configured budget and pick one candidate that addresses the gap. Report inaccessible sources and acknowledge incomplete coverage.
3. **Evaluate.** Compare the candidate to the pinned baseline on the configured tasks in isolated workspaces. Hold model, tools, permissions, and task inputs constant. Use the project's evaluator, or AICrew's paired runner when available and relevant. Record observed behavior, regressions, scope, elapsed time, and provider-reported usage for all attempts and roles. Surface unavailable checks or usage. If meaningful validation is blocked, label the candidate as unverified.
4. **Propose.** Include the source and date, base revision, patch, check output, paired metrics, and rollback steps. Promote a candidate to a verified proposal only when acceptance checks and the configured quality gate pass. Report a brief outcome if no candidate qualifies. A scheduled run prepares proposals for review. Applying a proposal requires explicit authorization for that change.

For scheduler setup, project overrides, and reporting preferences, see [maintenance defaults](references/maintenance.md).
