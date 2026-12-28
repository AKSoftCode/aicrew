# Maintenance preferences

Copy this file to `.ai/maintenance.md` in your project and edit the defaults below. Add project priorities and constraints in plain language. Keep this file under project ownership so changes to the installed skill can be taken independently.

## Research

- Lookback on the first run: seven days. On later runs, start at the last successful scan when its date is available.
- Sources: [arXiv](https://arxiv.org/search/) for recent coding-agent papers, [OpenAI engineering](https://openai.com/news/engineering/) and [Anthropic engineering](https://www.anthropic.com/engineering) for practice reports, [SWE-bench](https://github.com/SWE-bench/SWE-bench) for eval developments, and [Codex releases](https://github.com/openai/codex/releases) and [Claude Code release notes](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md) for host changes.
- Priority: better verified task completion, fewer regressions, or lower token use for comparable coding results.
- Budget: shortlist up to three findings and evaluate at most one candidate per run.

## Evaluation and proposals

- Baseline: current default-branch revision, recorded before evaluation.
- Evaluation: use the project's acceptance suite. For AICrew, use the paired runner in `evals/README.md`. Hold the model and tools fixed across variants.
- Quality gate: preserve required behavior and scope. Require measured usage before claiming token savings. Treat a synthetic smoke run as evidence limited to those fixtures.
- Output: report to the invoking chat. For a project-local report, specify a path here and grant the runner write access.
- Approvals: review each candidate before applying updates to the maintained skill, project defaults, or release.

## Run on a schedule

In a host scheduler that can reach the repository, choose your own cadence and timezone. For example, schedule the following prompt for Monday morning:

> Run aicrew-maintain for this project. Read .ai/maintenance.md if present. Assess one improvement and report the evidence and proposal for review.

Make the skill available to the scheduled session and give that session access to the project and configured sources. The install adds the skill. Your scheduler controls when it runs. You can use the same prompt interactively to run it immediately.
