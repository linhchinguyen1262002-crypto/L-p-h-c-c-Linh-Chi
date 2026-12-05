import React, { useState } from 'react';
import { ArrowLeft, Award, Lock, Star, Trophy } from 'lucide-react';
import { TOPICS } from '../data/topics';
import { StudentProgress } from '../types/game';
import { BADGES, RANK_TITLES, getCurrentRank, getNextRank } from '../utils/storage';

interface AchievementsViewProps {
  progress: StudentProgress;
  onBack: () => void;
}

export const AchievementsView: React.FC<AchievementsViewProps> = ({
  progress,
  onBack,
}) => {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const currentRank = getCurrentRank(progress.totalStars);
  const nextRank = getNextRank(progress.totalStars);

  return (
    <div className="space-y-8">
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
          🏆 Bảng Thành Tích & Huy Hiệu
        </h1>
        <p className="text-slate-600 text-base sm:text-lg mt-1">
          Thu thập thật nhiều sao vàng ⭐ để mở khóa các danh hiệu và huy hiệu Toán học!
        </p>
      </div>

      {/* Rank Progression Card */}
      <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-slate-500">Danh hiệu hiện tại của em</p>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-900 mt-1">
              {currentRank.name}
            </h2>
            <p className="text-slate-600 mt-1">{currentRank.description}</p>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-2xl px-6 py-4 text-center shrink-0">
            <p className="text-sm font-bold text-amber-800">Tổng sao hiện có</p>
            <p className="font-display text-3xl font-black text-amber-600 tabular-nums mt-0.5 inline-flex items-center gap-1.5">
              <span>{progress.totalStars}</span>
              <Star className="w-7 h-7 fill-amber-400 text-amber-500" aria-hidden="true" />
            </p>
          </div>
        </div>

        {/* 4 Rank Milestones */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {RANK_TITLES.map((rank) => {
            const reached = progress.totalStars >= rank.minStars;
            return (
              <div
                key={rank.id}
                className={`rounded-2xl border p-4 space-y-1.5 ${
                  reached
                    ? 'bg-sky-50 border-sky-300'
                    : 'bg-slate-50 border-slate-200 opacity-75'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-500">
                  <span className="tabular-nums">Cần {rank.minStars} ⭐</span>
                  <span>{reached ? 'Đã đạt ✓' : 'Chưa đạt'}</span>
                </div>
                <p className="font-display font-black text-lg text-slate-900">
                  {rank.name}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">{rank.description}</p>
              </div>
            );
          })}
        </div>

        {nextRank && (
          <p className="text-sm font-bold text-sky-700">
            💡 Chỉ cần thêm{' '}
            <span className="tabular-nums">{nextRank.minStars - progress.totalStars}</span> sao nữa
            là em sẽ đạt danh hiệu <strong>{nextRank.name}</strong>!
          </p>
        )}
      </section>

      {/* Badges Collection */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-black text-slate-900 flex items-center gap-2">
          <Award className="w-7 h-7 text-amber-500" aria-hidden="true" />
          <span>Bộ sưu tập huy hiệu ({progress.unlockedBadges.length}/{BADGES.length})</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BADGES.map((badge) => {
            const unlocked = progress.unlockedBadges.includes(badge.id);
            const hasImage = badge.image && !imgErrors[badge.id];

            return (
              <div
                key={badge.id}
                className={`rounded-3xl border p-5 flex flex-col justify-between gap-4 ${
                  unlocked
                    ? 'bg-white border-amber-300 shadow-sm'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    {hasImage ? (
                      <img
                        src={badge.image}
                        alt={badge.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setImgErrors((prev) => ({ ...prev, [badge.id]: true }))
                        }
                        className={`w-16 h-16 rounded-2xl object-cover border border-slate-200 ${
                          unlocked ? '' : 'grayscale opacity-50'
                        }`}
                      />
                    ) : (
                      <div
                        className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
                          unlocked
                            ? 'bg-amber-100 text-amber-600'
                            : 'bg-slate-200 text-slate-400'
                        }`}
                      >
                        {unlocked ? (
                          <Trophy className="w-8 h-8" aria-hidden="true" />
                        ) : (
                          <Lock className="w-7 h-7" aria-hidden="true" />
                        )}
                      </div>
                    )}
                    <span
                      className={`text-xs font-extrabold ${
                        unlocked ? 'text-emerald-700' : 'text-slate-500'
                      }`}
                    >
                      {unlocked ? 'Đã mở khóa' : 'Chưa mở'}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display font-black text-lg text-slate-900">
                      {badge.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">{badge.description}</p>
                  </div>
                </div>

                <p className="text-xs font-bold text-slate-500 pt-2 border-t border-slate-100">
                  Điều kiện: {badge.requirementText}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Topic Progress Table */}
      <section className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
        <h2 className="font-display text-2xl font-black text-slate-900">
          📊 Kết quả theo từng chủ đề Toán lớp 2
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TOPICS.map((topic) => {
            const stat = progress.topicStats[topic.id] || { answered: 0, correct: 0 };
            const pct = stat.answered > 0 ? Math.round((stat.correct / stat.answered) * 100) : 0;

            return (
              <div
                key={topic.id}
                className="rounded-2xl border border-slate-200 p-4 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-extrabold text-lg text-slate-900">
                    {topic.name}
                  </span>
                  <span className="text-sm font-bold text-slate-600 tabular-nums">
                    {stat.correct}/{stat.answered} đúng ({pct}%)
                  </span>
                </div>
                <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
