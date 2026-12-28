# Paired harness evaluation

Run from a checkout of AICrew with Node.js 18 or newer.

```bash
node evals/paired.js prepare /tmp/aicrew-pair
# Run each printed task in its own fixture directory with the assigned skill.
node evals/paired.js compare /tmp/aicrew-pair /tmp/aicrew-usage.json
```

Use the current release or `aicrew-harness` as the baseline and the proposed release or `aicrew-team` as the candidate. Keep the exact model, host, tools, permissions, budget, and starting files fixed. Give the agent only the printed prompt and access to its own fixture. Run the scorer in an isolated environment because it executes the resulting JavaScript. Keep usage files and agent logs outside the fixture directories.

The optional usage JSON maps each variant and case to the sum of provider-reported input and output tokens, including retries and delegated workers. Omit a count if usage is incomplete.

```json
{
  "baseline": {"regression-recovery": 1000, "change-scope": 500},
  "candidate": {"regression-recovery": 800, "change-scope": 500}
}
```

The scorer checks the original fix, regression behavior, preserved behavior, and out-of-scope filesystem changes. It reports tokens per solved task only when the variant has complete usage and a solved task. These two synthetic fixtures are a smoke baseline. For a real repository task with a held-out suite, use the [installer issue trial](real-installer-task.md). Repeat before claiming broader quality or efficiency improvements.

For weekly proposals, record the source date and URL, the gap addressed, pinned revisions, the paired report, and rollback steps. Keep the current release when the candidate introduces a regression or out-of-scope change. Report unavailable telemetry or agent access and hold changes whose expected improvement needs that evidence.
