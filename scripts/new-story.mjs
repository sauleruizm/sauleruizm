#!/usr/bin/env node
/**
 * Creates a Spec Kit feature and its workflow state without shell interpolation.
 *
 * Usage:
 *   node scripts/new-story.mjs "<prompt>" [--profile balanced|economy] [--short-name slug] [--title "Title"] [--dry-run]
 */
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(SCRIPT_DIR, '..');
const FEATURE_SCRIPT = join(ROOT, '.specify/scripts/bash/create-new-feature.sh');
const WORKFLOW_SCRIPT = join(ROOT, 'scripts/workflow.mjs');

function fail(message) {
  console.error(`Error: ${message}`);
  process.exit(1);
}

function parseArgs(argv) {
  const positional = [];
  const options = {};
  const booleanFlags = new Set(['dry-run', 'help']);
  for (let index = 0; index < argv.length; index += 1) {
    const value = argv[index];
    if (value.startsWith('--')) {
      const key = value.slice(2);
      if (booleanFlags.has(key)) {
        options[key] = true;
        continue;
      }
      const next = argv[index + 1];
      if (next && !next.startsWith('--')) {
        options[key] = next;
        index += 1;
      } else {
        options[key] = true;
      }
    } else {
      positional.push(value);
    }
  }
  return { positional, options };
}

function slugify(value) {
  const stopWords = new Set([
    'a', 'an', 'and', 'the', 'to', 'for', 'of', 'in', 'on', 'at', 'by', 'with',
    'from', 'is', 'are', 'be', 'this', 'that', 'my', 'our', 'your', 'want',
    'need', 'add', 'create', 'build', 'make', 'implement', 'un', 'una', 'unos',
    'unas', 'el', 'la', 'los', 'las', 'de', 'del', 'al', 'y', 'o', 'en', 'para',
    'por', 'con', 'sin', 'que', 'como', 'mi', 'mis', 'tu', 'tus', 'quiero',
    'necesito', 'crear', 'hacer', 'implementar', 'anadir', 'agregar', 'sobre',
  ]);
  const words = String(value || '')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length >= 3 && !stopWords.has(word));
  const selected = words.slice(0, 4);
  return (selected.length > 0 ? selected.join('-') : 'story').slice(0, 48);
}

const { positional, options } = parseArgs(process.argv.slice(2));
let prompt = positional.join(' ').trim();
if (!prompt && options['prompt-file']) {
  try {
    prompt = readFileSync(resolve(ROOT, String(options['prompt-file'])), 'utf8').trim();
  } catch (error) {
    fail(`No se pudo leer el archivo de prompt: ${error.message}`);
  }
}
if (!prompt) {
  fail('Uso: node scripts/new-story.mjs "<prompt>" [--profile balanced|economy] [--prompt-file <ruta>] [--short-name slug] [--title "Title"] [--dry-run].');
}
const profile = String(options.profile || 'balanced');
if (!/^[a-z0-9][a-z0-9-]*$/.test(profile)) {
  fail('El perfil debe usar minúsculas, números y guiones.');
}
if (!existsSync(join(ROOT, 'config/model-profiles', `${profile}.json`))) {
  fail(`No existe el perfil ${profile}. Usa uno de config/model-profiles/.`);
}

const shortName = String(options['short-name'] || slugify(prompt));
const title = String(options.title || prompt.replace(/\s+/g, ' ').slice(0, 90));

const featureArgs = [FEATURE_SCRIPT, '--json', '--short-name', shortName];
if (options['dry-run']) featureArgs.push('--dry-run');
featureArgs.push(prompt);

const feature = spawnSync('bash', featureArgs, {
  cwd: ROOT,
  encoding: 'utf8',
  stdio: ['ignore', 'pipe', 'pipe'],
});
if (feature.status !== 0) {
  fail(feature.stderr.trim() || 'No se pudo crear la historia con Spec Kit.');
}

let result;
try {
  result = JSON.parse(feature.stdout.trim());
} catch {
  fail(`Spec Kit no devolvió JSON válido:\n${feature.stdout}`);
}

const id = String(result.BRANCH_NAME || '').trim();
if (!id) fail('Spec Kit no devolvió BRANCH_NAME.');

if (options['dry-run']) {
  console.log(JSON.stringify({ ...result, id, title, shortName, profile, dryRun: true }, null, 2));
  process.exit(0);
}

const init = spawnSync(
  process.execPath,
  [WORKFLOW_SCRIPT, 'init', id, '--title', title, '--prompt', prompt, '--profile', profile],
  {
    cwd: ROOT,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  },
);
if (init.status !== 0) {
  fail(init.stderr.trim() || 'No se pudo crear workflow.json.');
}

console.log(`Historia creada: ${id}`);
console.log(`Carpeta: specs/${id}`);
console.log(`Perfil: ${profile}`);
console.log(`Siguiente: /story.specify ${id}`);
