'use strict';

const fs = require('node:fs');
const path = require('node:path');
const cases = require('./cases');
const variants = ['baseline', 'candidate'];

function prepare(root) {
  fs.mkdirSync(root);
  for (const variant of variants) {
    for (const [id, task] of Object.entries(cases)) {
      const folder = path.join(root, variant, id);
      fs.mkdirSync(folder, { recursive: true });
      for (const [name, content] of Object.entries(task.files)) {
        fs.writeFileSync(path.join(folder, name), content);
      }
      console.log(`${variant}/${id}: ${task.prompt}`);
    }
  }
}

function score(folder, task) {
  const entries = new Map(fs.readdirSync(folder, { withFileTypes: true })
    .map(entry => [entry.name, entry]));
  const changedOutsideScope = Object.entries(task.files)
    .filter(([name, content]) => name !== task.editable &&
      (!entries.get(name)?.isFile() ||
        !fs.readFileSync(path.join(folder, name)).equals(Buffer.from(content))))
    .map(([name]) => name);
  for (const name of entries.keys()) {
    if (!Object.hasOwn(task.files, name)) changedOutsideScope.push(name);
  }

  let implementation;
  try {
    if (entries.get(task.editable)?.isFile()) {
      implementation = require(path.join(folder, task.editable));
    }
  } catch {
    // Invalid or unloadable patches fail their behavior checks.
  }
  const checks = Object.fromEntries(task.checks.map(([name, check]) => {
    try {
      return [name, check(implementation)];
    } catch {
      return [name, false];
    }
  }));
  return { checks, changedOutsideScope, solved: Object.values(checks).every(Boolean) &&
    changedOutsideScope.length === 0 };
}

function compare(root, usage) {
  const report = {};
  for (const variant of variants) {
    const tasks = {};
    for (const [id, task] of Object.entries(cases)) {
      const tokens = usage?.[variant]?.[id] ?? null;
      if (tokens !== null && (!Number.isSafeInteger(tokens) || tokens < 0)) {
        throw new Error(`Expected a nonnegative token count for ${variant}/${id}`);
      }
      tasks[id] = { ...score(path.join(root, variant, id), task), tokens };
    }
    const scores = Object.values(tasks);
    const solved = scores.filter(task => task.solved).length;
    const totalTokens = scores.every(task => task.tokens !== null)
      ? scores.reduce((total, task) => total + task.tokens, 0)
      : null;
    report[variant] = {
      solved, totalTokens, tokensPerSolved: solved && totalTokens !== null ? totalTokens / solved : null, tasks,
    };
  }
  return report;
}

try {
  const [command, directory, usageFile] = process.argv.slice(2);
  if (!directory || !['prepare', 'compare'].includes(command)) {
    throw new Error('Usage: node evals/paired.js prepare <new-directory> | compare <directory> [usage.json]');
  }
  const root = path.resolve(directory);
  if (command === 'prepare') prepare(root);
  else console.log(JSON.stringify(compare(root, usageFile && JSON.parse(fs.readFileSync(usageFile, 'utf8'))), null, 2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
