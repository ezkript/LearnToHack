export interface Topic {
  id: number;
  title: string;
  type: TopicType;
  completed: boolean;
  notes: string;
}

export interface Week {
  id: number;
  week: string;
  title: string;
  topics: Topic[];
  resource: string;
  completed: boolean;
}

export interface Month {
  id: number;
  month: string;
  title: string;
  objective: string;
  color: string;
  weeks: Week[];
}

export type TopicType = 
  | 'teoria'
  | 'practica'
  | 'comandos'
  | 'conceptos'
  | 'herramientas'
  | 'programacion'
  | 'osint'
  | 'explotacion'
  | 'web-pentesting'
  | 'post-exploitacion'
  | 'siem'
  | 'hardening'
  | 'incident-response'
  | 'forense'
  | 'lab'
  | 'ctf'
  | 'especializacion'
  | 'portafolio'
  | 'certificacion';

export interface ProgressStats {
  totalTopics: number;
  completedTopics: number;
  totalWeeks: number;
  completedWeeks: number;
  topicProgress: number;
  weekProgress: number;
  overallProgress: number;
}

export interface MonthStats {
  totalTopics: number;
  completedTopics: number;
  completedWeeks: number;
}
