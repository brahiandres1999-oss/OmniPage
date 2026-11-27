import type { AgentData, FaqItem, SkillItem } from '../types';
import type { Language } from '../i18n/translations';

/** Publication verified against npm and the GitHub release on 2026-11-26. */
export const omniSpecRelease = {
  version: '0.10.0',
  label: '0.10.0 Oficial',
  channel: 'latest',
  stableVersion: '0.10.0',
  published: true,
  tagPublished: true,
  releasePublished: true
} as const;

export const installCommand = 'npx --yes omni-spec init';

export const agentsByLang: Record<Language, Record<string, AgentData>> = {
  es: {
    antigravity: {
      name: 'Antigravity',
      flag: '--agent antigravity (o --agent plugin)',
      command: 'npx --yes omni-spec init --agent plugin',
      skillsPath: '~/.gemini/config/plugins/omni-spec/ (~180 KB)',
      rulesPath: 'CONSTITUTION.md (con --agent antigravity escribe .agents/)',
      mcpPath: 'Plugin bundle + ~/.gemini/antigravity/mcp_config.json',
      summary: 'Modo plugin global de huella cero (~180 KB) para no ensuciar el repositorio, o modo workspace con .agents/skills/ y reglas en CONSTITUTION.md.',
      invocation: '/omni-init',
      tip: 'Si cambias de repositorio a menudo, --agent plugin mantiene todas las skills, hooks y MCP activos sin duplicar carpetas en cada proyecto.'
    },
    claude: {
      name: 'Claude Code',
      flag: '--agent claude',
      command: 'npx --yes omni-spec init --agent claude',
      skillsPath: '.claude/skills/',
      rulesPath: 'CLAUDE.md',
      mcpPath: '.mcp.json',
      summary: 'Escribe las 9 skills en .claude/skills/, conecta la memoria en CLAUDE.md y registra el servidor MCP en .mcp.json para lectura en vivo.',
      invocation: '/omni-init',
      tip: 'Ejecuta /omni-init tras inicializar para calibrar proyecto, perfil general y contratos iniciales.'
    },
    cursor: {
      name: 'Cursor',
      flag: '--agent cursor',
      command: 'npx --yes omni-spec init --agent cursor',
      skillsPath: '.cursor/skills/',
      rulesPath: '.cursor/rules/omnispec.mdc',
      mcpPath: '.cursor/mcp.json',
      summary: 'Instala skills nativas en .cursor/skills/, reglas de alcance en .cursor/rules/omnispec.mdc y el servidor MCP en .cursor/mcp.json.',
      invocation: '/omni-init',
      tip: 'La regla .mdc activa las compuertas de OmniSpec cada vez que el compositor toca módulos protegidos.'
    },
    codex: {
      name: 'Codex CLI',
      flag: '--agent codex',
      command: 'npx --yes omni-spec init --agent codex',
      skillsPath: '.codex/skills/',
      rulesPath: 'AGENTS.md',
      mcpPath: '.codex/config.toml',
      summary: 'Genera las 9 skills en .codex/skills/, orienta el comportamiento desde AGENTS.md y añade la configuración MCP en .codex/config.toml.',
      invocation: '$omni-init',
      tip: 'En Codex CLI las skills instaladas se invocan con prefijo $, por ejemplo $omni-init o $omni-implement.'
    },
    copilot: {
      name: 'GitHub Copilot',
      flag: '--agent copilot',
      command: 'npx --yes omni-spec init --agent copilot',
      skillsPath: '.github/skills/',
      rulesPath: '.github/copilot-instructions.md',
      mcpPath: '.vscode/mcp.json',
      summary: 'Configura skills en .github/skills/, instrucciones persistentes en .github/copilot-instructions.md y servidor MCP para VS Code en .vscode/mcp.json.',
      invocation: '/omni-init',
      tip: 'Compatible tanto con agente en VS Code como con sesiones de revisión en GitHub.'
    },
    opencode: {
      name: 'OpenCode',
      flag: '--agent opencode',
      command: 'npx --yes omni-spec init --agent opencode',
      skillsPath: '.opencode/skills/',
      rulesPath: 'AGENTS.md',
      mcpPath: 'opencode.json',
      summary: 'Instala el set completo en .opencode/skills/, instrucciones compartidas en AGENTS.md y registra las herramientas MCP dentro de opencode.json.',
      invocation: '/omni-init',
      tip: 'OpenCode detecta los comandos /omni-* desde el primer arranque cuando el servidor MCP responde.'
    },
    kilo: {
      name: 'Kilo Code',
      flag: '--agent kilo',
      command: 'npx --yes omni-spec init --agent kilo',
      skillsPath: '.kilocode/skills/',
      rulesPath: '.kilocode/rules/omnispec.md',
      mcpPath: '.kilocode/mcp.json',
      summary: 'Publica las 9 skills en .kilocode/skills/, aplica las políticas de trabajo en .kilocode/rules/omnispec.md y conecta MCP en .kilocode/mcp.json.',
      invocation: '/omni-init',
      tip: 'Ideal para flujos por modos en Kilo sin reescribir manualmente el protocolo.'
    },
    gemini: {
      name: 'Gemini CLI',
      flag: '--agent gemini',
      command: 'npx --yes omni-spec init --agent gemini',
      skillsPath: '.gemini/skills/',
      rulesPath: 'GEMINI.md',
      mcpPath: '.gemini/settings.json',
      summary: 'Prepara .gemini/skills/, enlaza la constitución en GEMINI.md y declara el servidor omni-spec dentro de .gemini/settings.json.',
      invocation: '/omni-init',
      tip: 'Permite consultar blast-radius y memoria FTS5 directamente desde terminal.'
    },
    generic: {
      name: 'Genérico',
      flag: '--agent generic',
      command: 'npx --yes omni-spec init --agent generic',
      skillsPath: '.agents/skills/',
      rulesPath: 'AGENTS.md',
      mcpPath: 'CLI directo (omni-spec --json)',
      summary: 'Estructura portable basada en el estándar .agents/skills/ y AGENTS.md para cualquier agente compatible que prefiera invocar el CLI por JSON.',
      invocation: '/omni-init',
      tip: 'Úsalo en entornos corporativos cerrados o con herramientas propias que lean AGENTS.md.'
    }
  },
  en: {
    antigravity: {
      name: 'Antigravity',
      flag: '--agent antigravity (or --agent plugin)',
      command: 'npx --yes omni-spec init --agent plugin',
      skillsPath: '~/.gemini/config/plugins/omni-spec/ (~180 KB)',
      rulesPath: 'CONSTITUTION.md (with --agent antigravity writes .agents/)',
      mcpPath: 'Plugin bundle + ~/.gemini/antigravity/mcp_config.json',
      summary: 'Zero-footprint global plugin mode (~180 KB) that avoids cluttering your repo, or workspace mode with .agents/skills/ and CONSTITUTION.md.',
      invocation: '/omni-init',
      tip: 'If you switch repositories often, --agent plugin keeps all skills, hooks and MCP active without duplicating folders.'
    },
    claude: {
      name: 'Claude Code',
      flag: '--agent claude',
      command: 'npx --yes omni-spec init --agent claude',
      skillsPath: '.claude/skills/',
      rulesPath: 'CLAUDE.md',
      mcpPath: '.mcp.json',
      summary: 'Writes all 9 skills to .claude/skills/, wires context memory into CLAUDE.md and registers the MCP server in .mcp.json.',
      invocation: '/omni-init',
      tip: 'Run /omni-init right after setup to calibrate project context, the general profile and initial contracts.'
    },
    cursor: {
      name: 'Cursor',
      flag: '--agent cursor',
      command: 'npx --yes omni-spec init --agent cursor',
      skillsPath: '.cursor/skills/',
      rulesPath: '.cursor/rules/omnispec.mdc',
      mcpPath: '.cursor/mcp.json',
      summary: 'Installs native skills under .cursor/skills/, scoping rules in .cursor/rules/omnispec.mdc and MCP config in .cursor/mcp.json.',
      invocation: '/omni-init',
      tip: 'The .mdc rule enforces OmniSpec gates whenever Composer modifies guarded modules.'
    },
    codex: {
      name: 'Codex CLI',
      flag: '--agent codex',
      command: 'npx --yes omni-spec init --agent codex',
      skillsPath: '.codex/skills/',
      rulesPath: 'AGENTS.md',
      mcpPath: '.codex/config.toml',
      summary: 'Generates all 9 skills under .codex/skills/, sets project rules in AGENTS.md and appends the MCP server entry in .codex/config.toml.',
      invocation: '$omni-init',
      tip: 'In Codex CLI installed skills are invoked with the $ prefix, such as $omni-init or $omni-implement.'
    },
    copilot: {
      name: 'GitHub Copilot',
      flag: '--agent copilot',
      command: 'npx --yes omni-spec init --agent copilot',
      skillsPath: '.github/skills/',
      rulesPath: '.github/copilot-instructions.md',
      mcpPath: '.vscode/mcp.json',
      summary: 'Sets up skills in .github/skills/, persistent instructions in .github/copilot-instructions.md and VS Code MCP in .vscode/mcp.json.',
      invocation: '/omni-init',
      tip: 'Works seamlessly in VS Code agent sessions and repository-level coding workflows.'
    },
    opencode: {
      name: 'OpenCode',
      flag: '--agent opencode',
      command: 'npx --yes omni-spec init --agent opencode',
      skillsPath: '.opencode/skills/',
      rulesPath: 'AGENTS.md',
      mcpPath: 'opencode.json',
      summary: 'Installs the full skill set in .opencode/skills/, shared instructions in AGENTS.md and MCP tool bindings inside opencode.json.',
      invocation: '/omni-init',
      tip: 'OpenCode picks up /omni-* commands automatically on startup once the MCP server responds.'
    },
    kilo: {
      name: 'Kilo Code',
      flag: '--agent kilo',
      command: 'npx --yes omni-spec init --agent kilo',
      skillsPath: '.kilocode/skills/',
      rulesPath: '.kilocode/rules/omnispec.md',
      mcpPath: '.kilocode/mcp.json',
      summary: 'Publishes all 9 skills to .kilocode/skills/, enforces rules via .kilocode/rules/omnispec.md and registers MCP in .kilocode/mcp.json.',
      invocation: '/omni-init',
      tip: 'Great fit for mode-based editing in Kilo without manually rewriting engineering guardrails.'
    },
    gemini: {
      name: 'Gemini CLI',
      flag: '--agent gemini',
      command: 'npx --yes omni-spec init --agent gemini',
      skillsPath: '.gemini/skills/',
      rulesPath: 'GEMINI.md',
      mcpPath: '.gemini/settings.json',
      summary: 'Prepares .gemini/skills/, links the constitution inside GEMINI.md and registers the omni-spec server in .gemini/settings.json.',
      invocation: '/omni-init',
      tip: 'Lets you query AST blast-radius and FTS5 project memory straight from the terminal.'
    },
    generic: {
      name: 'Generic',
      flag: '--agent generic',
      command: 'npx --yes omni-spec init --agent generic',
      skillsPath: '.agents/skills/',
      rulesPath: 'AGENTS.md',
      mcpPath: 'Direct CLI (omni-spec --json)',
      summary: 'Portable layout built on .agents/skills/ and AGENTS.md for any compatible agent calling the deterministic CLI via JSON.',
      invocation: '/omni-init',
      tip: 'Use this in air-gapped environments or with custom tooling that reads AGENTS.md.'
    }
  }
};

export const skillsByLang: Record<Language, Record<string, SkillItem>> = {
  es: {
    init: {
      id: 'init',
      command: '/omni-init',
      stage: '1 · Entender',
      badge: 'Base del repositorio',
      short: 'Mapea stack y contexto',
      purpose: 'Mapea stack, convenciones, pruebas disponibles, constitución y contexto vivo del proyecto antes de tocar código.',
      outputs: ['CONSTITUTION.md', 'specs/project-context.md', '.omni-spec/contracts.json'],
      example: '/omni-init'
    },
    discuss: {
      id: 'discuss',
      command: '/omni-discuss',
      stage: '1 · Entender',
      badge: 'Exploración sin código',
      short: 'Explora sin editar código',
      purpose: 'Analiza arquitectura, bugs o alternativas con evidencia del repositorio sin editar archivos hasta acordar dirección.',
      outputs: ['Diagnóstico con evidencia', 'Opciones evaluadas', 'Observación en memory.db'],
      example: '/omni-discuss evaluar migración a Astro 7 sin islas React en runtime'
    },
    specify: {
      id: 'specify',
      command: '/omni-specify',
      stage: '1 · Entender',
      badge: 'Contrato FIT v2',
      short: 'Define alcance y criterios',
      purpose: 'Convierte la solicitud en un trabajo clasificado (feature, bugfix, techdebt o rfc) con criterios EARS medibles y alcance explícito.',
      outputs: ['specs/001-<slug>/spec.md', 'specs/001-<slug>/acceptance.json'],
      example: '/omni-specify rediseñar portal v0.10.0 con tokens Alabastro y Humo Cálido'
    },
    clarify: {
      id: 'clarify',
      command: '/omni-clarify',
      stage: '2 · Planificar',
      badge: 'Cero suposiciones',
      short: 'Resuelve decisiones abiertas',
      purpose: 'Detecta decisiones abiertas de producto, contratos de UI o permisos y las resuelve antes de invertir contexto en código.',
      outputs: ['Preguntas acotadas', 'Restricciones fijadas en spec.md'],
      example: '/omni-clarify'
    },
    plan: {
      id: 'plan',
      command: '/omni-plan',
      stage: '2 · Planificar',
      badge: 'Diseño + UI',
      short: 'Diseña arquitectura y UI',
      purpose: 'Define la arquitectura técnica, analiza blast-radius AST y exige sección ## UI & Interaction Design en trabajos con interfaz.',
      outputs: ['specs/001-<slug>/plan.md', 'omni-spec design grill 001'],
      example: '/omni-plan'
    },
    tasks: {
      id: 'tasks',
      command: '/omni-tasks',
      stage: '2 · Planificar',
      badge: 'Trazabilidad',
      short: 'Desglosa tareas verificables',
      purpose: 'Descompone plan.md en tareas atómicas vinculadas a criterios AC-XX y compuertas ejecutables en tasks.json y tasks.md.',
      outputs: ['specs/001-<slug>/tasks.json', 'specs/001-<slug>/tasks.md'],
      example: '/omni-tasks'
    },
    implement: {
      id: 'implement',
      command: '/omni-implement',
      stage: '3 · Construir y verificar',
      badge: 'Ejecución controlada',
      short: 'Ejecuta cambios acotados',
      purpose: 'Implementa tarea por tarea respetando alcance, contratos del perfil general y verificaciones reales tras cada cambio.',
      outputs: ['Código validado', 'Checks verdes de build/test/design'],
      example: '/omni-implement T-03'
    },
    audit: {
      id: 'audit',
      command: '/omni-audit',
      stage: '3 · Construir y verificar',
      badge: 'Coherencia y Slop Guard',
      short: 'Audita coherencia y UI',
      purpose: 'Audita sincronía entre spec, plan, tareas, evidencia y ejecuta UI-Slop Guard + checks Guardian sin aprobar nada por intuición.',
      outputs: ['omni-spec audit 001 --json', 'omni-spec design check --json'],
      example: '/omni-audit'
    },
    converge: {
      id: 'converge',
      command: '/omni-converge',
      stage: '3 · Construir y verificar',
      badge: 'Cierre y firma HMAC v4',
      short: 'Verifica y firma el cierre',
      purpose: 'Contrasta cada criterio en acceptance.json con evidencia observada, registra verification.md y firma la atestación HMAC-SHA256 v4.',
      outputs: ['specs/001-<slug>/verification.md', 'Atestación ~/.omni-spec/.../attestation.key'],
      example: '/omni-converge'
    }
  },
  en: {
    init: {
      id: 'init',
      command: '/omni-init',
      stage: '1 · Understand',
      badge: 'Repository baseline',
      short: 'Map stack & context',
      purpose: 'Maps stack, conventions, available test commands, constitution and live project context before touching code.',
      outputs: ['CONSTITUTION.md', 'specs/project-context.md', '.omni-spec/contracts.json'],
      example: '/omni-init'
    },
    discuss: {
      id: 'discuss',
      command: '/omni-discuss',
      stage: '1 · Understand',
      badge: 'Read-only exploration',
      short: 'Explore without edits',
      purpose: 'Analyzes architecture, bugs or trade-offs backed by repository evidence without modifying files until direction is agreed.',
      outputs: ['Evidence-backed diagnosis', 'Trade-off notes', 'Observation in memory.db'],
      example: '/omni-discuss evaluate Astro 7 migration with zero runtime React islands'
    },
    specify: {
      id: 'specify',
      command: '/omni-specify',
      stage: '1 · Understand',
      badge: 'FIT v2 contract',
      short: 'Scope & EARS criteria',
      purpose: 'Turns a request into a typed work item (feature, bugfix, techdebt or rfc) with measurable EARS acceptance criteria.',
      outputs: ['specs/001-<slug>/spec.md', 'specs/001-<slug>/acceptance.json'],
      example: '/omni-specify redesign v0.10.0 portal with Alabastro and Warm Smoke tokens'
    },
    clarify: {
      id: 'clarify',
      command: '/omni-clarify',
      stage: '2 · Plan',
      badge: 'Zero guesswork',
      short: 'Resolve open decisions',
      purpose: 'Surfaces open product, UI contract or authorization decisions and resolves them before coding begins.',
      outputs: ['Targeted questions', 'Constraints locked into spec.md'],
      example: '/omni-clarify'
    },
    plan: {
      id: 'plan',
      command: '/omni-plan',
      stage: '2 · Plan',
      badge: 'Architecture + UI',
      short: 'Architecture & UI plan',
      purpose: 'Designs the technical solution, runs AST blast-radius checks and enforces ## UI & Interaction Design when UI changes exist.',
      outputs: ['specs/001-<slug>/plan.md', 'omni-spec design grill 001'],
      example: '/omni-plan'
    },
    tasks: {
      id: 'tasks',
      command: '/omni-tasks',
      stage: '2 · Plan',
      badge: 'Traceability',
      short: 'Traceable task breakdown',
      purpose: 'Breaks plan.md down into atomic tasks mapped to AC-XX criteria and deterministic checks inside tasks.json and tasks.md.',
      outputs: ['specs/001-<slug>/tasks.json', 'specs/001-<slug>/tasks.md'],
      example: '/omni-tasks'
    },
    implement: {
      id: 'implement',
      command: '/omni-implement',
      stage: '3 · Build & Verify',
      badge: 'Scoped execution',
      short: 'Scoped code execution',
      purpose: 'Executes task by task while respecting scope boundaries, general profile contracts and real checks after every change.',
      outputs: ['Validated code', 'Passing build/test/design checks'],
      example: '/omni-implement T-03'
    },
    audit: {
      id: 'audit',
      command: '/omni-audit',
      stage: '3 · Build & Verify',
      badge: 'Coherence & Slop Guard',
      short: 'Coherence & UI audit',
      purpose: 'Audits consistency across spec, plan, tasks and evidence, and runs UI-Slop Guard + Guardian gates instead of intuition.',
      outputs: ['omni-spec audit 001 --json', 'omni-spec design check --json'],
      example: '/omni-audit'
    },
    converge: {
      id: 'converge',
      command: '/omni-converge',
      stage: '3 · Build & Verify',
      badge: 'Closure & HMAC v4 sign-off',
      short: 'Verify & HMAC sign-off',
      purpose: 'Verifies every criterion in acceptance.json against observed evidence, writes verification.md and signs HMAC-SHA256 v4.',
      outputs: ['specs/001-<slug>/verification.md', 'Attestation ~/.omni-spec/.../attestation.key'],
      example: '/omni-converge'
    }
  }
};

export const faqsByLang: Record<Language, FaqItem[]> = {
  es: [
    {
      q: '¿Ensucia mi repositorio o me obliga a subir specs/ a Git?',
      a: 'Tú decides qué entra en Git. El estado pesado (memory.db, grafo AST, llaves HMAC y Auth Broker) vive siempre fuera del repo en ~/.omni-spec/. En modo workspace cada agente crea solo su adaptador (p. ej. .claude/ o .cursor/) junto a CONSTITUTION.md y specs/, que puedes versionar con tu equipo o dejar solo en local (.gitignore / .git/info/exclude); y en Antigravity además existe --agent plugin (~180 KB) para mantener también skills y hooks fuera del proyecto.'
    },
    {
      q: '¿Tengo que pasar por las 9 skills para un cambio pequeño?',
      a: 'No. FIT v2 mide el alcance y riesgo real de cada tarea: un ajuste localizado entra por la ruta light con un contrato breve y verificación directa, mientras que un rediseño o cambio arquitectónico escala a full o decision.'
    },
    {
      q: '¿Sirve en proyectos ya existentes o solo desde cero?',
      a: 'Está pensado especialmente para repositorios existentes. /omni-init inspecciona tu stack, scripts de prueba y convenciones actuales sin tocar tu código, y construye el grafo AST para calcular impacto antes de editar.'
    },
    {
      q: '¿Envía mi código a la nube o añade dependencias a mi aplicación?',
      a: 'No. Todo se ejecuta 100 % en local sin telemetría ni cuentas externas, y no agrega ninguna librería de runtime a tu código fuente ni a tu bundle de producción; solo requiere Node.js >= 20 o Bun >= 1.2 para ejecutar el CLI.'
    },
    {
      q: '¿Qué pasa si mi equipo mezcla agentes distintos en el mismo proyecto?',
      a: 'Las especificaciones en specs/, los contratos y CONSTITUTION.md son archivos agnósticos del agente. Cada persona usa su herramienta habitual (Antigravity, Claude Code, Cursor, OpenCode, etc.) con el mismo contexto y las mismas compuertas.'
    }
  ],
  en: [
    {
      q: 'Does it clutter my repository or force me to commit specs/ to Git?',
      a: 'You control what gets tracked in Git. Heavy runtime state (memory.db, AST graph, HMAC keys and Auth Broker) always lives outside the repo under ~/.omni-spec/. In workspace mode each host writes only its own adapter (e.g. .claude/ or .cursor/) alongside CONSTITUTION.md and specs/, which you can commit for your team or keep strictly local (.gitignore / .git/info/exclude); in Antigravity, --agent plugin (~180 KB) keeps skills and hooks outside the repo too.'
    },
    {
      q: 'Do I have to run all 9 skills for a small fix?',
      a: 'No. FIT v2 scores real scope and risk: a localized tweak takes the light route with a concise contract and direct verification, while broad UI or architectural changes scale up to full or decision.'
    },
    {
      q: 'Does it work on existing repositories or only greenfield projects?',
      a: 'It is built for existing codebases. /omni-init maps your actual stack, test scripts and conventions without modifying source files, then builds an AST dependency graph to measure blast radius before edits.'
    },
    {
      q: 'Does it upload my code or add runtime dependencies to my app?',
      a: 'No. Everything runs 100% locally with zero telemetry or cloud accounts, and it adds zero runtime packages to your app bundle — only Node.js >= 20 or Bun >= 1.2 to invoke the CLI.'
    },
    {
      q: 'What if my team mixes different coding agents in the same repo?',
      a: 'Specs under specs/, project contracts and CONSTITUTION.md are completely host-agnostic. Each teammate uses their preferred agent (Antigravity, Claude Code, Cursor, OpenCode, etc.) against the exact same context and verification gates.'
    }
  ]
};
