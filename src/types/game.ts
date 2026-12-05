export type TopicId =
  | 'so-va-phep-tinh'
  | 'cong-tru'
  | 'nhan-chia'
  | 'toan-co-loi-van'
  | 'do-luong'
  | 'hinh-hoc'
  | 'tu-duy-van-dung';

export type Difficulty = 'de' | 'vua' | 'kho';

export type VisualDiagram =
  | { type: 'clock'; hour: number; minute: number }
  | { type: 'polyline'; segments: number[]; unit: string }
  | { type: 'triangle'; sides: [number, number, number]; unit: string }
  | { type: 'rectangle'; width: number; height: number; unit: string }
  | { type: 'number-line'; start: number; step: number; count: number; highlightIndex: number }
  | { type: 'blocks'; tens: number; ones: number };

export interface Question {
  id: string;
  topic: TopicId;
  difficulty: Difficulty;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  visual?: VisualDiagram;
  isCustom?: boolean;
}

export interface TopicInfo {
  id: TopicId;
  name: string;
  shortName: string;
  description: string;
  colorBg: string;
  colorText: string;
  colorBorder: string;
}

export interface AnswerRecord {
  question: Question;
  selectedIndex: number;
  isCorrect: boolean;
}

export interface TopicStat {
  answered: number;
  correct: number;
}

export interface StudentProgress {
  totalScore: number;
  totalStars: number;
  roundsPlayed: number;
  bestScore: number;
  perfectRounds: number;
  unlockedBadges: string[];
  topicStats: Record<TopicId, TopicStat>;
  soundEnabled: boolean;
}

export type AppScreen =
  | 'home'
  | 'topics'
  | 'quiz'
  | 'celebration'
  | 'achievements'
  | 'teacher';

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  requirementText: string;
  image?: string;
}

export interface RankTitle {
  id: string;
  name: string;
  minStars: number;
  description: string;
}
