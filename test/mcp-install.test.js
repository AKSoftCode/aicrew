'use strict';

const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { test } = require('node:test');
const project = path.join(__dirname, '..');
const cli = path.join(project, 'bin', 'aicrew.js');
const configTemplates = ['claude.json', 'codex.toml', 'cursor.json', 'cursor.optional.json'];

async function temporaryDirectory(t) {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'aicrew-test-'));
  t.after(() => fs.rm(directory, { recursive: true, force: true }));
  return directory;
}

async function run(command, args, cwd, env = process.env) {
  const outputPath = path.join(cwd, '.command-output');
  const output = await fs.open(outputPath, 'w');
  let code;
  try {
    code = await new Promise((resolve, reject) => {
      const child = spawn(command, args, { cwd, env, stdio: ['ignore', output.fd, output.fd] });
      child.on('error', reject);
      child.on('close', resolve);
    });
  } finally {
    await output.close();
  }
  const text = await fs.readFile(outputPath, 'utf8');
  assert.equal(code, 0, text);
  return text;
}

function runCli(userDirectory, ...args) {
  return run(process.execPath, [cli, ...args], userDirectory, { ...process.env, HOME: userDirectory });
}

test('npm package includes public MCP templates and excludes the local Cursor config', async t => {
  const directory = await temporaryDirectory(t);
  const templates = path.join(directory, 'config', 'mcp');
  await fs.mkdir(templates, { recursive: true });
  await fs.copyFile(path.join(project, 'package.json'), path.join(directory, 'package.json'));
  await Promise.all(configTemplates.map(name =>
    fs.copyFile(path.join(project, 'config', 'mcp', name), path.join(templates, name))
  ));
  await fs.writeFile(path.join(templates, 'cursor.local.json'), '{"placeholder":"test only"}');

  const packArgs = ['pack', '--dry-run', '--ignore-scripts', '--json'];
  const env = { ...process.env, npm_config_cache: path.join(directory, '.npm-cache'), npm_config_loglevel: 'silent' };
  const stdout = process.env.npm_execpath
    ? await run(process.execPath, [process.env.npm_execpath, ...packArgs], directory, env)
    : await run('npm', packArgs, directory, env);
  const packed = new Set(JSON.parse(stdout)[0].files.map(file => file.path));
  for (const name of configTemplates) assert.ok(packed.has(`config/mcp/${name}`), name);
  assert.ok(!packed.has('config/mcp/cursor.local.json'));
});

test('Cursor update preserves the existing config and backup', async t => {
  const home = await temporaryDirectory(t);
  const cursor = path.join(home, '.cursor');
  await fs.mkdir(cursor);
  const config = path.join(cursor, 'mcp.json');
  const backup = config + '.bak';
  await fs.writeFile(config, '{"mcpServers":{"custom":{}}}\n');
  await fs.writeFile(backup, 'previous backup\n');

  await runCli(home, 'update', 'cursor');

  assert.equal(await fs.readFile(config, 'utf8'), '{"mcpServers":{"custom":{}}}\n');
  assert.ok((await fs.lstat(config)).isFile());
  assert.equal(await fs.readFile(backup, 'utf8'), 'previous backup\n');
});

test('Codex update preserves existing supported TOML declarations', async t => {
  const home = await temporaryDirectory(t);
  const codex = path.join(home, '.codex');
  await fs.mkdir(codex);
  const config = path.join(codex, 'config.toml');
  const declarations = [
    '[mcp_servers."codebase-memory-mcp"]\ncommand = "custom"\n',
    'mcp_servers."codebase-memory-mcp".command = "custom"\n',
    'mcp_servers = { "codebase-memory-mcp" = { command = "custom" } }\n',
    '[mcp_servers]\n"codebase-memory-mcp" = { command = "custom" }\n',
  ];

  for (const declaration of declarations) {
    await fs.writeFile(config, declaration);
    await runCli(home, 'update', 'codex');
    assert.equal(await fs.readFile(config, 'utf8'), declaration);
  }
});

test('fresh all-platform install seeds MCP config and portable Codex skills', async t => {
  const home = await temporaryDirectory(t);
  await runCli(home, 'install', 'all');
  const cursor = path.join(home, '.cursor', 'mcp.json');
  assert.deepEqual(JSON.parse(await fs.readFile(cursor, 'utf8')), require('../config/mcp/cursor.json'));
  const codex = path.join(home, '.codex');
  assert.match(await fs.readFile(path.join(codex, 'config.toml'), 'utf8'),
    /^\[mcp_servers\.codebase-memory-mcp\]$/m);
  for (const name of ['aicrew-harness', 'aicrew-team', 'aicrew-maintain']) {
    await fs.access(path.join(codex, 'skills', name, 'SKILL.md'));
  }
});

test('status reports a dangling Cursor config link as unreadable', { skip: process.platform === 'win32' }, async t => {
  const home = await temporaryDirectory(t);
  const cursor = path.join(home, '.cursor');
  await fs.mkdir(cursor);
  const config = path.join(cursor, 'mcp.json');
  await fs.symlink('missing.json', config);

  await runCli(home, 'update', 'cursor');
  assert.equal(await fs.readlink(config), 'missing.json');
  const stdout = await runCli(home, 'status');
  assert.match(stdout, /mcp\.json — unreadable/);
});

test('Codex update preserves a dangling config link without creating its target', { skip: process.platform === 'win32' }, async t => {
  const home = await temporaryDirectory(t);
  const codex = path.join(home, '.codex');
  await fs.mkdir(codex);
  const config = path.join(codex, 'config.toml');
  const missing = path.join(home, 'missing.toml');
  await fs.symlink(missing, config);

  const stdout = await runCli(home, 'update', 'codex');

  assert.equal(await fs.readlink(config), missing);
  await assert.rejects(fs.stat(missing), { code: 'ENOENT' });
  assert.match(stdout, /Unreadable Codex config/);
});
