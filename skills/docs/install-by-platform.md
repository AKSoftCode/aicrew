# Install by Platform

Run these setup commands from an AICrew checkout. Skills CLI installation for individual portable skills is covered in the [README](../../README.md).

**Source of truth:** `~/Agents/` (populated for every platform)
**Full action matrix:** [`platform-entry-points.md`](./platform-entry-points.md)

---

## Claude Code

### Install

```bash
node bin/aicrew.js install claude
# or, after cloning and installing globally:
aicrew install claude
```

### What gets installed

| Location | Contents |
|----------|----------|
| `~/Agents/` | Shared source of truth — commands, agents, hooks, docs |
| `~/.claude/commands/` | Symlinks → `~/Agents/commands/*.md` (slash commands) |
| `~/.claude/skills/` | Merged copy of `~/Agents/` (Claude skill reader) |
| `~/.claude/settings.json` | Merged hook entries (`session-memory.py`, `security-guard.py`) |
| Claude MCP | Register the graph server with Claude Code if you want graph queries. |

### First command to run

```
/dev I want to add a login page with email + password
```

### Available slash commands

**Core:**

| Command | What it does |
|---------|-------------|
| `/dev` | Full 9-phase TDD pipeline |
| `/fix` | Fast bug-fix flow |
| `/quick` | Scout → Act (token-efficient) |
| `/brainstorm` | 3 design options with trade-offs |

**Utilities:**

| Command | What it does |
|---------|-------------|
| `/conclude` | Wrap up session, capture learnings |
| `/update-skills` | Evolve project-level skill overrides |
| `/harness-audit` | Audit skill health and hook wiring |
| `/session` | Name this task (avoids state file collisions) |
| `/handoff` | Cross-tool state checkpoint |
| `/benchmark` | Token savings estimate |

**Setup / maintenance:**

| Command | What it does |
|---------|-------------|
| `/install` | Re-run install / update |
| `/update` | Pull latest skills from package |
| `/status` | Show install state per platform |
| `/agent-kit` | Scaffold `.mdc` rules shared across repos |
| `/cursor-plugin` | Scaffold Cursor multi-tool extension |

> **Output style:** Terse by default (caveman). Use `/normal` to go verbose; `/lean on` or `/terse` to return to terse.

### Hooks

| Hook | Event | Role |
|------|-------|------|
| `session-memory.py` | Stop | Journals changed files; strips `<private>` blocks |
| `security-guard.py` | PreToolUse | Blocks secrets; warns on risky patterns |

Tune with `ECC_HOOK_PROFILE=minimal|standard|strict`.

### MCP

Register the graph server with Claude Code and check its registration:

```bash
npm install -g codebase-memory-mcp@0.13.0
claude mcp add --scope user codebase-memory-mcp -- codebase-memory-mcp
claude mcp list
```

The installer sets up skills, slash commands, and hooks. Claude Code handles user-scoped MCP registration. For project-scoped registration, use the [Claude Code MCP guide](https://code.claude.com/docs/en/mcp).

### Interactive checkpoints

At each checkpoint, use your platform's native interactive ask/question tool to pause and collect the user's answer. If no such tool is available, end your turn and wait for the user — never fabricate or assume the answer.

Known tool (use if available): `AskUserQuestion`.

---

## Cursor

### Install

```bash
node bin/aicrew.js install cursor
# or after global install:
aicrew install cursor
```

### What gets installed

| Location | Contents |
|----------|----------|
| `~/Agents/` | Shared source of truth |
| `~/.cursor/mcp.json` | Graph server config is copied on first install. Existing paths are preserved. |

### First command to run

Ask the Cursor agent with the shared `~/Agents/` rules:

```
/dev I want to add a login page with email + password
```

Or use the CLI scaffold commands:

```bash
aicrew agent-kit init        # share .mdc rules across repos
aicrew cursor-plugin init    # scaffold a multi-tool terminal extension
```

### Available actions

| Action | How |
|--------|-----|
| `/dev`, `/fix`, `/quick`, `/conclude`, etc. | Via Claude integration (rules in `~/Agents/`) |
| MCP tools | Wired via `~/.cursor/mcp.json` |
| Agent-kit rules | Run `aicrew agent-kit init` → shares `.mdc` across repos |
| Cursor plugin | Run `aicrew cursor-plugin init` → scaffolds local extension |

### MCP

The installer copies the graph server entry to `~/.cursor/mcp.json` when the path is absent. Install the server separately with `npm install -g codebase-memory-mcp@0.13.0`.

To add extra servers, merge only the entries you need from [cursor.optional.json](../../config/mcp/cursor.optional.json). Fill workspace paths and secrets in your user configuration. Filesystem and memory require Node 24+. Playwright MCP and Brave Search need Node 20+. Perplexity requires Node 18+. The GitKraken entry uses GitLens's installed helper.

### Interactive checkpoints

At each checkpoint, use your platform's native interactive ask/question tool to pause and collect the user's answer. If no such tool is available, end your turn and wait for the user — never fabricate or assume the answer.

Known tool (use if available): `askFollowupQuestion`.

---

## Codex

### Install

```bash
node bin/aicrew.js install codex
# or after global install:
aicrew install codex
```

### What gets installed

| Location | Contents |
|----------|----------|
| `~/Agents/` | Shared source of truth |
| `~/.codex/skills/` | Codex-native skill folders (`aicrew-dev`, `aicrew-fix`, …) |
| `~/.codex/config.toml` | Patched with MCP server entries |

### First command to run

Invoke a skill by name in Codex:

```
aicrew-dev
```

### Available Codex skills

**Core:**

| Skill name | Equivalent |
|------------|-----------|
| `aicrew-dev` | `/dev` |
| `aicrew-fix` | `/fix` |
| `aicrew-quick` | `/quick` |
| `brainstorm` | `/brainstorm` |

**Utilities:**

| Skill name | Equivalent |
|------------|-----------|
| `aicrew-conclude` | `/conclude` |
| `aicrew-update-skills` | `/update-skills` |
| `aicrew-harness-audit` | `/harness-audit` |
| `aicrew-session` | `/session` |
| `aicrew-handoff` | `/handoff` |
| `aicrew-benchmark` | `/benchmark` |

**Setup / maintenance:**

| Skill name | Equivalent |
|------------|-----------|
| `aicrew-install` | `/install` |
| `aicrew-update` | `/update` |
| `aicrew-status` | `/status` |
| `aicrew-agent-kit` | `/agent-kit` |
| `aicrew-cursor-plugin` | `/cursor-plugin` |

> **Output style:** Terse by default (caveman). Use `aicrew-normal` to go verbose; `lean` or `aicrew-terse` to return to terse.

### MCP (config.toml)

`aicrew install codex` patches `~/.codex/config.toml` with MCP server entries.
Install the graph server separately with `npm install -g codebase-memory-mcp@0.13.0`. Existing server entries in Codex stay in place.

### Interactive checkpoints

At each checkpoint, use your platform's native interactive ask/question tool to pause and collect the user's answer. If no such tool is available, end your turn and wait for the user — never fabricate or assume the answer.

Known tool (use if available): native ask tool (e.g. `ask_human`).

---

## Gemini CLI

### Install

```bash
node bin/aicrew.js install gemini
# or after global install:
aicrew install gemini
```

### What gets installed

| Location | Contents |
|----------|----------|
| `~/Agents/` | Shared source of truth (always populated) |

Gemini CLI prints post-install instructions for wiring commands manually (varies by Gemini CLI version).

### Wire manually

Point your Gemini CLI commands config to `~/Agents/commands/` or reference files directly:

```bash
# Example: reference a command inline
cat ~/Agents/commands/dev.md
```

### First command to run

After wiring, use the command text from `~/Agents/commands/dev.md` as your Gemini prompt, or use it as a slash command if your Gemini CLI version supports that.

### Available actions

All commands in `~/Agents/commands/` are available:
`/dev`, `/fix`, `/quick`, `/conclude`, `/update-skills`, `/harness-audit`, `/session`, `/handoff`, `/benchmark`, `/brainstorm`, `/lean on`, `/lean off`, `/terse`, `/normal`.

### Interactive checkpoints

At each checkpoint, use your platform's native interactive ask/question tool to pause and collect the user's answer. If no such tool is available, end your turn and wait for the user — never fabricate or assume the answer.

Known tool (use if available): native ask tool (e.g. `ask_human`).

---

## Antigravity

### Install

Antigravity reads `~/Agents/commands/` directly.

```bash
node bin/aicrew.js install           # populates ~/Agents/ (all platforms)
# or:
aicrew install               # same
```

`aicrew install gemini` also works — both just populate `~/Agents/`.

### What to configure

In your Antigravity config, point the commands reference to `~/Agents/commands/`.

### First command to run

```
/dev I want to add a login page with email + password
```

### Available actions

All slash commands from `~/Agents/commands/`:
`/dev`, `/fix`, `/quick`, `/conclude`, `/update-skills`, `/harness-audit`, `/session`, `/handoff`, `/brainstorm`, `/lean on`, `/lean off`, `/terse`, `/normal`.

### Interactive checkpoints

At each checkpoint, use your platform's native interactive ask/question tool to pause and collect the user's answer. If no such tool is available, end your turn and wait for the user — never fabricate or assume the answer.

Known tool (use if available): native `ask` tool.

---

## All platforms at once

```bash
node bin/aicrew.js install         # installs for all supported platforms
node bin/aicrew.js install all     # same
```

---

## Verify any platform

```bash
aicrew status
```

Expected output:

```
=== aicrew status ===

Shared assets (~/Agents/):     ✓ populated
Claude Code:                   ✓ ~/.claude/commands/ (17 symlinks), hooks registered
Cursor:                        ✓ ~/.cursor/mcp.json linked
Codex:                         ✓ ~/.codex/skills/ (18 skill folders)
Gemini CLI:                    ⚠ ~/Agents/ populated; manual Gemini config needed
```

---

## Re-install / update skills

```bash
aicrew update               # pull latest skills from package → ~/Agents/
# or per platform:
aicrew install claude       # re-runs claude install (merge, not clobber)
aicrew install codex        # re-runs codex install
```

---

## See also

- **Complete action matrix:** [`platform-entry-points.md`](./platform-entry-points.md)
- **Install command reference:** run `aicrew install --help` (CLI) or use the `aicrew-install` Codex skill
- **Skills system overview:** [`../SKILLS_SYSTEM.md`](../SKILLS_SYSTEM.md)

## Upgrading MCP integrations

New Cursor and Codex MCP configurations register only the graph server. If the npm installer cannot fetch the graph server, use the [official v0.13.0 release](https://github.com/DeusData/codebase-memory-mcp/releases/tag/v0.13.0). The npm installer already selects the portable archive on Linux. If installing the binary by hand on a system with an older glibc, select the portable archive. The updated releases and licenses are listed in the [third-party notices](../../THIRD_PARTY_NOTICES.md). For Context Mode, use the [upstream plugin setup](https://github.com/mksglu/context-mode/blob/main/install.md) if your host supports it. The reviewed v2.2.25 npm release requires Node 24.15+.

`aicrew update` preserves existing Cursor MCP files and links, including legacy links to `config/mcp/cursor.local.json`, and preserves configured Codex entries. It does not edit Claude Code's native MCP settings. To switch an older install to the current defaults, review your host's active configuration, merge the entries you want, then restart the host. Review any old `context-mode@1.x`, `token-optimizer-mcp`, archived GitHub/Postgres example, or obsolete SQLite/Playwright alias in that config.

Use the current [GitHub MCP](https://github.com/github/github-mcp-server), Microsoft Playwright MCP, [Brave Search MCP](https://github.com/brave/brave-search-mcp-server), or your chosen database integration with its own documented setup. Database and GitHub examples with old package names are no longer in the Cursor template.
