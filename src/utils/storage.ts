import {
  BadgeDefinition,
  Question,
  RankTitle,
  StudentProgress,
  TopicId,
} from '../types/game';

const PROGRESS_KEY = 'toan_lop_2_progress_v1';
const CUSTOM_QUESTIONS_KEY = 'toan_lop_2_custom_questions_v1';

export const DEFAULT_TOPIC_STATS: Record<TopicId, { answered: number; correct: number }> = {
  'so-va-phep-tinh': { answered: 0, correct: 0 },
  'cong-tru': { answered: 0, correct: 0 },
  'nhan-chia': { answered: 0, correct: 0 },
  'toan-co-loi-van': { answered: 0, correct: 0 },
  'do-luong': { answered: 0, correct: 0 },
  'hinh-hoc': { answered: 0, correct: 0 },
  'tu-duy-van-dung': { answered: 0, correct: 0 },
};

export const INITIAL_PROGRESS: StudentProgress = {
  totalScore: 0,
  totalStars: 0,
  roundsPlayed: 0,
  bestScore: 0,
  perfectRounds: 0,
  unlockedBadges: [],
  topicStats: { ...DEFAULT_TOPIC_STATS },
  soundEnabled: true,
};

export const RANK_TITLES: RankTitle[] = [
  {
    id: 'nha-toan-hoc-nhi',
    name: '🌟 Nhà toán học nhí',
    minStars: 0,
    description: 'Khởi đầu hành trình khám phá Toán lớp 2 đầy thú vị!',
  },
  {
    id: 'tham-tu-toan-hoc',
    name: '🎯 Thám tử Toán học',
    minStars: 15,
    description: 'Tinh mắt phát hiện quy luật và giải bài toán thật nhanh!',
  },
  {
    id: 'cao-thu-tinh-toan',
    name: '🥇 Cao thủ tính toán',
    minStars: 40,
    description: 'Cộng trừ nhân chia thành thạo, tự tin vượt mọi thử thách!',
  },
  {
    id: 'sieu-sao-toan-hoc',
    name: '🏆 Siêu sao Toán học',
    minStars: 80,
    description: 'Đỉnh cao Toán lớp 2! Em là niềm tự hào của lớp học!',
  },
];

export const BADGES: BadgeDefinition[] = [
  {
    id: 'khoi-hanh',
    title: 'Bước Chân Đầu Tiên',
    description: 'Hoàn thành lượt chơi 10 câu hỏi đầu tiên.',
    requirementText: 'Chơi xong 1 lượt',
    image: '/src/assets/images/mascot_math_owl_1796440189636.jpg',
  },
  {
    id: 'tham-tu-nhi',
    title: 'Thám Tử Toán Học',
    description: 'Đạt từ 15 sao vàng trở lên.',
    requirementText: 'Tích lũy 15 ⭐',
    image: '/src/assets/images/badge_math_detective_1796440191139.jpg',
  },
  {
    id: 'cao-thu-tinh-nhanh',
    title: 'Cao Thủ Tính Toán',
    description: 'Đạt từ 80/100 điểm trong một lượt chơi.',
    requirementText: 'Đạt ≥ 80 điểm/lượt',
  },
  {
    id: 'sieu-sao-diem-10',
    title: 'Siêu Sao Hoàn Hảo',
    description: 'Trả lời đúng cả 10/10 câu trong một lượt chơi!',
    requirementText: 'Đúng 10/10 câu',
    image: '/src/assets/images/badge_math_trophy_1796440190323.jpg',
  },
  {
    id: 'nguoi-chinh-phuc-kho',
    title: 'Dũng Sĩ Thử Thách',
    description: 'Hoàn thành một lượt chơi ở mức độ Khó.',
    requirementText: 'Hoàn thành mức Khó',
  },
  {
    id: 'cham-chi-luyen-tap',
    title: 'Ong Chăm Chỉ',
    description: 'Hoàn thành 5 lượt ôn tập Toán lớp 2.',
    requirementText: 'Chơi 5 lượt',
  },
  {
    id: 'nha-do-luong',
    title: 'Chuyên Gia Đo Lường & Hình',
    description: 'Trả lời đúng ít nhất 5 câu chủ đề Đo lường hoặc Hình học.',
    requirementText: 'Đúng ≥ 5 câu Đo lường/Hình',
  },
  {
    id: 'dinh-cao-toan-hoc',
    title: 'Vươn Tới Đỉnh Cao',
    description: 'Tích lũy được từ 80 sao vàng lấp lánh trở lên!',
    requirementText: 'Tích lũy 80 ⭐',
  },
];

export function getCurrentRank(stars: number): RankTitle {
  let current = RANK_TITLES[0];
  for (const rank of RANK_TITLES) {
    if (stars >= rank.minStars) {
      current = rank;
    }
  }
  return current;
}

export function getNextRank(stars: number): RankTitle | null {
  for (const rank of RANK_TITLES) {
    if (stars < rank.minStars) {
      return rank;
    }
  }
  return null;
}

export function loadProgress(): StudentProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return INITIAL_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudentProgress>;
    return {
      ...INITIAL_PROGRESS,
      ...parsed,
      topicStats: {
        ...DEFAULT_TOPIC_STATS,
        ...(parsed.topicStats ?? {}),
      },
      unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : [],
    };
  } catch {
    return INITIAL_PROGRESS;
  }
}

export function saveProgress(progress: StudentProgress): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetProgressStorage(): StudentProgress {
  try {
    localStorage.removeItem(PROGRESS_KEY);
  } catch {
    // Ignore
  }
  return {
    ...INITIAL_PROGRESS,
    topicStats: { ...DEFAULT_TOPIC_STATS },
  };
}

export function loadCustomQuestions(): Question[] {
  try {
    const raw = localStorage.getItem(CUSTOM_QUESTIONS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCustomQuestions(questions: Question[]): void {
  try {
    localStorage.setItem(CUSTOM_QUESTIONS_KEY, JSON.stringify(questions));
  } catch {
    // Ignore
  }
}
