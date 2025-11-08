
export interface SyllabusSubtopic {
  title: string;
}

export interface SyllabusTopic {
  title: string;
  subtopics: string[];
}

export interface SyllabusUnit {
  unit: string;
  topics: SyllabusTopic[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: string;
}
