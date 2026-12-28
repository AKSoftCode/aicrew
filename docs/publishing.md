# Publish AICrew skills and plugins

The source for all channels is the three portable skills in `skills/`. Update those folders and run the relevant evals before preparing a release.

## Build the release files

Requirements are Node.js 18 or newer and the `zip` command. Set the same release version in `plugin.json` and `.claude-plugin/plugin.json`, then run:

```bash
npm run release:plugins
```

The script prints a new build folder under `dist/publish/`. It stages the three skills with their runtime references and builds the Codex/ChatGPT, Cursor, and Claude ZIPs. It leaves the source checkout untouched. Keep the build output for the version you submit so you can reproduce or inspect it. The standalone skill eval definitions remain in GitHub.

## ClawHub

Use the [ClawHub CLI](https://github.com/openclaw/clawhub/blob/main/docs/cli.md#skill-publish-path) and sign in as a publisher authorized for your chosen handle.

```bash
clawhub login
clawhub whoami
npm run release:plugins -- --clawhub-owner YOUR_HANDLE --clawhub-dry-run
```

When you approve the preview, run the same command with `--publish-clawhub` in place of `--clawhub-dry-run`. This publishes each skill that has changed. ClawHub handles each skill's version independently and can hold a publication for review. If a later skill fails after an earlier one succeeds, fix the failure and rerun. The CLI skips unchanged content. ClawHub publishes submitted skills under MIT-0, so only use the publish flag if you can authorize that license for the submitted material. [ClawHub publishing rules](https://github.com/openclaw/clawhub/blob/main/docs/publishing.md)

## Codex and ChatGPT

Upload the `aicrew-<version>-codex-chatgpt.zip` file through the [OpenAI plugin submission portal](https://developers.openai.com/plugins/deploy/submission). Use a verified publisher identity, resolve the package and skill checks, and submit for review. Submit updates as a new ZIP on the existing plugin entry. Once approved and published, the same entry serves Codex and ChatGPT.

## Cursor

Publish or update the GitHub repository that contains the root `plugin.json`, then use the existing listing or submit the repository URL at [Cursor Marketplace](https://cursor.com/marketplace/publish). The root manifest follows the portable Agent Plugins format. The generated `cursor/` folder and ZIP provide an equivalent Cursor-native manifest if you distribute a separate plugin repository.

## Claude

For the [public Claude directory](https://claude.ai/directory/manage), use the generated Claude package. The repository root includes the CLI in `bin/`, which is supported for Claude Code installations. The public directory requires the skills-only package. Submit updates to the existing directory entry. For direct installation through AICrew's GitHub-hosted marketplace, the published repository includes a marketplace manifest:

```text
/plugin marketplace add AKSoftCode/aicrew
/plugin install aicrew@aicrew-marketplace
```

After a GitHub update, refresh the marketplace and update the installed plugin. See the [Claude Code marketplace guide](https://code.claude.com/docs/en/plugin-marketplaces).

## Skills CLI and skills.sh

The Skills CLI reads the public GitHub source, so users can install updates from it after the source changes are published. Check what it finds with:

```bash
npx skills add AKSoftCode/aicrew --list
```

The skills.sh directory can display an unavailable message even when this command finds the skills. The repository's install commands and direct links to the skills work independently of that directory page.
