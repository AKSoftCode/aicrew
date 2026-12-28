# AICrew

AICrew gives your AI coding tool repeatable workflows for small edits, bug fixes, larger features, and team work. Pick a workflow, give it a goal, and check the result against your project's tests.

[MIT license](LICENSE) · [Get a release](https://github.com/AKSoftCode/aicrew/releases/latest) · [Platform setup](skills/docs/install-by-platform.md) · [Watch the demo](assets/demo.gif)

## Quick start

Install only the skill you want from your project directory. The Skills CLI requires Node.js 22.20 or newer.

```bash
npx skills add AKSoftCode/aicrew --skill aicrew-harness
```

Open your coding tool, select **AICrew Harness**, and give it a task such as “Trim display names without changing capitalization. Run the formatter tests.”

### Portable skills

| Skill | Use it for |
| --- | --- |
| [AICrew Harness](skills/aicrew-harness/SKILL.md) | Inspect, edit, and verify a scoped change. |
| [AICrew Team](skills/aicrew-team/SKILL.md) | Coordinate independent work and test the combined result. |
| [AICrew Maintain](skills/aicrew-maintain/SKILL.md) | Research, test, and propose harness improvements. |

Run `npx skills add AKSoftCode/aicrew --list` to see the available skills. Use `--skill aicrew-team` or `--skill aicrew-maintain` to install either of those skills.

## Install the full toolkit

The full toolkit requires Node.js 18 or newer. Clone the repository and run the installer for your coding tool:

```bash
git clone https://github.com/AKSoftCode/aicrew.git
cd aicrew
node bin/aicrew.js install codex
```

For Claude Code, run `node bin/aicrew.js install claude`. Open your coding project in the tool after installation.

AICrew also has setup paths for Cursor, Gemini CLI, and Antigravity. From the AICrew checkout, run `node bin/aicrew.js status` to inspect your installation. For MCP setup, run `node bin/aicrew.js install mcp` for the checklist and `node bin/aicrew.js doctor` to check server binaries. [Install by platform](skills/docs/install-by-platform.md) · [Command reference](skills/docs/platform-entry-points.md)

## Choose a workflow

| Task | Claude Code | Codex |
| --- | --- | --- |
| Make a small, clear change | `/quick` | `aicrew-quick` |
| Reproduce, fix, and test a bug | `/fix` | `aicrew-fix` |
| Plan and build a larger change with review checkpoints | `/dev` | `aicrew-dev` |
| Coordinate work across roles or modules | `/team` | `aicrew-team` |
| Evaluate a harness improvement | `/maintain` | `aicrew-maintain` |

Run the Claude Code commands inside your coding project. In Codex, select the skill or invoke it with `$` followed by its name. [Workflow details](docs/pipeline-overview.md)

### Use in your coding project

For a migration, give the team the goal, constraints, and checks. In Claude Code:

```text
/team Migrate both API clients to the new response schema. Preserve compatibility and run both client test suites.
```

In Codex:

```text
$aicrew-team Migrate both API clients to the new response schema. Preserve compatibility and run both client test suites.
```

The lead can settle the shared contract first, delegate separate work when the host supports it, then run both suites on the combined change. Small or tightly coupled tasks can stay in one session. [Team roles](skills/aicrew-team/references/roles.md)

## Customize harness maintenance

Run `/maintain` in Claude Code or select **AICrew Maintain** in your skill picker. Ask it to create `.ai/maintenance.md`, or copy the [maintenance defaults](skills/aicrew-maintain/references/maintenance.md) into that path.

Choose your research sources, priorities, evaluation budget, and report destination. Run the skill whenever you want or call it from your own scheduler. Each run looks for a relevant improvement and prepares a proposal for review when the evidence supports it. [Worked Maintain example](docs/maintain-node18-pilot.md) [Scheduler setup](skills/aicrew-maintain/references/maintenance.md#run-on-a-schedule)

## Evaluate harness changes

Use the [paired eval runner](evals/README.md) from a checkout to compare two workflows on the same tasks. It checks behavior and file scope, and can report tokens per solved task when you provide complete model usage. The CLI's `aicrew benchmark` command provides illustrative estimates.

Each portable skill includes instructions, a Codex skill card, and evaluation cases. [Skill layout](skills/SKILLS_SYSTEM.md#portable-skills) · [Research and evaluation design](skills/aicrew-team/references/research.md)

## Project settings and handoffs

- Use [project overrides](skills/SKILLS_SYSTEM.md) to share repository-specific agent instructions.
- Use `/session` and `/handoff` to capture state and resume work in another tool. [Platform entry points](skills/docs/platform-entry-points.md)
- Run `npm test` from a checkout to check CLI startup, packaged MCP templates, and install and update behavior.

## Distribution

The Skills CLI installs all three portable skills directly from GitHub. The skills.sh directory may show an unavailable page for this repository. Use the install commands above or the source links in the skill table. Build release packages with `npm run release:plugins`. [Publishing and updates](docs/publishing.md)

Claude Code can also install the portable skills from the AICrew marketplace:

```text
/plugin install aicrew --marketplace AKSoftCode/aicrew
```

| Channel | How publishing works |
| --- | --- |
| [ClawHub](https://clawhub.ai/skills/publish) | Publish each skill folder under an authenticated OpenClaw publisher account. [ClawHub CLI](https://github.com/openclaw/clawhub/blob/main/docs/cli.md) |
| [Codex and ChatGPT](https://developers.openai.com/plugins/deploy/submission) | Package the skills as a plugin ZIP. Public distribution requires a verified publisher and review. |
| [Cursor](https://cursor.com/marketplace/publish) | Package the skills with a Cursor plugin manifest and submit to the Cursor Marketplace. |
| [Claude](https://claude.ai/directory/manage) | Submit a plugin to the public Claude directory, or distribute through a [Claude Code marketplace](https://code.claude.com/docs/en/plugin-marketplaces) you manage. |

## License and credits

AICrew is released under the MIT license. Project credits and runtime notices are documented separately. [License](LICENSE) · [Third-party notices](THIRD_PARTY_NOTICES.md) · [Design influences](skills/docs/guardrails-taxonomy.md)
