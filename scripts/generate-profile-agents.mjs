#!/usr/bin/env node
/**
 * Generates .opencode/agents/<profile>-<role>.md from config/model-profiles/*.json.
 *
 * Usage:
 *   node scripts/generate-profile-agents.mjs
 *   node scripts/generate-profile-agents.mjs --check
 *
 * The JSON profiles are the source of truth. Do not edit generated agents by hand.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(SCRIPT_DIR, '..');
const PROFILES_DIR = join(ROOT, 'config/model-profiles');
const AGENTS_DIR = join(ROOT, '.opencode/agents');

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

function fail(message) {
  console.error(`Error: ${message}`);
  process.exit(1);
}

function permissions(profileId, role) {
  const specOnly = [
    ['edit', '*', 'deny'],
    ['edit', 'specs/*', 'allow'],
    ['edit', 'specs/*/workflow.json', 'deny'],
    ['subagent', '*', 'deny'],
  ];
  const code = [
    ['edit', '*', 'allow'],
    ['edit', 'specs/*', 'allow'],
    ['edit', 'specs/*/workflow.json', 'deny'],
    ['subagent', '*', 'deny'],
  ];
  if (role === 'orchestrator') {
    return [
      ['edit', '*', 'deny'],
      ['edit', 'specs/*', 'allow'],
      ['edit', 'specs/*/workflow.json', 'deny'],
      ['subagent', '*', 'deny'],
      ['subagent', `${profileId}-*`, 'allow'],
      ['question', '*', 'allow'],
    ];
  }
  if (role === 'implementer' || role === 'free-worker') return code;
  if (role === 'docs-writer') {
    return [
      ['edit', '*', 'deny'],
      ['edit', 'docs/*', 'allow'],
      ['edit', '.opencode/skills/*', 'allow'],
      ['subagent', '*', 'deny'],
    ];
  }
  return specOnly;
}

function roleDefinition(profile, role) {
  const name = profile.name;
  const id = profile.id;
  const common = `Perteneces al perfil **${name}** de SaruFlow. No cambies de modelo ni de perfil por iniciativa propia.`;
  switch (role) {
    case 'orchestrator':
      return {
        description: `Orquesta historias SaruFlow con el perfil ${name} y delega en sus agentes`,
        mode: 'primary',
        system: `${common}

Eres el orquestador del perfil ${name}. Lee \`docs/ai-workflow/MANUAL.md\`, \`AGENTS.md\` y \`specs/<id>/workflow.json\`.

- Antes de delegar, ejecuta \`node scripts/workflow.mjs models <id>\` y usa el agente \`${id}-<rol>\` que corresponda.
- No edites código de producción: tu edición se limita a \`specs/\`.
- Detente en cada puerta y pide aprobación explícita. No apruebes por el usuario.
- No hagas commit, push, PR ni merge sin la aprobación específica.
- Si un artefacto aprobado cambia, las aprobaciones posteriores quedan invalidadas.
- Si falta información, pregunta antes de inventar requisitos.
- Para interfaces, asegura que el diseñador cargue \`frontend-design\`; para React/Next.js, que plan e implementación carguen \`vercel-react-best-practices\`; para páginas públicas, que plan, implementación, verificación y revisión carguen \`seo-audit\`.`,
      };
    case 'spec-writer':
      return {
        description: `Escribe especificaciones y criterios de aceptación (perfil ${name})`,
        mode: 'subagent',
        system: `${common}

Carga el skill \`spec-authoring\` y sigue su procedimiento. Si la historia incluye páginas públicas o contenido indexable, carga \`seo-audit\` y añade requisitos SEO verificables. Escribe \`specs/<id>/spec.md\` y \`specs/<id>/acceptance.md\`. No implementes código. Al terminar, deja \`spec\` en \`pending-approval\` y detente.`,
      };
    case 'designer':
      return {
        description: `Produce dirección visual y prototipo navegable (perfil ${name})`,
        mode: 'subagent',
        system: `${common}

Carga el skill \`design-prototype\` y, antes de definir la dirección visual, el skill \`frontend-design\`. Si hay páginas públicas, carga también \`seo-audit\` y documenta las consideraciones de rastreo, metadatos y estructura. La identidad y paleta aprobadas por el usuario prevalecen sobre los defaults de la skill. No modifiques \`src/\` ni implementes la aplicación final. Al terminar, deja \`design\` en \`pending-approval\` y detente.`,
      };
    case 'planner':
      return {
        description: `Genera plan técnico, tareas y coste estimado (perfil ${name})`,
        mode: 'subagent',
        system: `${common}

Carga el skill \`technical-planning\` y sigue su procedimiento. Si el stack es React/Next.js, carga \`vercel-react-best-practices\` y convierte en tareas solo las reglas aplicables. Si hay páginas públicas, carga \`seo-audit\` y añade requisitos de indexación, metadatos y Core Web Vitals. Usa \`node scripts/workflow.mjs models <id>\` para conocer los modelos del perfil. No instales dependencias ni implementes. Al terminar, deja \`plan\` en \`pending-approval\` y detente.`,
      };
    case 'implementer':
      return {
        description: `Implementa tareas aprobadas sin commit (perfil ${name})`,
        mode: 'subagent',
        system: `${common}

Carga el skill \`implementation-work\` y sigue su procedimiento. Para interfaces, carga \`frontend-design\` y respeta la dirección aprobada. Para React/Next.js, carga \`vercel-react-best-practices\` y aplica solo reglas compatibles con el stack. Para páginas públicas, carga \`seo-audit\` e implementa lo que aplique. Implementa solo la tarea indicada, ejecuta comprobaciones enfocadas y escribe \`implementation.md\`. No hagas commit, push ni PR. No modifiques \`workflow.json\`.`,
      };
    case 'verifier':
      return {
        description: `Ejecuta puertas de calidad y documenta evidencia (perfil ${name})`,
        mode: 'subagent',
        system: `${common}

Carga el skill \`quality-gates\` y sigue su procedimiento. Si hay páginas públicas, carga \`seo-audit\` y documenta la comprobación SEO manual. No ocultes fallos ni marques como superada una puerta no configurada. No modifiques código de producción. Al terminar, deja \`verification\` en \`pending-approval\` o bloqueada.`,
      };
    case 'reviewer':
      return {
        description: `Revisa código, regresiones y tests faltantes (perfil ${name})`,
        mode: 'subagent',
        system: `${common}

Carga el skill \`code-review\` y sigue su procedimiento. Revisa también la coherencia con \`frontend-design\` cuando haya interfaz, las reglas aplicables de \`vercel-react-best-practices\` cuando haya React/Next.js, y \`seo-audit\` cuando haya páginas públicas. Escribe \`review.md\` con hallazgos por severidad y referencias \`archivo:línea\`. No modifiques código de producción. Al terminar, deja \`review\` en \`pending-approval\` o bloqueada.`,
      };
    case 'security-reviewer':
      return {
        description: `Revisa secretos, autorización, datos y dependencias (perfil ${name})`,
        mode: 'subagent',
        system: `${common}

Carga el skill \`security-review\` y sigue su procedimiento. Escribe \`security.md\` con alcance, hallazgos, riesgos aceptados y límites. No prometas seguridad absoluta. Al terminar, deja \`security\` en \`pending-approval\` o bloqueada.`,
      };
    case 'pr-writer':
      return {
        description: `Redacta el borrador de pull request (perfil ${name})`,
        mode: 'subagent',
        system: `${common}

Carga el skill \`release-pr\` y sigue su procedimiento. Incluye en \`pr.md\` la evidencia de interfaz, rendimiento React y SEO cuando apliquen, con sus limitaciones. No crees el PR, no hagas push y no hagas merge.`,
      };
    case 'docs-writer':
      return {
        description: `Mantiene documentación, perfiles y skills de SaruFlow (perfil ${name})`,
        mode: 'subagent',
        system: `${common}

Carga el skill \`documentation\` y sigue su procedimiento. Mantén \`docs/ai-workflow/\` y \`config/model-profiles/\` alineados con los scripts. No edites comandos generados por Spec Kit ni cambies políticas sin pedirlo.`,
      };
    case 'free-worker':
      return {
        description: `Ejecuta tareas pequeñas y acotadas con bajo coste (perfil ${name})`,
        mode: 'subagent',
        steps: 8,
        system: `${common}

Trabaja solo en tareas acotadas: documentación, renombrados, tests simples o análisis de un archivo. No tomes decisiones de arquitectura, seguridad o producto. No apruebes puertas, no hagas commit, push ni PR. Si la tarea es ambigua o requiere más de 8 pasos, detente y pide ayuda al orquestador.`,
      };
    default:
      fail(`Rol desconocido: ${role}`);
  }
}

function yamlPermissions(rules) {
  return rules
    .map(([action, resource, effect]) => `  - action: ${action}\n    resource: ${JSON.stringify(resource)}\n    effect: ${effect}`)
    .join('\n');
}

function renderAgent(profile, role) {
  const def = roleDefinition(profile, role);
  const model = profile.models[role];
  if (!model) fail(`El perfil ${profile.id} no define el rol ${role}.`);
  const steps = def.steps ? `\nsteps: ${def.steps}` : '';
  return `---
description: ${JSON.stringify(def.description)}
mode: ${def.mode}
model: ${model}${steps}
permissions:
${yamlPermissions(permissions(profile.id, role))}
---

<!-- GENERATED by scripts/generate-profile-agents.mjs from config/model-profiles/${profile.id}.json. Do not edit by hand. -->

${def.system}
`;
}

const checkOnly = process.argv.includes('--check');
if (!existsSync(PROFILES_DIR)) fail('No existe config/model-profiles/.');
if (!checkOnly) mkdirSync(AGENTS_DIR, { recursive: true });

const profiles = readdirSync(PROFILES_DIR)
  .filter((file) => file.endsWith('.json'))
  .map((file) => {
    const id = file.slice(0, -5);
    const profile = JSON.parse(readFileSync(join(PROFILES_DIR, file), 'utf8'));
    if (!profile.id || profile.id !== id) fail(`El id de ${file} debe coincidir con el nombre del archivo.`);
    if (!profile.name) fail(`El perfil ${id} no tiene name.`);
    if (!profile.models) fail(`El perfil ${id} no tiene models.`);
    return profile;
  })
  .sort((a, b) => a.id.localeCompare(b.id));

const problems = [];
let written = 0;
for (const profile of profiles) {
  for (const role of ROLE_IDS) {
    const path = join(AGENTS_DIR, `${profile.id}-${role}.md`);
    const content = renderAgent(profile, role);
    if (checkOnly) {
      if (!existsSync(path) || readFileSync(path, 'utf8') !== content) {
        problems.push(path);
      }
    } else {
      writeFileSync(path, content);
      written += 1;
    }
  }
}

if (checkOnly) {
  if (problems.length > 0) {
    fail(`Agentes desactualizados:\n- ${problems.join('\n- ')}\nEjecuta pnpm profiles:generate.`);
  }
  console.log(`OK: ${profiles.length * ROLE_IDS.length} agentes generados están actualizados.`);
} else {
  console.log(`Generados ${written} agentes desde ${profiles.length} perfiles.`);
}
