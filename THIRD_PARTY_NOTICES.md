# Third-party software

AICrew's CLI has no npm runtime dependencies. MCP servers run separately under the host's configuration. The portable skill and plugin bundles contain instructions and supporting assets. The references below identify the executable tools mentioned in the current installation guide.

| Tool | Version reviewed | License | Distribution |
| --- | --- | --- | --- |
| [codebase-memory-mcp](https://github.com/DeusData/codebase-memory-mcp) | 0.13.0 | MIT | Separately installed graph server (Node 18+ for npm installer). |
| [Context Mode](https://github.com/mksglu/context-mode) | 2.2.25 | Elastic License 2.0 | Optional upstream plugin (Node 24.15+ for the npm package). |
| [Perplexity MCP](https://github.com/perplexityai/modelcontextprotocol) | 1.5.0 | MIT | Optional Cursor entry. |
| [MCP filesystem](https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem) | 2.6.0 | See packaged LICENSE | Optional Cursor entry (Node 24+). |
| [MCP memory](https://github.com/modelcontextprotocol/servers/tree/main/src/memory) | 2.2.4 | See packaged LICENSE | Optional Cursor entry (Node 24+). |
| [Brave Search MCP](https://github.com/brave/brave-search-mcp-server) | 2.2.0 | MIT | Optional Cursor entry. |
| [Playwright MCP](https://github.com/microsoft/playwright-mcp) | 0.0.88 | Apache-2.0 | Optional Cursor entry (Node 20+). |
| [GitKraken via GitLens](https://help.gitkraken.com/gitlens/) | Host-managed | See upstream terms | Optional Cursor entry using the installed GitLens helper. |

[Platform setup and upgrade behavior](skills/docs/install-by-platform.md#upgrading-mcp-integrations)

## Adapted guidance and design references

AICrew's Karpathy guardrails adapt the MIT-licensed [Karpathy Guidelines](https://github.com/multica-ai/andrej-karpathy-skills/blob/main/skills/karpathy-guidelines/SKILL.md). RTK, NeMo Guardrails, and Headroom inform design choices documented in the [guardrails taxonomy](skills/docs/guardrails-taxonomy.md). Those projects are not bundled as runtime dependencies.
