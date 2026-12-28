'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { parseArgs } = require('node:util');
const portableManifest = require('../plugin.json');
const claudeManifest = require('../.claude-plugin/plugin.json');

const project = path.resolve(__dirname, '..');
const skillNames = ['aicrew-harness', 'aicrew-team', 'aicrew-maintain'];
const skillSource = path.join(project, 'skills');

function copySkill(name, destination) {
  const source = path.join(skillSource, name);
  const document = fs.readFileSync(path.join(source, 'SKILL.md'), 'utf8');
  const frontmatter = document.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)?.[1];
  if (!frontmatter?.split(/\r?\n/).includes(`name: ${name}`) ||
      !/^description:\s*\S/m.test(frontmatter)) {
    throw new Error(`Invalid skill frontmatter: ${name}`);
  }

  fs.mkdirSync(destination, { recursive: true });
  fs.copyFileSync(path.join(source, 'SKILL.md'), path.join(destination, 'SKILL.md'));
  for (const directory of ['agents', 'references', 'assets']) {
    const component = path.join(source, directory);
    if (!fs.existsSync(component)) continue;
    fs.cpSync(component, path.join(destination, directory), {
      recursive: true,
      filter(filename) {
        const entry = fs.lstatSync(filename);
        if (entry.isSymbolicLink()) throw new Error(`Skill bundle contains a symbolic link: ${filename}`);
        return !path.basename(filename).startsWith('.');
      },
    });
  }
}

function writeManifest(directory, filename, data) {
  const file = path.join(directory, filename);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
}

function buildPlugin(output, channel, manifestPath, manifest) {
  const directory = path.join(output, channel);
  writeManifest(directory, manifestPath, manifest);
  for (const name of skillNames) copySkill(name, path.join(directory, 'skills', name));
  fs.mkdirSync(path.join(directory, 'assets'));
  fs.copyFileSync(path.join(project, 'assets', 'aicrew-icon.png'), path.join(directory, 'assets', 'aicrew-icon.png'));
  fs.copyFileSync(path.join(project, 'LICENSE'), path.join(directory, 'LICENSE'));
  fs.copyFileSync(path.join(project, 'THIRD_PARTY_NOTICES.md'), path.join(directory, 'THIRD_PARTY_NOTICES.md'));
  fs.writeFileSync(path.join(directory, 'README.md'), `# AICrew

Choose **AICrew Harness** for scoped edits, **AICrew Team** for coordinated changes, or **AICrew Maintain** to evaluate harness improvements. Give the skill your goal, constraints, and checks. Set maintenance preferences in \`.ai/maintenance.md\` in your project.

Claude Code can install from the GitHub marketplace with \`/plugin install aicrew --marketplace AKSoftCode/aicrew\`.

See the [source and usage guide](${portableManifest.homepage}).
`);
  const archive = path.join(output, `aicrew-${portableManifest.version}-${channel}.zip`);
  execFileSync('zip', ['-q', '-X', '-r', archive, '.'], { cwd: directory, stdio: 'inherit' });
  return archive;
}

function main() {
  const { values } = parseArgs({
    options: {
      help: { type: 'boolean' },
      'out-dir': { type: 'string', default: path.join(project, 'dist', 'publish') },
      'clawhub-owner': { type: 'string' },
      'clawhub-dry-run': { type: 'boolean' },
      'publish-clawhub': { type: 'boolean' },
    },
  });
  if (values.help) {
    console.log('Usage: npm run release:plugins -- [--out-dir DIR] [--clawhub-owner HANDLE] [--clawhub-dry-run | --publish-clawhub]');
    console.log('Builds plugin ZIPs locally. ClawHub publishing requires an authorized account and accepts its MIT-0 publishing terms.');
    return;
  }

  const dryRun = values['clawhub-dry-run'];
  const publish = values['publish-clawhub'];
  const owner = values['clawhub-owner'];
  if (dryRun && publish) throw new Error('Choose either a ClawHub preview or a publish');
  if ((dryRun || publish) && !owner) throw new Error('Specify --clawhub-owner HANDLE');
  if (!/^\d+\.\d+\.\d+$/.test(portableManifest.version)) {
    throw new Error('Set a release version such as 0.1.0 in plugin.json');
  }

  if (claudeManifest.version !== portableManifest.version) {
    throw new Error('Keep the versions in plugin.json and .claude-plugin/plugin.json in sync');
  }

  const outputRoot = path.resolve(values['out-dir']);
  fs.mkdirSync(outputRoot, { recursive: true });
  const output = fs.mkdtempSync(path.join(outputRoot, `${portableManifest.version}-`));
  const { name, version, description, author, homepage, repository, license, keywords } = portableManifest;
  const codex = buildPlugin(output, 'codex-chatgpt', 'plugin.json', portableManifest);
  const cursor = buildPlugin(output, 'cursor', '.cursor-plugin/plugin.json', {
    name, version, description, author, homepage, repository, license, keywords,
    displayName: 'AICrew',
    logo: 'assets/aicrew-icon.png',
    skills: './skills/',
  });
  const claude = buildPlugin(output, 'claude', '.claude-plugin/plugin.json', { ...claudeManifest, version });

  const clawhubRoot = path.join(output, 'clawhub');
  for (const name of skillNames) copySkill(name, path.join(clawhubRoot, name));

  console.log(`Release output: ${output}`);
  console.log(`Codex and ChatGPT ZIP: ${codex}`);
  console.log(`Cursor ZIP: ${cursor}`);
  console.log(`Claude ZIP: ${claude}`);
  console.log(`ClawHub skill folders: ${clawhubRoot}`);

  if (dryRun || publish) {
    for (const name of skillNames) {
      const args = ['skill', 'publish', path.join(clawhubRoot, name), '--owner', owner];
      if (dryRun) args.push('--dry-run');
      execFileSync('clawhub', args, { cwd: output, stdio: 'inherit' });
    }
  }
}

try {
  main();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
