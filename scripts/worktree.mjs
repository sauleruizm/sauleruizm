#!/usr/bin/env node
/**
 * Creates isolated git worktrees for independent story tasks.
 *
 * Usage:
 *   node scripts/worktree.mjs create <story-id> <task-id>
 *   node scripts/worktree.mjs list
 *   node scripts/worktree.mjs remove <path>
 *
 * The branch is named story/<story-id>/<task-id>. The worktree lives next to the
 * repository, so OpenCode sessions can run in parallel without sharing files.
 */
import { existsSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

function fail(message) {
  console.error(`Error: ${message}`);
  process.exit(1);
}

function run(command, args, { inherit = false } = {}) {
  const result = spawnSync(command, args, {
    encoding: 'utf8',
    stdio: inherit ? 'inherit' : 'pipe',
  });
  if (result.error) fail(result.error.message);
  if (result.status !== 0) {
    const output = `${result.stdout || ''}${result.stderr || ''}`.trim();
    fail(output || `${command} ${args.join(' ')} falló con código ${result.status}`);
  }
  return `${result.stdout || ''}${result.stderr || ''}`.trim();
}

function clean(value) {
  const result = String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (!result) fail('El identificador no puede quedar vacío.');
  return result;
}

const root = run('git', ['rev-parse', '--show-toplevel']);
const repoName = basename(root);
const [command, ...args] = process.argv.slice(2);

if (!command || command === 'help') {
  console.log(`Uso:
  node scripts/worktree.mjs create <story-id> <task-id>
  node scripts/worktree.mjs list
  node scripts/worktree.mjs remove <path>`);
  process.exit(0);
}

if (command === 'list') {
  const output = run('git', ['worktree', 'list']);
  console.log(output);
  process.exit(0);
}

if (command === 'remove') {
  const target = args[0];
  if (!target) fail('Uso: remove <path>.');
  console.log(run('git', ['worktree', 'remove', target]));
  process.exit(0);
}

if (command === 'create') {
  const story = clean(args[0]);
  const task = clean(args[1]);
  if (!args[0] || !args[1]) fail('Uso: create <story-id> <task-id>.');
  const branch = `story/${story}/${task}`;
  const worktree = resolve(root, '..', `${repoName}-${story}-${task}`);

  if (existsSync(worktree)) fail(`Ya existe el directorio ${worktree}.`);
  const branchExists = spawnSync('git', ['show-ref', '--verify', '--quiet', `refs/heads/${branch}`], {
    cwd: root,
  });
  if (branchExists.status === 0) fail(`Ya existe la rama ${branch}.`);

  run('git', ['worktree', 'add', '-b', branch, worktree, 'HEAD']);
  console.log(`Worktree creado: ${worktree}`);
  console.log(`Rama: ${branch}`);
  console.log(`Abre una sesión de OpenCode en ese directorio y ejecuta /story.implement ${story} ${task}.`);
  console.log('No fusiones ni elimines el worktree sin revisar y aprobar sus cambios.');
  process.exit(0);
}

fail(`Comando desconocido: ${command}.`);
