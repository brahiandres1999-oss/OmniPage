export interface FitRouteRow {
  route: string;
  score: string;
  es: { artifact: string; when: string };
  en: { artifact: string; when: string };
}

export const fitRoutes: FitRouteRow[] = [
  {
    route: 'light',
    score: '0.00 – 0.24',
    es: {
      artifact: 'spec.md breve + acceptance.json v2',
      when: 'Ajustes acotados de un módulo o corrección localizada sin riesgos sistémicos.'
    },
    en: {
      artifact: 'Concise spec.md + acceptance.json v2',
      when: 'Scoped single-module tweaks or localized fixes with low blast radius.'
    }
  },
  {
    route: 'standard',
    score: '0.25 – 0.49',
    es: {
      artifact: 'spec.md + plan.md + tasks.json + verification.md',
      when: 'Funcionalidades cotidianas que tocan múltiples componentes o capas del repo.'
    },
    en: {
      artifact: 'spec.md + plan.md + tasks.json + verification.md',
      when: 'Everyday features spanning multiple modules or UI/API layers.'
    }
  },
  {
    route: 'full',
    score: '0.50 – 0.74',
    es: {
      artifact: 'Ciclo completo + Omni-Design grill + blast-radius AST',
      when: 'Cambios transversales, rediseños de interfaz o refactors con alto impacto.'
    },
    en: {
      artifact: 'Full lifecycle + Omni-Design grill + AST blast-radius',
      when: 'Cross-cutting features, UI overhauls or high-fanout refactors.'
    }
  },
  {
    route: 'decision',
    score: '≥ 0.75 / RFC',
    es: {
      artifact: 'RFC formal + análisis de alternativas + Human Gate',
      when: 'Migraciones de datos, cambios de API pública o decisiones arquitectónicas.'
    },
    en: {
      artifact: 'Formal RFC + trade-off analysis + Human Gate',
      when: 'Data migrations, breaking API changes or core architectural shifts.'
    }
  }
];

export const omniDesignArchetypes = [
  { id: 'minimal-editorial', label: 'minimal-editorial', focusEs: 'Lectura larga, foco tipográfico, contraste editorial', focusEn: 'Long-form reading, typographic hierarchy, editorial restraint' },
  { id: 'technical-workbench', label: 'technical-workbench', focusEs: 'Herramientas densas, consola, tablas y atajos', focusEn: 'Dense developer tools, tables, console panels and shortcuts' },
  { id: 'warm-craft', label: 'warm-craft', focusEs: 'Superficies orgánicas cálidas (Alabastro / Humo) y jerarquía limpia', focusEn: 'Warm paper/smoke surfaces and deliberate handcrafted hierarchy' },
  { id: 'swiss-editorial', label: 'swiss-editorial', focusEs: 'Retícula modular estricta, ritmo y tipografía técnica', focusEn: 'Strict modular grid rhythm and technical typography' },
  { id: 'bento-product', label: 'bento-product', focusEs: 'Presentación de producto con bloques claros sin anidamiento', focusEn: 'Product showcase grids without nested card clutter' },
  { id: 'calm-dashboard', label: 'calm-dashboard', focusEs: 'Métricas legibles, estados calmos y cero ruido cromático', focusEn: 'Readable telemetry, calm status hierarchy and low visual noise' }
];

export const mcpToolsList = [
  { name: 'omni_search_context', descEs: 'Consulta híbrida sobre memoria FTS5, decisiones y observaciones del proyecto.', descEn: 'Hybrid search over FTS5 project memory, decisions and observations.' },
  { name: 'omni_list_memory', descEs: 'Lista entradas persistidas por categoría, confianza y origen sin leer archivos manuales.', descEn: 'Lists stored memory entries by category, confidence and source.' },
  { name: 'omni_get_active_spec', descEs: 'Devuelve especificación, tareas, bloqueos y criterios activos en JSON estructurado.', descEn: 'Returns the active spec, tasks, blockers and criteria in structured JSON.' },
  { name: 'omni_check_blast_radius', descEs: 'Calcula acoplamiento y consumidores afectados desde el grafo AST SQLite (~55 ms).', descEn: 'Computes affected downstream consumers from the SQLite AST graph (~55 ms).' },
  { name: 'omni_record_observation', descEs: 'Persiste hallazgos técnicos reproducibles con evidencia en memory.db.', descEn: 'Persists reproducible technical findings with evidence into memory.db.' },
  { name: 'omni_record_decision', descEs: 'Registra decisiones arquitectónicas aprobadas con contexto y fecha.', descEn: 'Records approved architectural decisions with context and timestamps.' },
  { name: 'omni_active_work', descEs: 'Sincroniza el estado del trabajo activo, ruta FIT v2 y siguiente acción recomendada.', descEn: 'Reports active work state, FIT v2 route and recommended next step.' }
];
