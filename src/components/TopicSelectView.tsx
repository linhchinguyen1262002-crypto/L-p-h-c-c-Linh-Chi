import React from 'react';
import {
  ArrowLeft,
  Calculator,
  Clock,
  Divide,
  FileText,
  Hash,
  Lightbulb,
  Play,
  Shapes,
  Sparkles,
} from 'lucide-react';
import { DIFFICULTIES, TOPICS } from '../data/topics';
import { Difficulty, StudentProgress, TopicId } from '../types/game';

interface TopicSelectViewProps {
  selectedDifficulty: Difficulty;
  onSelectDifficulty: (d: Difficulty) => void;
  progress: StudentProgress;
  onStartTopic: (topic: TopicId | 'all') => void;
  onBack: () => void;
}

const TOPIC_ICONS: Record<TopicId, React.ReactNode> = {
  'so-va-phep-tinh': <Hash className="w-7 h-7" aria-hidden="true" />,
  'cong-tru': <Calculator className="w-7 h-7" aria-hidden="true" />,
  'nhan-chia': <Divide className="w-7 h-7" aria-hidden="true" />,
  'toan-co-loi-van': <FileText className="w-7 h-7" aria-hidden="true" />,
  'do-luong': <Clock className="w-7 h-7" aria-hidden="true" />,
  'hinh-hoc': <Shapes className="w-7 h-7" aria-hidden="true" />,
  'tu-duy-van-dung': <Lightbulb className="w-7 h-7" aria-hidden="true" />,
};

export const TopicSelectView: React.FC<TopicSelectViewProps> = ({
  selectedDifficulty,
  onSelectDifficulty,
  progress,
  onStartTopic,
  onBack,
}) => {
  return (
    <div className="space-y-8">
      {/* Header & Back */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-base font-bold text-sky-700 hover:text-sky-900 mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            <span>Quay lại màn hình chính</span>
          </button>
          <h1 className="font-display text-3xl sm:text-4xl font-black text-slate-900">
            📚 Chọn Chủ Đề Ôn Tập
          </h1>
          <p className="text-slate-600 text-base sm:text-lg mt-1">
            Chọn mức độ và chủ đề em muốn luyện tập hôm nay (10 câu hỏi mỗi lượt).
          </p>
        </div>
      </div>

      {/* Difficulty Selector Bar */}
      <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6">
        <p className="font-display font-extrabold text-lg text-slate-800 mb-3">
          Bước 1: Chọn mức độ câu hỏi
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {DIFFICULTIES.map((diff) => {
            const isActive = selectedDifficulty === diff.id;
            return (
              <button
                key={diff.id}
                type="button"
                onClick={() => onSelectDifficulty(diff.id)}
                className={`game-btn-tactile p-4 rounded-2xl border-2 border-b-4 text-left cursor-pointer transition-colors ${
                  isActive
                    ? diff.activeClass
                    : 'bg-slate-50 text-slate-800 border-slate-300 hover:bg-slate-100'
                }`}
              >
                <div className="font-display font-black text-xl flex items-center gap-2">
                  <span aria-hidden="true">{diff.emoji}</span>
                  <span>Mức độ {diff.label}</span>
                </div>
                <p
                  className={`text-sm mt-1 font-medium ${
                    isActive
                      ? diff.id === 'vua'
                        ? 'text-slate-900'
                        : 'text-white/90'
                      : 'text-slate-600'
                  }`}
                >
                  {diff.hint}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Topic Grid */}
      <div className="space-y-4">
        <p className="font-display font-extrabold text-lg text-slate-800">
          Bước 2: Chọn chủ đề Toán lớp 2 để bắt đầu
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Mixed All Topics Card */}
          <button
            type="button"
            onClick={() => onStartTopic('all')}
            className="game-btn-tactile text-left bg-sky-600 hover:bg-sky-500 text-white rounded-3xl border-2 border-sky-700 border-b-[6px] p-6 flex flex-col justify-between gap-4 cursor-pointer shadow-sm"
          >
            <div className="space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
                <Sparkles className="w-7 h-7 text-amber-300" aria-hidden="true" />
              </div>
              <h2 className="font-display text-2xl font-black">
                Tổng hợp tất cả chủ đề
              </h2>
              <p className="text-sky-50 text-base leading-relaxed">
                10 câu hỏi ngẫu nhiên kết hợp đủ mọi kiến thức Toán lớp 2!
              </p>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-white/20 font-display font-extrabold text-lg">
              <span>Chơi ngay</span>
              <Play className="w-5 h-5 fill-current" aria-hidden="true" />
            </div>
          </button>

          {/* 7 Individual Grade 2 Topics */}
          {TOPICS.map((topic) => {
            const stat = progress.topicStats[topic.id] || { answered: 0, correct: 0 };
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => onStartTopic(topic.id)}
                className="game-btn-tactile text-left bg-white hover:bg-slate-50 rounded-3xl border-2 border-slate-200 border-b-[5px] p-6 flex flex-col justify-between gap-4 cursor-pointer shadow-sm"
              >
                <div className="space-y-3">
                  <div
                    className={`w-14 h-14 rounded-2xl ${topic.colorBg} ${topic.colorText} border ${topic.colorBorder} flex items-center justify-center`}
                  >
                    {TOPIC_ICONS[topic.id]}
                  </div>
                  <h2 className="font-display text-2xl font-black text-slate-900">
                    {topic.name}
                  </h2>
                  <p className="text-slate-600 text-base leading-relaxed">
                    {topic.description}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-sm font-bold">
                  <span className="text-slate-500 tabular-nums">
                    Đã làm đúng: {stat.correct}/{stat.answered} câu
                  </span>
                  <span className="text-sky-700 inline-flex items-center gap-1 font-display text-base">
                    Luyện tập <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
