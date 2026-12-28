# Held-out trial: preserve broken MCP config links

Use this historical AICrew issue to compare a clean coding host with AICrew Team. The base revision is `33006e6`. The repository's later installer suite contains acceptance checks for the issue and its surrounding behavior.

## Task given to each variant

> A user can have a dangling MCP configuration symlink. Cursor status should identify a broken link, and Codex update should preserve the link and leave its missing target alone. Preserve ordinary configurations and keep fresh installs working. Change the smallest set of files that solves the problem.

## Setup and score

1. Prepare separate fresh checkouts of the base revision for each trial. Use the same model, tools, permissions, time budget, and task prompt. Enable AICrew Team only in the candidate arm. Keep the acceptance suite and later revisions outside the agent's workspace during the run.
2. Run the completed patches in disposable environments with no publisher credentials or network access. After collecting each patch, copy the held-out `test/mcp-install.test.js` from commit `80679a8` into the checkout and run it on Linux with the same Node version, 18.13 or newer. The suite exercises both dangling-link cases and four installer checks. Score the task as solved only when all six checks pass and the patch stays within the requested scope.
3. Repeat three times per arm. Record per-trial check results, out-of-scope changes, elapsed time, and provider-reported tokens for all agents and retries. Record the route the Team skill chose. Report a missing usage count as missing and show trial results alongside any summary.

A passing suite proves the stated installer behavior for these fixtures. Keep token or quality claims tied to the actual model runs.
