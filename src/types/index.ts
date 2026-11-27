/** Architectural layer keys rendered in the interactive hero specimen. */
export type AnatomyLayer = 'plinth' | 'feature' | 'bugfix' | 'techdebt' | 'rfc' | 'verify';

/** Supported host agent adapter description and setup files. */
export interface AgentData {
  name: string;
  flag: string;
  command: string;
  skillsPath: string;
  rulesPath: string;
  mcpPath: string;
  summary: string;
  invocation: string;
  tip: string;
}

/** Interactive skill entry rendered in the 3-stage cycle selector. */
export interface SkillItem {
  id: string;
  command: string;
  stage: '1 · Entender' | '2 · Planificar' | '3 · Construir y verificar' | '1 · Understand' | '2 · Plan' | '3 · Build & Verify';
  badge: string;
  short: string;
  purpose: string;
  outputs: string[];
  example: string;
}

/** Frequently asked question item for the landing accordion. */
export interface FaqItem {
  q: string;
  a: string;
}
