import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { appendFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const WORKFLOW = join(dirname(fileURLToPath(import.meta.url)), 'workflow.mjs');

function run(root, ...args) {
  return spawnSync(process.execPath, [WORKFLOW, ...args], {
    encoding: 'utf8',
    env: { ...process.env, WORKFLOW_ROOT: root },
  });
}

function ok(root, ...args) {
  const result = run(root, ...args);
  assert.equal(result.status, 0, result.stderr || result.stdout);
  return result.stdout;
}

function fails(root, ...args) {
  const result = run(root, ...args);
  assert.notEqual(result.status, 0, `Se esperaba fallo: ${args.join(' ')}`);
  return `${result.stdout}${result.stderr}`;
}

function write(root, path, content) {
  mkdirSync(dirname(join(root, path)), { recursive: true });
  writeFileSync(join(root, path), content);
}

test('cambiar de perfil invalida un plan ya aprobado', () => {
  const root = mkdtempSync(join(tmpdir(), 'saru-profile-'));
  try {
    ok(root, 'init', '002-profile', '--title', 'Perfil', '--profile', 'balanced');
    write(root, 'specs/002-profile/spec.md', '# Spec\n');
    write(root, 'specs/002-profile/acceptance.md', '# Acceptance\n');
    ok(root, 'set', '002-profile', 'spec', 'pending-approval');
    ok(root, 'approve', '002-profile', 'spec', '--by', 'saru', '--note', 'Spec');
    write(root, 'specs/002-profile/design/design.md', '# Design\n');
    ok(root, 'set', '002-profile', 'design', 'pending-approval');
    ok(root, 'approve', '002-profile', 'design', '--by', 'saru', '--note', 'Design');
    write(root, 'specs/002-profile/plan.md', '# Plan\n');
    write(root, 'specs/002-profile/tasks.md', '# Tasks\n');
    write(root, 'specs/002-profile/models.md', '# Models\n');
    ok(root, 'set', '002-profile', 'plan', 'pending-approval');
    ok(root, 'approve', '002-profile', 'plan', '--by', 'saru', '--note', 'Plan');

    ok(root, 'set-profile', '002-profile', 'economy');
    const status = ok(root, 'status', '002-profile');
    assert.match(status, /plan\s+changes-requested/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('permite reaprobar una etapa cuyo propio artefacto quedó stale', () => {
  const root = mkdtempSync(join(tmpdir(), 'saru-reapprove-'));
  try {
    ok(root, 'init', '003-reapprove', '--title', 'Reapproval', '--profile', 'balanced');
    write(root, 'specs/003-reapprove/spec.md', '# Spec\n');
    write(root, 'specs/003-reapprove/acceptance.md', '# Acceptance\n');
    ok(root, 'set', '003-reapprove', 'spec', 'pending-approval');
    ok(root, 'approve', '003-reapprove', 'spec', '--by', 'saru', '--note', 'Spec');

    write(root, 'specs/003-reapprove/design/design.md', '# Design\n');
    ok(root, 'set', '003-reapprove', 'design', 'pending-approval');
    ok(root, 'approve', '003-reapprove', 'design', '--by', 'saru', '--note', 'Design');

    write(root, 'specs/003-reapprove/plan.md', '# Plan v1\n');
    write(root, 'specs/003-reapprove/tasks.md', '# Tasks v1\n');
    write(root, 'specs/003-reapprove/models.md', '# Models\n');
    ok(root, 'set', '003-reapprove', 'plan', 'pending-approval');
    ok(root, 'approve', '003-reapprove', 'plan', '--by', 'saru', '--note', 'Plan v1');

    appendFileSync(join(root, 'specs/003-reapprove/tasks.md'), '\nT1 done.\n');
    const staleStatus = ok(root, 'status', '003-reapprove');
    assert.match(staleStatus, /plan\s+changes-requested.*STALE/);

    ok(root, 'set', '003-reapprove', 'plan', 'pending-approval');
    ok(root, 'approve', '003-reapprove', 'plan', '--by', 'saru', '--note', 'Plan revalidado');

    const check = ok(root, 'check', '003-reapprove');
    assert.match(check, /no tiene aprobaciones obsoletas/);
    const status = ok(root, 'status', '003-reapprove');
    assert.match(status, /plan\s+approved/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('el workflow exige aprobaciones y las invalida al cambiar un artefacto', () => {
  const root = mkdtempSync(join(tmpdir(), 'saru-workflow-'));
  try {
    ok(root, 'init', '001-demo', '--title', 'Demo', '--prompt', 'Implementar una demo', '--profile', 'economy');

    const profiles = ok(root, 'profiles');
    assert.match(profiles, /balanced/);
    assert.match(profiles, /economy/);

    const economyModels = ok(root, 'models', '001-demo');
    assert.match(economyModels, /economy-spec-writer/);
    assert.match(economyModels, /longcat-2\.5-free/);
    assert.match(economyModels, /beam-free/);

    fails(root, 'init', '002-bad-profile', '--title', 'Bad', '--profile', 'missing');

    ok(root, 'set-profile', '001-demo', 'balanced');
    const balancedModels = ok(root, 'models', '001-demo');
    assert.match(balancedModels, /balanced-spec-writer/);
    assert.match(balancedModels, /deepseek-v4-pro/);

    write(root, 'specs/001-demo/spec.md', '# Spec\n\nContenido aprobado.\n');
    write(root, 'specs/001-demo/acceptance.md', '# Acceptance\n\nAC-01\n');

    fails(root, 'approve', '001-demo', 'spec', '--by', 'saru', '--note', 'sin estado');
    ok(root, 'set', '001-demo', 'spec', 'pending-approval');
    fails(root, 'approve', '001-demo', 'spec', '--by', 'saru');
    ok(root, 'approve', '001-demo', 'spec', '--by', 'saru', '--note', 'Alcance aprobado');

    write(root, 'specs/001-demo/design/design.md', '# Design\n\nDirección.\n');
    ok(root, 'set', '001-demo', 'design', 'pending-approval');
    ok(root, 'approve', '001-demo', 'design', '--by', 'saru', '--note', 'Diseño aprobado');

    write(root, 'specs/001-demo/plan.md', '# Plan\n');
    write(root, 'specs/001-demo/tasks.md', '# Tasks\n');
    write(root, 'specs/001-demo/models.md', '# Models\n');
    ok(root, 'set', '001-demo', 'plan', 'pending-approval');
    ok(root, 'approve', '001-demo', 'plan', '--by', 'saru', '--note', 'Plan aprobado');

    write(root, 'specs/001-demo/implementation.md', '# Implementation\n');
    ok(root, 'set', '001-demo', 'implementation', 'done');

    write(root, 'specs/001-demo/verification.md', '# Verification\n');
    ok(root, 'set', '001-demo', 'verification', 'pending-approval');
    ok(root, 'approve', '001-demo', 'verification', '--by', 'saru', '--note', 'Verificación aprobada');

    write(root, 'specs/001-demo/review.md', '# Review\n');
    ok(root, 'set', '001-demo', 'review', 'pending-approval');
    ok(root, 'approve', '001-demo', 'review', '--by', 'saru', '--note', 'Revisión aprobada');

    write(root, 'specs/001-demo/security.md', '# Security\n');
    ok(root, 'set', '001-demo', 'security', 'pending-approval');
    ok(root, 'approve', '001-demo', 'security', '--by', 'saru', '--note', 'Seguridad aprobada');

    ok(root, 'require', '001-demo', 'spec', 'design', 'plan', 'verification', 'review', 'security');

    appendFileSync(join(root, 'specs/001-demo/spec.md'), '\nCambio de alcance.\n');
    const check = fails(root, 'check', '001-demo');
    assert.match(check, /obsoletas|stale/i);
    fails(root, 'approve', '001-demo', 'commit', '--by', 'saru', '--note', 'No debería');

    const status = ok(root, 'status', '001-demo');
    assert.match(status, /STALE/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
