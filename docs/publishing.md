# Publish AICrew skills and plugins

The source for all channels is the three portable skills in `skills/`. Update those folders and run the relevant evals before preparing a release.

## Build the release files

Requirements are Node.js 18 or newer and the `zip` command. Set the same release version in `package.json`, `plugin.json`, and `.claude-plugin/plugin.json`, then run:

```bash
npm run release:plugins
```

The script prints a new build folder under `dist/publish/`. It stages the three skills with their runtime references and builds the Codex/ChatGPT, Cursor, and Claude ZIPs. It leaves the source checkout untouched. Keep the build output for the version you submit so you can reproduce or inspect it. The standalone skill eval definitions remain in GitHub. For a GitHub release, build from the revision the tag will point to and attach a SHA-256 checksum file for the exact ZIPs you upload.

## ClawHub

Use the [ClawHub CLI](https://github.com/openclaw/clawhub/blob/main/docs/cli.md#skill-publish-path) and sign in as a publisher authorized for your chosen handle.

```bash
clawhub login
clawhub whoami
npm run release:plugins -- --clawhub-owner YOUR_HANDLE --clawhub-dry-run --clawhub-catalog
```

When you approve the preview, run the same command with `--publish-clawhub` in place of `--clawhub-dry-run`. Use `--clawhub-catalog` for first publication or a catalog metadata change. It applies categories and topics for each skill and can create a new patch version even if its files match. Routine updates can omit that flag to keep the existing catalog metadata and skip unchanged content. Use `--clawhub-skill aicrew-harness` (or another skill name) to publish or retry a single skill. ClawHub handles each skill's version independently and can hold a publication for review. ClawHub publishes submitted skills under MIT-0, so only use the publish flag if you can authorize that license for the submitted material. [ClawHub publishing rules](https://github.com/openclaw/clawhub/blob/main/docs/publishing.md)

The catalog groups Harness under Development and Agents, Team under Development, Agents, and Automation, and Maintain under Development, Research, and Automation.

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

## Discovery metadata

The portable and Claude manifests include plugin keywords. The Cursor-native bundle also sets its Developer Tools category and tags. Final public categories and search visibility depend on the marketplace listing and review. Keep GitHub repository topics in the repository’s About settings.

## Skills CLI and skills.sh

The Skills CLI reads the public GitHub source, so users can install updates from it after the source changes are published. Check what it finds with:

```bash
npx skills add AKSoftCode/aicrew --list
```

The skills.sh directory can display an unavailable message even when this command finds the skills. The repository's install commands and direct links to the skills work independently of that directory page.
