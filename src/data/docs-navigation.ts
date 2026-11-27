export interface DocsNavGroup {
  id: string;
  labelKey: string;
  items: Array<{ href: string; key: string }>;
}

export const docsNavigation: DocsNavGroup[] = [
  {
    id: 'getting-started',
    labelKey: 'docs.group.start',
    items: [
      { href: '#instalacion', key: 'docs.nav.install' },
      { href: '#quickstart', key: 'docs.nav.quickstart' }
    ]
  },
  {
    id: 'architecture',
    labelKey: 'docs.group.arch',
    items: [
      { href: '#estructura', key: 'docs.nav.structure' },
      { href: '#arquetipos', key: 'docs.nav.archetypes' },
      { href: '#constitucion', key: 'docs.nav.constitution' }
    ]
  },
  {
    id: 'workflow-evidence',
    labelKey: 'docs.group.flow',
    items: [
      { href: '#flujo', key: 'docs.nav.workflow' },
      { href: '#quality-gates', key: 'docs.nav.gates' }
    ]
  },
  {
    id: 'engines-010',
    labelKey: 'docs.group.engines',
    items: [{ href: '#motores-010', key: 'docs.nav.engines' }]
  },
  {
    id: 'profile-agents',
    labelKey: 'docs.group.agents',
    items: [
      { href: '#perfil-contratos', key: 'docs.nav.profile' },
      { href: '#adaptadores-agentes', key: 'docs.nav.adapters' }
    ]
  },
  {
    id: 'maintenance',
    labelKey: 'docs.group.ops',
    items: [
      { href: '#mantenimiento', key: 'docs.nav.maintenance' },
      { href: '#recuperacion', key: 'docs.nav.recovery' }
    ]
  }
];
