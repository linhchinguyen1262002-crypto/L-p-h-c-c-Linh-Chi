import React, { useEffect, useState } from 'react';
import {
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Home,
  RotateCcw,
  Star,
  Trophy,
} from 'lucide-react';
import { AnswerRecord, StudentProgress } from '../types/game';
import { soundEngine } from '../utils/sound';
import { BADGES, getCurrentRank } from '../utils/storage';

interface CelebrationViewProps {
  records: AnswerRecord[];
  roundScore: number;
  roundStars: number;
  bonusStars: number;
  newlyUnlockedBadges: string[];
  progress: StudentProgress;
  onPlayAgain: () => void;
  onGoHome: () => void;
  onViewAchievements: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export const CelebrationView: React.FC<CelebrationViewProps> = ({
  records,
  roundScore,
  roundStars,
  bonusStars,
  newlyUnlockedBadges,
  progress,
  onPlayAgain,
  onGoHome,
  onViewAchievements,
}) => {
  const [trophyFailed, setTrophyFailed] = useState(false);
  const [showReview, setShowReview] = useState(false);

  const correctCount = records.filter((r) => r.isCorrect).length;
  const totalEarnedStars = roundStars + bonusStars;
  const currentRank = getCurrentRank(progress.totalStars);

  useEffect(() => {
    soundEngine.playVictory();
  }, []);

  let encouragementTitle = 'Hoàn thành xuất sắc!';
  let encouragementMsg = 'Em đã rất nỗ lực hoàn thành cả 10 câu hỏi Toán lớp 2!';
  if (correctCount === 10) {
    encouragementTitle = 'Tuyệt đỉnh! Đúng 10/10 câu!';
    encouragementMsg = 'Em đúng là Siêu sao Toán học! Không câu nào làm khó được em!';
  } else if (correctCount >= 8) {
    encouragementTitle = 'Giỏi quá đi thôi!';
    encouragementMsg = 'Em nắm rất chắc kiến thức Toán lớp 2 rồi đấy!';
  } else if (correctCount >= 5) {
    encouragementTitle = 'Làm tốt lắm bạn nhỏ ơi!';
    encouragementMsg = 'Mỗi ngày luyện một chút, em sẽ ngày càng tính nhanh và chính xác hơn!';
  } else {
    encouragementTitle = 'Hoan hô tinh thần ham học của em!';
    encouragementMsg = 'Không sao cả, mình xem lại lời giải để lần sau đạt thật nhiều sao nhé!';
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Main Celebration Card */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm text-center space-y-6">
        <div className="flex justify-center">
          {!trophyFailed ? (
            <img
              src="/src/assets/images/badge_math_trophy_1796440190323.jpg"
              alt="Cúp vàng chiến thắng Toán học"
              referrerPolicy="no-referrer"
              onError={() => setTrophyFailed(true)}
              className="w-32 h-32 sm:w-36 sm:h-36 rounded-3xl object-cover border-2 border-amber-200 shadow-sm"
            />
          ) : (
            <div className="w-32 h-32 rounded-3xl bg-amber-100 flex items-center justify-center">
              <Trophy className="w-16 h-16 text-amber-500" aria-hidden="true" />
            </div>
          )}
        </div>

        <div className="space-y-2">
          <h1 className="font-display text-3xl sm:text-4xl font-black text-slate-900 text-balance">
            🎉 {encouragementTitle}
          </h1>
          <p className="text-base sm:text-lg font-medium text-slate-600 max-w-xl mx-auto">
            {encouragementMsg}
          </p>
        </div>

        {/* Score & Stars Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4 sm:p-5">
            <p className="text-sm font-bold text-sky-800">Số câu trả lời đúng</p>
            <p className="font-display text-3xl font-black text-sky-700 tabular-nums mt-1">
              {correctCount}/{records.length}
            </p>
          </div>

          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 sm:p-5">
            <p className="text-sm font-bold text-emerald-800">Điểm lượt này</p>
            <p className="font-display text-3xl font-black text-emerald-700 tabular-nums mt-1">
              {roundScore} điểm
            </p>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 sm:p-5">
            <p className="text-sm font-bold text-amber-800">Sao nhận được</p>
            <p className="font-display text-3xl font-black text-amber-600 tabular-nums mt-1 inline-flex items-center gap-1.5">
              <span>+{totalEarnedStars}</span>
              <Star className="w-7 h-7 fill-amber-400 text-amber-500" aria-hidden="true" />
            </p>
            {bonusStars > 0 && (
              <p className="text-xs font-bold text-amber-700 mt-0.5">
                (Gồm +{bonusStars} sao thưởng hoàn thành!)
              </p>
            )}
          </div>
        </div>

        {/* Current Title & Newly Unlocked Badges */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
          <div>
            <p className="text-sm font-bold text-slate-500">Danh hiệu hiện tại của em</p>
            <p className="font-display text-2xl font-black text-slate-900 mt-0.5">
              {currentRank.name}
            </p>
          </div>
          <button
            type="button"
            onClick={onViewAchievements}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 font-display font-extrabold text-sky-700 text-sm inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <Award className="w-4 h-4" aria-hidden="true" />
            <span>Xem bảng thành tích</span>
          </button>
        </div>

        {newlyUnlockedBadges.length > 0 && (
          <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-5 text-left space-y-2">
            <p className="font-display font-black text-lg text-amber-900">
              🏅 Chúc mừng! Em vừa mở khóa huy hiệu mới:
            </p>
            <div className="flex flex-wrap gap-3">
              {newlyUnlockedBadges.map((id) => {
                const b = BADGES.find((item) => item.id === id);
                if (!b) return null;
                return (
                  <div
                    key={id}
                    className="bg-white border border-amber-300 rounded-xl px-4 py-2.5 font-display font-extrabold text-slate-900"
                  >
                    🏅 {b.title}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <button
            type="button"
            onClick={onPlayAgain}
            className="game-btn-tactile w-full sm:w-auto min-h-[60px] px-8 py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white border-2 border-sky-700 border-b-[5px] font-display font-black text-xl inline-flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <RotateCcw className="w-6 h-6" aria-hidden="true" />
            <span>Chơi lại lượt mới</span>
          </button>

          <button
            type="button"
            onClick={onGoHome}
            className="game-btn-tactile w-full sm:w-auto min-h-[60px] px-8 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 border-2 border-slate-300 border-b-[5px] font-display font-extrabold text-xl inline-flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <Home className="w-6 h-6" aria-hidden="true" />
            <span>Về màn hình chính</span>
          </button>
        </div>
      </div>

      {/* Expandable 10-question Review Section */}
      <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm">
        <button
          type="button"
          onClick={() => setShowReview((prev) => !prev)}
          className="w-full flex items-center justify-between gap-4 font-display font-extrabold text-xl text-slate-900 cursor-pointer"
        >
          <span>📝 Xem lại 10 câu hỏi vừa làm</span>
          {showReview ? (
            <ChevronUp className="w-6 h-6 text-slate-500" aria-hidden="true" />
          ) : (
            <ChevronDown className="w-6 h-6 text-slate-500" aria-hidden="true" />
          )}
        </button>

        {showReview && (
          <div className="mt-5 space-y-4">
            {records.map((rec, idx) => (
              <div
                key={rec.question.id}
                className={`rounded-2xl border p-4 sm:p-5 space-y-2 ${
                  rec.isCorrect
                    ? 'bg-emerald-50/60 border-emerald-200'
                    : 'bg-amber-50/60 border-amber-200'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="font-display font-extrabold text-lg text-slate-900">
                    Câu {idx + 1}: {rec.question.prompt}
                  </p>
                  <span
                    className={`font-display font-bold text-sm shrink-0 inline-flex items-center gap-1 ${
                      rec.isCorrect ? 'text-emerald-700' : 'text-amber-800'
                    }`}
                  >
                    {rec.isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" /> Đúng
                      </>
                    ) : (
                      'Cần xem lại'
                    )}
                  </span>
                </div>

                <div className="text-sm sm:text-base font-medium text-slate-700 space-y-1">
                  <p>
                    Em chọn:{' '}
                    <strong>
                      {OPTION_LETTERS[rec.selectedIndex]}. {rec.question.options[rec.selectedIndex]}
                    </strong>
                    {!rec.isCorrect && (
                      <>
                        {' · '}Đáp án đúng:{' '}
                        <strong className="text-emerald-700">
                          {OPTION_LETTERS[rec.question.correctIndex]}.{' '}
                          {rec.question.options[rec.question.correctIndex]}
                        </strong>
                      </>
                    )}
                  </p>
                  <p className="text-slate-600">{rec.question.explanation}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
