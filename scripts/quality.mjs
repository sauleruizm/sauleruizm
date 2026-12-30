#!/usr/bin/env node
/**
 * Runs the project's configured quality gates and writes a Markdown report.
 *
 * Usage:
 *   node scripts/quality.mjs [--story <id>] [--out <file>] [--config <file>]
 *
 * The configuration lives in quality.config.json. A missing command is reported
 * as "not configured"; it is never treated as a pass. Required gates fail the
 * process when missing or when their command returns a non-zero exit code.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, isAbsolute, join, resolve } from 'node:path';

const ROOT = process.cwd();
const GATE_ORDER = [
  'build',
  'lint',
  'unit',
  'browser',
  'visual',
  'accessibility',
  'seo',
  'dependencies',
  'secrets',
];

function parseArgs(argv) {
  const options = {};
  for (let index = 0; index < argv.length; index += 1) {
    const value = argv[index];
    if (value.startsWith('--')) {
      const key = value.slice(2);
      const next = argv[index + 1];
      if (next && !next.startsWith('--')) {
        options[key] = next;
        index += 1;
      } else {
        options[key] = true;
      }
    }
  }
  return options;
}

function fail(message) {
  console.error(`Error: ${message}`);
  process.exit(1);
}

const options = parseArgs(process.argv.slice(2));
const configPath = options.config
  ? resolve(ROOT, String(options.config))
  : join(ROOT, 'quality.config.json');
if (!existsSync(configPath)) {
  fail(`No existe ${configPath}. Crea quality.config.json o pasa --config.`);
}

const config = JSON.parse(readFileSync(configPath, 'utf8'));
const commands = config.commands || {};
const required = new Set(config.required || ['build', 'lint']);
const timeout = Number(config.timeoutMs || 600000);

const results = [];
for (const gate of GATE_ORDER) {
  const command = commands[gate];
  if (!command) {
    results.push({
      gate,
      command: null,
      status: 'not-configured',
      code: null,
      duration: 0,
      output: '',
    });
    continue;
  }

  const started = Date.now();
  const result = spawnSync(command, {
    cwd: ROOT,
    shell: true,
    encoding: 'utf8',
    timeout,
    maxBuffer: 20 * 1024 * 1024,
  });
  const duration = Date.now() - started;
  const output = `${result.stdout || ''}${result.stderr || ''}${result.error ? result.error.message : ''}`.trim();
  const code = result.error ? 1 : result.status;
  results.push({
    gate,
    command,
    status: code === 0 ? 'passed' : 'failed',
    code,
    duration,
    output,
  });
}

const failedRequired = results.filter(
  (result) => required.has(result.gate) && result.status !== 'passed',
);
const failedConfigured = results.filter(
  (result) => result.command && result.status === 'failed',
);

function fence(text) {
  return `~~~text\n${text || '(sin salida)'}\n~~~`;
}

const lines = [
  '# Verificación de calidad',
  '',
  `- Fecha: ${new Date().toISOString()}`,
  `- Historia: ${options.story || '(sin especificar)'}`,
  `- Configuración: ${configPath}`,
  `- Resultado global: ${failedRequired.length === 0 && failedConfigured.length === 0 ? 'PASS' : 'FAIL'}`,
  '',
  '| Puerta | Estado | Comando | Código | Duración |',
  '| --- | --- | --- | --- | --- |',
  ...results.map(
    (result) =>
      `| ${result.gate} | ${result.status} | ${result.command ? `\`${result.command}\`` : '—'} | ${result.code ?? '—'} | ${result.duration} ms |`,
  ),
  '',
  '## Salida por puerta',
  '',
];

for (const result of results) {
  lines.push(`### ${result.gate}`);
  lines.push('');
  lines.push(`- Estado: **${result.status}**`);
  if (result.command) lines.push(`- Comando: \`${result.command}\``);
  if (result.code !== null) lines.push(`- Código de salida: ${result.code}`);
  if (result.output) {
    lines.push('');
    const output = result.output.length > 20000
      ? `${result.output.slice(0, 20000)}\n...[salida truncada]`
      : result.output;
    lines.push(fence(output));
  }
  lines.push('');
}

if (failedRequired.length > 0) {
  lines.push('## Bloqueos');
  lines.push('');
  for (const result of failedRequired) {
    lines.push(`- ${result.gate}: ${result.status}${result.command ? ` (\`${result.command}\`)` : ' (no configurado)'}`);
  }
  lines.push('');
}

const report = `${lines.join('\n')}\n`;
if (options.out) {
  const outPath = isAbsolute(String(options.out))
    ? String(options.out)
    : resolve(ROOT, String(options.out));
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, report);
  console.log(`Informe escrito en ${outPath}`);
} else {
  console.log(report);
}

if (failedRequired.length > 0 || failedConfigured.length > 0) {
  process.exit(1);
}
