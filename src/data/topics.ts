import { Difficulty, TopicInfo } from '../types/game';

export const TOPICS: TopicInfo[] = [
  {
    id: 'so-va-phep-tinh',
    name: 'Số và phép tính',
    shortName: 'Số & Phép tính',
    description: 'Đọc, viết, so sánh số có 2–3 chữ số, số liền trước và liền sau.',
    colorBg: 'bg-sky-50',
    colorText: 'text-sky-700',
    colorBorder: 'border-sky-200',
  },
  {
    id: 'cong-tru',
    name: 'Cộng, trừ',
    shortName: 'Cộng, trừ',
    description: 'Cộng, trừ có nhớ trong phạm vi 100 và không nhớ đến 1000.',
    colorBg: 'bg-emerald-50',
    colorText: 'text-emerald-700',
    colorBorder: 'border-emerald-200',
  },
  {
    id: 'nhan-chia',
    name: 'Nhân, chia',
    shortName: 'Nhân, chia',
    description: 'Bảng nhân 2, 5 và bảng chia 2, 5 gắn với tình huống thực tế.',
    colorBg: 'bg-amber-50',
    colorText: 'text-amber-700',
    colorBorder: 'border-amber-200',
  },
  {
    id: 'toan-co-loi-van',
    name: 'Giải toán có lời văn',
    shortName: 'Toán lời văn',
    description: 'Bài toán nhiều hơn, ít hơn, tổng cộng và chia đều quen thuộc.',
    colorBg: 'bg-rose-50',
    colorText: 'text-rose-700',
    colorBorder: 'border-rose-200',
  },
  {
    id: 'do-luong',
    name: 'Đo lường',
    shortName: 'Đo lường',
    description: 'Độ dài (cm, dm, m, km), khối lượng (kg), lít và xem đồng hồ, lịch.',
    colorBg: 'bg-indigo-50',
    colorText: 'text-indigo-700',
    colorBorder: 'border-indigo-200',
  },
  {
    id: 'hinh-hoc',
    name: 'Hình học',
    shortName: 'Hình học',
    description: 'Đoạn thẳng, đường gấp khúc, hình tam giác, hình tứ giác và khối.',
    colorBg: 'bg-teal-50',
    colorText: 'text-teal-700',
    colorBorder: 'border-teal-200',
  },
  {
    id: 'tu-duy-van-dung',
    name: 'Tư duy và vận dụng',
    shortName: 'Tư duy',
    description: 'Tìm quy luật dãy số, điền số thích hợp và câu đố suy luận hay.',
    colorBg: 'bg-orange-50',
    colorText: 'text-orange-700',
    colorBorder: 'border-orange-200',
  },
];

export const DIFFICULTIES: {
  id: Difficulty;
  label: string;
  emoji: string;
  hint: string;
  activeClass: string;
  dotClass: string;
}[] = [
  {
    id: 'de',
    label: 'Dễ',
    emoji: '🟢',
    hint: 'Phép tính cơ bản, số nhỏ dễ nhớ',
    activeClass: 'bg-emerald-600 text-white border-emerald-800',
    dotClass: 'bg-emerald-500',
  },
  {
    id: 'vua',
    label: 'Vừa',
    emoji: '🟡',
    hint: 'Phép tính có nhớ, đổi đơn vị, lời văn',
    activeClass: 'bg-amber-500 text-slate-950 border-amber-700',
    dotClass: 'bg-amber-400',
  },
  {
    id: 'kho',
    label: 'Khó',
    emoji: '🔴',
    hint: 'Phạm vi 1000, tư duy và nhiều bước',
    activeClass: 'bg-rose-600 text-white border-rose-800',
    dotClass: 'bg-rose-500',
  },
];

export function getTopicById(id: string): TopicInfo {
  return TOPICS.find((t) => t.id === id) ?? TOPICS[0];
}

export function getDifficultyLabel(d: Difficulty): string {
  if (d === 'de') return '🟢 Dễ';
  if (d === 'vua') return '🟡 Vừa';
  return '🔴 Khó';
}
