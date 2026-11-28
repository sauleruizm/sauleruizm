#!/usr/bin/env node
/**
 * Workflow state manager for agent-assisted development.
 *
 * Usage:
 *   node scripts/workflow.mjs init <id> --title "Title" [--prompt "Original prompt"]
 *   node scripts/workflow.mjs status <id>
 *   node scripts/workflow.mjs next <id>
 *   node scripts/workflow.mjs set <id> <stage> <status> [--note "note"]
 *   node scripts/workflow.mjs approve <id> <stage> [--by saru] [--note "note"]
 *   node scripts/workflow.mjs require <id> <stage> [stage...]
 *   node scripts/workflow.mjs check <id>
 *   node scripts/workflow.mjs list
 *
 * Stages: spec, design, plan, implementation, verification, review, security, commit, pr.
 * Approvals are explicit and hash-bound to their artifacts. If an approved artifact
 * changes, the approval becomes stale and downstream approvals are invalidated.
 */
import { createHash } from 'node:crypto';
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const ROOT = process.env.WORKFLOW_ROOT
  ? resolve(process.env.WORKFLOW_ROOT)
  : resolve(SCRIPT_DIR, '..');
const SPECS_DIR = join(ROOT, 'specs');

const STAGE_DEFS = [
  { id: 'spec', label: 'Especificación', artifacts: ['spec.md', 'acceptance.md'], gate: true },
  { id: 'design', label: 'Diseño y prototipo', artifacts: ['design/design.md'], gate: true },
  { id: 'plan', label: 'Plan técnico', artifacts: ['plan.md', 'tasks.md', 'models.md'], gate: true },
  { id: 'implementation', label: 'Implementación', artifacts: ['implementation.md'], gate: false },
  { id: 'verification', label: 'Verificación', artifacts: ['verification.md'], gate: true },
  { id: 'review', label: 'Revisión de código', artifacts: ['review.md'], gate: true },
  { id: 'security', label: 'Revisión de seguridad', artifacts: ['security.md'], gate: true },
  { id: 'commit', label: 'Commit', artifacts: [], gate: true },
  { id: 'pr', label: 'Pull request', artifacts: ['pr.md'], gate: true },
];

const STAGE_IDS = STAGE_DEFS.map((stage) => stage.id);
const GATE_IDS = STAGE_DEFS.filter((stage) => stage.gate).map((stage) => stage.id);
const PROFILES_DIR = join(SCRIPT_DIR, '..', 'config/model-profiles');
const ROLE_IDS = [
  'orchestrator',
  'spec-writer',
  'designer',
  'planner',
  'implementer',
  'verifier',
  'reviewer',
  'security-reviewer',
  'pr-writer',
  'docs-writer',
  'free-worker',
];

const DEPENDENCIES = {
  spec: [],
  design: ['spec'],
  plan: ['spec', 'design'],
  implementation: ['spec', 'design', 'plan'],
  verification: ['spec', 'design', 'plan', 'implementation'],
  review: ['spec', 'design', 'plan', 'implementation', 'verification'],
  security: ['spec', 'design', 'plan', 'implementation', 'verification'],
  commit: [
    'spec',
    'design',
    'plan',
    'implementation',
    'verification',
    'review',
    'security',
  ],
  pr: ['commit'],
};

const STATUSES = new Set([
  'pending',
  'in-progress',
  'pending-approval',
  'approved',
  'changes-requested',
  'done',
  'blocked',
  'skipped',
]);

function fail(message) {
  console.error(`Error: ${message}`);
  process.exit(1);
}

function parseArgs(argv) {
  const positional = [];
  const options = {};
  const booleanFlags = new Set(['force', 'help']);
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

function assertStoryId(id) {
  if (!id || !/^[a-z0-9][a-z0-9-]*$/.test(id)) {
    fail('El id debe usar minúsculas, números y guiones; por ejemplo 001-dark-mode.');
  }
}

function storyPaths(id) {
  const dir = join(SPECS_DIR, id);
  return { dir, state: join(dir, 'workflow.json') };
}

function assertProfileId(id) {
  if (!id || !/^[a-z0-9][a-z0-9-]*$/.test(id)) {
    fail('El perfil debe usar minúsculas, números y guiones; por ejemplo balanced o economy.');
  }
}

function loadProfile(id) {
  assertProfileId(id);
  const path = join(PROFILES_DIR, `${id}.json`);
  if (!existsSync(path)) {
    fail(`No existe el perfil ${id}. Crea config/model-profiles/${id}.json.`);
  }
  let profile;
  try {
    profile = JSON.parse(readFileSync(path, 'utf8'));
  } catch (error) {
    fail(`No se pudo leer el perfil ${id}: ${error.message}`);
  }
  if (!profile.models || typeof profile.models !== 'object') {
    fail(`El perfil ${id} no define "models".`);
  }
  for (const role of ROLE_IDS) {
    if (!profile.models[role]) fail(`El perfil ${id} no define el rol ${role}.`);
  }
  return { ...profile, id, file: relative(ROOT, path) };
}

function profileAgent(profileId, role) {
  return `${profileId}-${role}`;
}

function printProfiles() {
  if (!existsSync(PROFILES_DIR)) {
    console.log('No hay perfiles. Crea config/model-profiles/<id>.json.');
    return;
  }
  const profiles = readdirSync(PROFILES_DIR)
    .filter((file) => file.endsWith('.json'))
    .map((file) => loadProfile(file.slice(0, -5)))
    .sort((a, b) => a.id.localeCompare(b.id));
  if (profiles.length === 0) {
    console.log('No hay perfiles. Crea config/model-profiles/<id>.json.');
    return;
  }
  console.log('Perfiles disponibles:\n');
  for (const profile of profiles) {
    console.log(`${profile.id.padEnd(12)} ${profile.name.padEnd(16)} ${profile.billing}`);
    console.log(`${''.padEnd(12)} ${profile.description}`);
  }
}

function printProfile(profile) {
  console.log(`\nPerfil: ${profile.id} — ${profile.name}`);
  console.log(`Facturación: ${profile.billing}`);
  console.log(`Archivo: ${profile.file}\n`);
  console.log('Rol'.padEnd(20), 'Agente'.padEnd(28), 'Modelo');
  for (const role of ROLE_IDS) {
    console.log(
      role.padEnd(20),
      profileAgent(profile.id, role).padEnd(28),
      profile.models[role],
    );
  }
  if (Array.isArray(profile.notes) && profile.notes.length > 0) {
    console.log('\nNotas:');
    for (const note of profile.notes) console.log(`- ${note}`);
  }
}

function readState(id) {
  assertStoryId(id);
  const { state: statePath } = storyPaths(id);
  if (!existsSync(statePath)) {
    fail(`No existe ${relative(ROOT, statePath)}. Ejecuta primero /story.start.`);
  }
  const state = JSON.parse(readFileSync(statePath, 'utf8'));
  if (!state.profile) state.profile = 'balanced';
  return state;
}

function saveState(state) {
  const { state: statePath } = storyPaths(state.id);
  state.updatedAt = new Date().toISOString();
  writeFileSync(statePath, `${JSON.stringify(state, null, 2)}\n`);
}

function stageDef(id) {
  const def = STAGE_DEFS.find((stage) => stage.id === id);
  if (!def) fail(`Etapa desconocida: ${id}. Usa: ${STAGE_IDS.join(', ')}.`);
  return def;
}

function artifactHashes(state, def) {
  const { dir } = storyPaths(state.id);
  return def.artifacts.map((artifact) => {
    const absolute = join(dir, artifact);
    if (!existsSync(absolute) || !statSync(absolute).isFile()) {
      return { path: relative(ROOT, absolute), sha256: null, issue: 'missing' };
    }
    const text = readFileSync(absolute, 'utf8');
    if (text.trim().length === 0) {
      return { path: relative(ROOT, absolute), sha256: null, issue: 'empty' };
    }
    return {
      path: relative(ROOT, absolute),
      sha256: createHash('sha256').update(text).digest('hex'),
      issue: null,
    };
  });
}

function hashIssue(state, def) {
  const hashes = artifactHashes(state, def);
  const bad = hashes.filter((item) => item.issue);
  if (bad.length > 0) {
    return bad.map((item) => `${item.path} (${item.issue})`).join(', ');
  }
  if (def.id === 'spec') {
    const text = readFileSync(join(storyPaths(state.id).dir, 'spec.md'), 'utf8');
    if (/\[NEEDS CLARIFICATION/i.test(text)) {
      return 'spec.md todavía contiene [NEEDS CLARIFICATION]';
    }
  }
  return null;
}

function addHistory(state, action, by = 'saru', note = '') {
  state.history.push({ at: new Date().toISOString(), action, by, note });
}

function checkState(state, { write = true } = {}) {
  let upstreamStale = false;
  const stale = [];

  for (const def of STAGE_DEFS) {
    const stage = state.stages[def.id];
    if (!stage) continue;

    if (def.id === 'implementation' && upstreamStale && stage.status === 'done') {
      stage.status = 'changes-requested';
      stale.push(`${def.id} (dependencia modificada)`);
      continue;
    }

    if (!def.gate || !stage.approval) continue;

    const current = artifactHashes(state, def);
    const saved = stage.approval.artifacts || [];
    const mismatch =
      current.length !== saved.length ||
      current.some((item) => {
        const previous = saved.find((savedItem) => savedItem.path === item.path);
        return !previous || previous.sha256 !== item.sha256;
      });
    const alreadyStale = stage.approval.stale === true;

    if (upstreamStale || mismatch) {
      stage.approval.stale = true;
      if (stage.status === 'approved') stage.status = 'changes-requested';
      stale.push(`${def.id} (${mismatch ? 'artefacto modificado' : 'dependencia modificada'})`);
      if (!alreadyStale) {
        addHistory(
          state,
          'approval-stale',
          'system',
          mismatch ? 'Un artefacto aprobado cambió.' : 'Una dependencia aprobada cambió.',
        );
      }
      upstreamStale = true;
    } else if (alreadyStale) {
      upstreamStale = true;
    }
  }

  if (write) saveState(state);
  return { stale };
}

function dependencyIssues(state, stageId) {
  const issues = [];
  for (const dependency of DEPENDENCIES[stageId] || []) {
    const stage = state.stages[dependency];
    if (!stage) {
      issues.push(`${dependency}: no existe en el estado`);
      continue;
    }
    if (dependency === 'implementation') {
      if (stage.status !== 'done') {
        issues.push(`implementation: estado ${stage.status}, se requiere done`);
      }
      continue;
    }
    if (stage.status !== 'approved') {
      issues.push(`${dependency}: estado ${stage.status}, se requiere approved`);
    } else if (stage.approval?.stale) {
      issues.push(`${dependency}: aprobación obsoleta (stale)`);
    }
  }
  return issues;
}

function requireStages(state, stageIds) {
  checkState(state);
  const issues = [];
  for (const stageId of stageIds) {
    const stage = state.stages[stageId];
    if (!stage) {
      issues.push(`${stageId}: no existe en el estado`);
      continue;
    }
    if (stageId === 'implementation') {
      if (stage.status !== 'done') {
        issues.push(`implementation: estado ${stage.status}, se requiere done`);
      }
      continue;
    }
    if (stage.status !== 'approved') {
      issues.push(`${stageId}: estado ${stage.status}, se requiere approved`);
    } else if (stage.approval?.stale) {
      issues.push(`${stageId}: aprobación obsoleta (stale)`);
    }
  }
  if (issues.length > 0) {
    fail(`Puertas no satisfechas:\n- ${issues.join('\n- ')}`);
  }
}

function setStageStatus(state, stageId, status, note) {
  const def = stageDef(stageId);
  if (!STATUSES.has(status)) {
    fail(`Estado inválido: ${status}. Usa: ${[...STATUSES].join(', ')}.`);
  }
  if (def.gate && status === 'approved') {
    fail('Las puertas se aprueban con `approve`, no con `set`.');
  }
  if (def.gate && status === 'pending-approval') {
    const issue = hashIssue(state, def);
    if (issue) fail(`Faltan artefactos para ${stageId}: ${issue}`);
  }
  if (status === 'done') {
    const issues = dependencyIssues(state, stageId);
    if (issues.length > 0) {
      fail(`No se puede completar ${stageId}:\n- ${issues.join('\n- ')}.`);
    }
    const issue = hashIssue(state, def);
    if (issue) fail(`Faltan artefactos para completar ${stageId}: ${issue}`);
  }
  state.stages[stageId].status = status;
  addHistory(state, `set:${stageId}:${status}`, 'agent', note || '');
  saveState(state);
}

function approveStage(state, stageId, options) {
  const def = stageDef(stageId);
  if (!def.gate) fail(`${stageId} no es una puerta de aprobación.`);
  const currentStatus = state.stages[stageId].status;
  if (!['pending-approval', 'changes-requested'].includes(currentStatus)) {
    fail(
      `La etapa ${stageId} está en ${currentStatus}; prepara el artefacto y usa set ${stageId} pending-approval antes de aprobar.`,
    );
  }
  // Reapproval must be able to replace this stage's stale artifact hashes.
  // checkState also marks downstream approvals stale; dependencyIssues below
  // blocks only when this stage's prerequisites are stale or unapproved.
  checkState(state);
  const issues = dependencyIssues(state, stageId);
  if (issues.length > 0) {
    fail(`No se puede aprobar ${stageId}:\n- ${issues.join('\n- ')}.`);
  }
  const issue = hashIssue(state, def);
  if (issue) fail(`Faltan artefactos para ${stageId}: ${issue}`);

  const by = String(options.by || 'saru');
  const note = String(options.note || '');
  if (!note.trim()) {
    fail('La aprobación necesita una nota que indique qué se aprobó (--note "...").');
  }

  state.stages[stageId].status = 'approved';
  state.stages[stageId].approval = {
    by,
    at: new Date().toISOString(),
    note: note.trim(),
    artifacts: artifactHashes(state, def),
    stale: false,
  };
  addHistory(state, `approve:${stageId}`, by, note.trim());
  saveState(state);
}

function printStatus(state) {
  const profile = loadProfile(state.profile);
  console.log(`\nHistoria: ${state.id} — ${state.title}`);
  console.log(`Perfil: ${profile.id} — ${profile.name} (${profile.billing})`);
  console.log(`Creada: ${state.createdAt}\n`);
  for (const def of STAGE_DEFS) {
    const stage = state.stages[def.id];
    const approval = stage.approval
      ? `${stage.approval.by} ${stage.approval.at}${stage.approval.stale ? ' [STALE]' : ''}`
      : '-';
    console.log(
      `${def.id.padEnd(15)} ${String(stage.status).padEnd(20)} ${approval}`,
    );
  }
  const next = nextAction(state);
  if (next) console.log(`\nSiguiente: ${next}`);
}

function nextAction(state) {
  for (const def of STAGE_DEFS) {
    if (!def.gate) {
      if (state.stages[def.id].status !== 'done') {
        return `completar ${def.id} (/story.implement ${state.id})`;
      }
      continue;
    }
    const stage = state.stages[def.id];
    if (stage.status !== 'approved' || stage.approval?.stale) {
      return `${stage.status === 'pending-approval' ? 'aprobar' : 'preparar'} ${def.id} (/story.approve ${state.id} ${def.id})`;
    }
  }
  return null;
}

function listStories() {
  if (!existsSync(SPECS_DIR)) {
    console.log('No hay historias todavía. Usa /story.start.');
    return;
  }
  const entries = readdirSync(SPECS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .filter((name) => existsSync(join(SPECS_DIR, name, 'workflow.json')));
  if (entries.length === 0) {
    console.log('No hay historias todavía. Usa /story.start.');
    return;
  }
  for (const id of entries.sort()) {
    const state = readState(id);
    const next = nextAction(state);
    console.log(
      `${id} — ${state.title} [${state.profile}]${next ? ` → ${next}` : ' → completa'}`,
    );
  }
}

function commandInit(positional, options) {
  const id = positional[0];
  assertStoryId(id);
  const title = String(options.title || id);
  const prompt = String(options.prompt || '');
  const profile = loadProfile(String(options.profile || 'balanced'));
  const { dir, state: statePath } = storyPaths(id);
  if (existsSync(statePath)) {
    console.log(`La historia ${id} ya existe: ${relative(ROOT, statePath)}`);
    return;
  }
  mkdirSync(dir, { recursive: true });
  const now = new Date().toISOString();
  const stages = {};
  for (const def of STAGE_DEFS) {
    stages[def.id] = { status: 'pending', approval: null };
  }
  const state = {
    version: 1,
    id,
    title,
    profile: profile.id,
    createdAt: now,
    updatedAt: now,
    stages,
    history: [{ at: now, action: 'init', by: 'system', note: `${title} [${profile.id}]` }],
  };
  saveState(state);

  const storyPath = join(dir, 'story.md');
  if (!existsSync(storyPath)) {
    writeFileSync(
      storyPath,
      `# Historia: ${title}\n\n**Id:** ${id}\n**Creada:** ${now}\n\n## Prompt original\n\n${prompt || '_Pendiente de completar._'}\n\n## Contexto y decisiones\n\n_Pendiente de completar por el agente y el usuario._\n`,
    );
  }
  console.log(`Creada specs/${id}/ con workflow.json y story.md. Perfil: ${profile.id}.`);
}

function main() {
  const [command, ...rest] = process.argv.slice(2);
  const { positional, options } = parseArgs(rest);

  if (!command || command === 'help' || command === '--help' || command === '-h' || options.help) {
    console.log(`Uso:
  node scripts/workflow.mjs init <id> --title "Título" [--prompt "texto"]
  node scripts/workflow.mjs status <id>
  node scripts/workflow.mjs next <id>
  node scripts/workflow.mjs set <id> <stage> <status> [--note "nota"]
  node scripts/workflow.mjs approve <id> <stage> --note "qué se aprobó" [--by saru]
  node scripts/workflow.mjs require <id> <stage> [stage...]
  node scripts/workflow.mjs check <id>
  node scripts/workflow.mjs models <id>
  node scripts/workflow.mjs profiles
  node scripts/workflow.mjs set-profile <id> <profile> [--force]
  node scripts/workflow.mjs list

Etapas: ${STAGE_IDS.join(', ')}.
Puertas: ${GATE_IDS.join(', ')}.
Perfiles: ${existsSync(PROFILES_DIR) ? readdirSync(PROFILES_DIR).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5)).join(', ') : 'sin perfiles'}.`);
    return;
  }

  if (command === 'list') {
    listStories();
    return;
  }

  if (command === 'profiles') {
    printProfiles();
    return;
  }

  if (command === 'init') {
    commandInit(positional, options);
    return;
  }

  const id = positional[0];
  const state = readState(id);

  if (command === 'models') {
    printProfile(loadProfile(state.profile));
    return;
  }

  if (command === 'set-profile') {
    const profileId = positional[1];
    if (!profileId) fail('Uso: set-profile <id> <profile> [--force].');
    const profile = loadProfile(profileId);
    if (state.stages.implementation.status === 'done' && options.force !== true) {
      fail('La implementación ya está completada; usa --force para cambiar el perfil.');
    }
    const previousProfile = state.profile;
    state.profile = profile.id;
    addHistory(state, `set-profile:${profile.id}`, 'saru', String(options.note || ''));
    if (previousProfile !== profile.id && state.stages.plan.status === 'approved') {
      state.stages.plan.approval = { ...state.stages.plan.approval, stale: true };
      state.stages.plan.status = 'changes-requested';
      addHistory(state, 'approval-stale', 'system', 'Cambió el perfil de modelos; revisa models.md.');
    }
    saveState(state);
    checkState(state);
    console.log(`Perfil de ${id} cambiado a ${profile.id} — ${profile.name}.`);
    if (state.stages.plan.status === 'changes-requested') {
      console.log('Actualiza specs/' + id + '/models.md y vuelve a aprobar el plan.');
    }
    return;
  }

  if (command === 'status') {
    checkState(state);
    printStatus(state);
    return;
  }

  if (command === 'next') {
    checkState(state);
    const next = nextAction(state);
    console.log(next ? `Siguiente: ${next}` : 'La historia está completa según el workflow.');
    return;
  }

  if (command === 'check') {
    const { stale } = checkState(state);
    if (stale.length === 0) {
      console.log(`OK: ${id} no tiene aprobaciones obsoletas.`);
      return;
    }
    fail(`Aprobaciones obsoletas:\n- ${stale.join('\n- ')}`);
  }

  if (command === 'set') {
    const stageId = positional[1];
    const status = positional[2];
    if (!stageId || !status) fail('Uso: set <id> <stage> <status>.');
    setStageStatus(state, stageId, status, String(options.note || ''));
    console.log(`Actualizado ${stageId} -> ${status}.`);
    return;
  }

  if (command === 'approve') {
    const stageId = positional[1];
    if (!stageId) fail('Uso: approve <id> <stage> --note "..." [--by saru].');
    approveStage(state, stageId, options);
    console.log(`Aprobada la etapa ${stageId} de ${id}.`);
    return;
  }

  if (command === 'require') {
    const stages = positional.slice(1);
    if (stages.length === 0) fail('Uso: require <id> <stage> [stage...].');
    requireStages(state, stages);
    console.log(`OK: ${id} tiene aprobadas las puertas: ${stages.join(', ')}.`);
    return;
  }

  fail(`Comando desconocido: ${command}. Usa --help.`);
}

main();
