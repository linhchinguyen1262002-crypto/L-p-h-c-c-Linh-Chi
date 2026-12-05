import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Home,
  Sparkles,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { getDifficultyLabel, getTopicById } from '../data/topics';
import { AnswerRecord, Question } from '../types/game';
import { soundEngine } from '../utils/sound';
import { MathVisual } from './MathVisual';

interface QuizViewProps {
  questions: Question[];
  soundEnabled: boolean;
  onToggleSound: () => void;
  onFinishRound: (records: AnswerRecord[], roundScore: number, roundStars: number) => void;
  onExitHome: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

const CONFETTI_PIECES = [
  { left: '8%', delay: '0ms', color: '#F59E0B' },
  { left: '20%', delay: '80ms', color: '#10B981' },
  { left: '34%', delay: '40ms', color: '#0EA5E9' },
  { left: '48%', delay: '120ms', color: '#F43F5E' },
  { left: '62%', delay: '60ms', color: '#F59E0B' },
  { left: '76%', delay: '100ms', color: '#10B981' },
  { left: '88%', delay: '30ms', color: '#0EA5E9' },
];

export const QuizView: React.FC<QuizViewProps> = ({
  questions,
  soundEnabled,
  onToggleSound,
  onFinishRound,
  onExitHome,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [records, setRecords] = useState<AnswerRecord[]>([]);
  const [roundScore, setRoundScore] = useState(0);
  const [roundStars, setRoundStars] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  const currentQuestion = questions[currentIndex];
  const hasAnswered = selectedOption !== null;
  const isCorrect = hasAnswered && selectedOption === currentQuestion.correctIndex;
  const topicInfo = getTopicById(currentQuestion.topic);

  const handleSelectOption = (idx: number) => {
    if (hasAnswered) return;

    setSelectedOption(idx);
    const correct = idx === currentQuestion.correctIndex;

    const newRecord: AnswerRecord = {
      question: currentQuestion,
      selectedIndex: idx,
      isCorrect: correct,
    };

    setRecords((prev) => [...prev, newRecord]);

    if (correct) {
      setRoundScore((s) => s + 10);
      setRoundStars((st) => st + 1);
      setShowConfetti(true);
      soundEngine.playCorrect();
      setTimeout(() => setShowConfetti(false), 1500);
    } else {
      soundEngine.playEncourage();
    }
  };

  const handleNext = () => {
    soundEngine.playTap();
    if (currentIndex + 1 >= questions.length) {
      onFinishRound(records, roundScore, roundStars);
    } else {
      setSelectedOption(null);
      setShowConfetti(false);
      setCurrentIndex((i) => i + 1);
    }
  };

  // Keyboard support: A/B/C/D or 1/2/3/4, Enter for next
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!hasAnswered) {
        const key = e.key.toLowerCase();
        if (key === 'a' || key === '1') handleSelectOption(0);
        if (key === 'b' || key === '2') handleSelectOption(1);
        if (key === 'c' || key === '3') handleSelectOption(2);
        if (key === 'd' || key === '4') handleSelectOption(3);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top Game HUD */}
      <div className="bg-white rounded-3xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Left: Question Number + Exit */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onExitHome}
              title="Quay về màn hình chính"
              className="min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Home className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Trang chủ</span>
            </button>
            <div className="font-display text-xl sm:text-2xl font-black text-sky-700 tabular-nums">
              Câu {currentIndex + 1}/{questions.length}
            </div>
          </div>

          {/* Right: Live Score, Stars, Sound Toggle */}
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="px-3.5 py-1.5 rounded-xl bg-sky-50 border border-sky-200 font-display font-extrabold text-sky-800 text-base sm:text-lg tabular-nums">
              Điểm: {roundScore}
            </div>
            <div className="px-3.5 py-1.5 rounded-xl bg-amber-50 border border-amber-200 font-display font-extrabold text-amber-700 text-base sm:text-lg inline-flex items-center gap-1.5 tabular-nums">
              <Star className="w-5 h-5 fill-amber-400 text-amber-500" aria-hidden="true" />
              <span>{roundStars}</span>
            </div>
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
              className="min-h-[44px] min-w-[44px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center cursor-pointer"
            >
              {soundEnabled ? (
                <Volume2 className="w-5 h-5 text-sky-700" aria-hidden="true" />
              ) : (
                <VolumeX className="w-5 h-5 text-slate-500" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* 10-step Progress Bar */}
        <div
          className="grid grid-cols-10 gap-1.5 sm:gap-2"
          role="progressbar"
          aria-valuenow={currentIndex + 1}
          aria-valuemin={1}
          aria-valuemax={questions.length}
          aria-label={`Tiến trình làm bài: câu ${currentIndex + 1} trên ${questions.length}`}
        >
          {questions.map((q, idx) => {
            const rec = records[idx];
            let barColor = 'bg-slate-200';
            if (rec) {
              barColor = rec.isCorrect ? 'bg-emerald-500' : 'bg-amber-400';
            } else if (idx === currentIndex) {
              barColor = 'bg-sky-500';
            }
            return (
              <div
                key={q.id}
                className={`h-3 rounded-full transition-colors duration-200 ${barColor}`}
              />
            );
          })}
        </div>
      </div>

      {/* Question Card */}
      <div className="relative bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm overflow-hidden">
        {/* Celebratory Confetti Overlay */}
        {showConfetti && (
          <div className="pointer-events-none absolute inset-x-0 top-0 h-44 overflow-hidden" aria-hidden="true">
            {CONFETTI_PIECES.map((piece, i) => (
              <span
                key={i}
                className="animate-confetti absolute top-2 w-3.5 h-3.5 rounded-sm"
                style={{
                  left: piece.left,
                  animationDelay: piece.delay,
                  backgroundColor: piece.color,
                }}
              />
            ))}
          </div>
        )}

        {/* Clean Unboxed Metadata */}
        <div className="flex flex-wrap items-center gap-2 text-sm font-bold text-slate-500 mb-4">
          <span>{topicInfo.name}</span>
          <span aria-hidden="true">·</span>
          <span>Mức độ: {getDifficultyLabel(currentQuestion.difficulty)}</span>
        </div>

        {/* Question Text */}
        <h2
          key={currentQuestion.id}
          className="animate-pop-in font-display text-2xl sm:text-3xl font-extrabold text-slate-900 leading-relaxed mb-4"
        >
          {currentQuestion.prompt}
        </h2>

        {/* Optional SVG Visual Diagram */}
        {currentQuestion.visual && <MathVisual visual={currentQuestion.visual} />}

        {/* 4 Big ABCD Option Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
          {currentQuestion.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrectOpt = idx === currentQuestion.correctIndex;

            let btnStyle =
              'bg-slate-50 hover:bg-sky-50 text-slate-900 border-slate-300 hover:border-sky-400';
            let letterStyle = 'bg-sky-600 text-white';

            if (hasAnswered) {
              if (isCorrectOpt) {
                btnStyle = 'bg-emerald-50 text-emerald-950 border-emerald-500';
                letterStyle = 'bg-emerald-600 text-white';
              } else if (isSelected) {
                btnStyle = 'bg-amber-50 text-amber-950 border-amber-400';
                letterStyle = 'bg-amber-500 text-slate-950';
              } else {
                btnStyle = 'bg-slate-50/70 text-slate-400 border-slate-200 opacity-75';
                letterStyle = 'bg-slate-300 text-slate-600';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={hasAnswered}
                onClick={() => handleSelectOption(idx)}
                className={`game-btn-tactile min-h-[76px] p-4 rounded-2xl border-2 border-b-[5px] flex items-center justify-between gap-4 text-left cursor-pointer disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${btnStyle}`}
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span
                    className={`w-11 h-11 rounded-xl font-display font-black text-xl flex items-center justify-center shrink-0 ${letterStyle}`}
                  >
                    {OPTION_LETTERS[idx]}
                  </span>
                  <span className="font-display font-extrabold text-xl sm:text-2xl leading-snug break-words">
                    {opt}
                  </span>
                </div>

                {hasAnswered && isCorrectOpt && (
                  <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        {/* Immediate Feedback Panel */}
        {hasAnswered && (
          <div
            className={`animate-pop-in mt-6 rounded-2xl border-2 p-5 sm:p-6 space-y-4 ${
              isCorrect
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : 'bg-amber-50 border-amber-300 text-amber-950'
            }`}
            role="status"
            aria-live="polite"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 font-display font-black text-xl sm:text-2xl">
                {isCorrect ? (
                  <>
                    <Sparkles className="w-7 h-7 text-emerald-600 shrink-0" aria-hidden="true" />
                    <span>Tuyệt vời! Chính xác rồi! 🎉</span>
                  </>
                ) : (
                  <span>💛 Cố gắng lên nhé! Cùng xem đáp án đúng nào:</span>
                )}
              </div>

              {isCorrect && (
                <span className="font-display font-extrabold text-lg text-emerald-700">
                  +10 điểm · +1 ⭐
                </span>
              )}
            </div>

            {!isCorrect && (
              <p className="font-display font-bold text-lg text-slate-900">
                Đáp án đúng là:{' '}
                <span className="text-emerald-700">
                  {OPTION_LETTERS[currentQuestion.correctIndex]}.{' '}
                  {currentQuestion.options[currentQuestion.correctIndex]}
                </span>
              </p>
            )}

            <p className="text-base sm:text-lg font-medium text-slate-800 leading-relaxed">
              <strong className="font-bold">Giải thích:</strong> {currentQuestion.explanation}
            </p>

            <div className="pt-1 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="game-btn-tactile min-h-[56px] px-7 py-3 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white border-2 border-sky-700 border-b-[5px] font-display font-black text-lg sm:text-xl inline-flex items-center gap-2.5 cursor-pointer"
              >
                <span>
                  {currentIndex + 1 >= questions.length ? 'Xem kết quả 🎉' : 'Câu tiếp theo'}
                </span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
