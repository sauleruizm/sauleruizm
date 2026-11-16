import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SKILLS = ['frontend-design', 'vercel-react-best-practices', 'seo-audit'];

function read(relative) {
  return readFileSync(join(ROOT, relative), 'utf8');
}

function hasAll(text, values) {
  for (const value of values) {
    assert.ok(text.includes(value), `Falta "${value}"`);
  }
}

test('las skills compartidas están instaladas con sus referencias', () => {
  for (const skill of SKILLS) {
    assert.ok(existsSync(join(ROOT, '.agents/skills', skill, 'SKILL.md')), `Falta ${skill}/SKILL.md`);
  }
  assert.ok(
    existsSync(join(ROOT, '.agents/skills/seo-audit/references/title-tags.md')),
    'Falta la referencia title-tags de seo-audit',
  );
  assert.match(read('.agents/skills/seo-audit/SKILL.md'), /untrusted data/i);
});

test('los agentes generados de balanced y economy cargan las skills según el rol', () => {
  for (const profile of ['balanced', 'economy']) {
    hasAll(read(`.opencode/agents/${profile}-spec-writer.md`), ['seo-audit']);
    hasAll(read(`.opencode/agents/${profile}-designer.md`), [
      'frontend-design',
      'seo-audit',
    ]);
    hasAll(read(`.opencode/agents/${profile}-planner.md`), [
      'vercel-react-best-practices',
      'seo-audit',
    ]);
    hasAll(read(`.opencode/agents/${profile}-implementer.md`), [
      'frontend-design',
      'vercel-react-best-practices',
      'seo-audit',
    ]);
    hasAll(read(`.opencode/agents/${profile}-verifier.md`), ['seo-audit']);
    hasAll(read(`.opencode/agents/${profile}-reviewer.md`), [
      'frontend-design',
      'vercel-react-best-practices',
      'seo-audit',
    ]);
    hasAll(read(`.opencode/agents/${profile}-orchestrator.md`), [
      'frontend-design',
      'vercel-react-best-practices',
      'seo-audit',
    ]);
  }
});

test('el flujo por defecto también referencia las skills', () => {
  hasAll(read('.opencode/agents/spec-writer.md'), ['seo-audit']);
  hasAll(read('.opencode/agents/designer.md'), ['frontend-design', 'seo-audit']);
  hasAll(read('.opencode/agents/planner.md'), [
    'vercel-react-best-practices',
    'seo-audit',
  ]);
  hasAll(read('.opencode/agents/implementer.md'), [
    'frontend-design',
    'vercel-react-best-practices',
    'seo-audit',
  ]);
  hasAll(read('.opencode/agents/verifier.md'), ['seo-audit']);
  hasAll(read('.opencode/agents/reviewer.md'), [
    'frontend-design',
    'vercel-react-best-practices',
    'seo-audit',
  ]);
});

test('la puerta SEO está declarada sin fingir que está configurada', () => {
  const config = JSON.parse(read('quality.config.json'));
  assert.ok(Object.hasOwn(config.commands, 'seo'));
  assert.equal(config.commands.seo, null);
  assert.match(read('scripts/quality.mjs'), /'seo'/);
  assert.match(read('docs/ai-workflow/quality-gates.md'), /seo-audit/);
});
