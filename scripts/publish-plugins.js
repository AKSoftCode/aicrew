'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const packageManifest = require('../package.json');
const portableManifest = require('../plugin.json');
const claudeManifest = require('../.claude-plugin/plugin.json');

const project = path.resolve(__dirname, '..');
const skillCatalog = {
  'aicrew-harness': {
    categories: ['development', 'agents'],
    topics: ['coding-agents', 'agent-harness', 'testing'],
  },
  'aicrew-team': {
    categories: ['development', 'agents', 'automation'],
    topics: ['coding-agents', 'multi-agent', 'task-delegation', 'integration-testing'],
  },
  'aicrew-maintain': {
    categories: ['development', 'research', 'automation'],
    topics: ['agent-harness', 'agent-evaluation', 'research-monitoring'],
  },
};
const skillNames = Object.keys(skillCatalog);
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

function parseReleaseArgs(args) {
  const values = { 'out-dir': path.join(project, 'dist', 'publish') };
  const flags = new Set(['--help', '--clawhub-catalog', '--clawhub-dry-run', '--publish-clawhub']);
  const options = new Set(['--out-dir', '--clawhub-owner', '--clawhub-skill']);

  for (let index = 0; index < args.length; index++) {
    const argument = args[index];
    const equals = argument.indexOf('=');
    const option = equals < 0 ? argument : argument.slice(0, equals);
    if (flags.has(argument)) {
      values[argument.slice(2)] = true;
    } else if (options.has(option)) {
      const value = equals < 0 ? args[++index] : argument.slice(equals + 1);
      if (!value || (equals < 0 && value.startsWith('-'))) {
        throw new Error(`Missing value for ${option}`);
      }
      values[option.slice(2)] = value;
    } else {
      throw new Error(`Unknown argument: ${argument}`);
    }
  }

  return values;
}

function main() {
  const values = parseReleaseArgs(process.argv.slice(2));
  if (values.help) {
    console.log('Usage: npm run release:plugins -- [--out-dir DIR] [--clawhub-owner HANDLE] [--clawhub-dry-run | --publish-clawhub] [--clawhub-catalog] [--clawhub-skill NAME]');
    console.log('Builds plugin ZIPs locally. ClawHub publishing requires an authorized account and accepts its MIT-0 publishing terms.');
    return;
  }

  const dryRun = values['clawhub-dry-run'];
  const publish = values['publish-clawhub'];
  const owner = values['clawhub-owner'];
  const catalog = values['clawhub-catalog'];
  const selectedSkill = values['clawhub-skill'];
  if (dryRun && publish) throw new Error('Choose either a ClawHub preview or a publish');
  if ((dryRun || publish) && !owner) throw new Error('Specify --clawhub-owner HANDLE');
  if ((catalog || selectedSkill) && !dryRun && !publish) {
    throw new Error('ClawHub catalog and skill options require a preview or publish');
  }
  if (selectedSkill && !Object.hasOwn(skillCatalog, selectedSkill)) {
    throw new Error(`Choose a ClawHub skill: ${skillNames.join(', ')}`);
  }
  if (!/^\d+\.\d+\.\d+$/.test(portableManifest.version)) {
    throw new Error('Set a release version such as 0.1.0 in plugin.json');
  }

  if ([claudeManifest.version, packageManifest.version].some(version => version !== portableManifest.version)) {
    throw new Error('Keep the versions in package.json, plugin.json, and .claude-plugin/plugin.json in sync');
  }

  const outputRoot = path.resolve(values['out-dir']);
  fs.mkdirSync(outputRoot, { recursive: true });
  const output = fs.mkdtempSync(path.join(outputRoot, `${portableManifest.version}-`));
  const { name, version, description, author, homepage, repository, license, keywords } = portableManifest;
  const codex = buildPlugin(output, 'codex-chatgpt', 'plugin.json', portableManifest);
  const cursor = buildPlugin(output, 'cursor', '.cursor-plugin/plugin.json', {
    name, version, description, author, homepage, repository, license, keywords,
    displayName: 'AICrew',
    category: 'developer-tools',
    tags: ['coding-agents', 'multi-agent', 'testing'],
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
    for (const name of selectedSkill ? [selectedSkill] : skillNames) {
      const args = ['skill', 'publish', path.join(clawhubRoot, name), '--owner', owner];
      if (catalog) {
        const { categories, topics } = skillCatalog[name];
        args.push('--categories', categories.join(','), '--topics', topics.join(','));
        console.log(`${name} catalog: ${categories.join(', ')} | ${topics.join(', ')}`);
      }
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
