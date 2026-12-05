import React, { useState } from 'react';
import {
  BookOpen,
  Gamepad2,
  GraduationCap,
  Star,
  Trophy,
} from 'lucide-react';
import { DIFFICULTIES } from '../data/topics';
import { AppScreen, Difficulty, StudentProgress } from '../types/game';
import { getCurrentRank } from '../utils/storage';

interface HomeViewProps {
  progress: StudentProgress;
  selectedDifficulty: Difficulty;
  onSelectDifficulty: (d: Difficulty) => void;
  onStartQuickGame: () => void;
  onNavigate: (screen: AppScreen) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  progress,
  selectedDifficulty,
  onSelectDifficulty,
  onStartQuickGame,
  onNavigate,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [mascotImgFailed, setMascotImgFailed] = useState(false);
  const currentRank = getCurrentRank(progress.totalStars);

  return (
    <div className="space-y-8">
      {/* Main Hero Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Column: Title, Mascot Greeting, Difficulty, 4 Main Game Buttons */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight text-slate-900 leading-tight text-balance">
              🌟 VƯƠN TỚI ĐỈNH CAO TOÁN HỌC – LỚP 2 🌟
            </h1>

            {/* Friendly Mascot Dialogue */}
            <div className="flex items-center gap-4 bg-sky-50 border border-sky-200 rounded-2xl p-4">
              {!mascotImgFailed ? (
                <img
                  src="/src/assets/images/mascot_math_owl_1796440189636.jpg"
                  alt="Bạn Cú Mèo Toán Học thân thiện"
                  referrerPolicy="no-referrer"
                  onError={() => setMascotImgFailed(true)}
                  className="w-16 h-16 rounded-2xl object-cover shrink-0 border-2 border-white shadow-sm"
                />
              ) : (
                <div className="w-16 h-16 rounded-2xl bg-sky-200 flex items-center justify-center text-2xl shrink-0">
                  🦉
                </div>
              )}
              <p className="text-base sm:text-lg font-semibold text-slate-700 leading-snug">
                Chào bạn nhỏ! Mình là Cú Mèo Toán Học. Hãy chọn mức độ rồi cùng chinh phục 10 câu hỏi thú vị nhé!
              </p>
            </div>
          </div>

          {/* Difficulty Selector */}
          <div className="space-y-2.5">
            <p className="text-sm font-bold text-slate-600">
              Chọn mức độ chơi của em:
            </p>
            <div className="grid grid-cols-3 gap-3">
              {DIFFICULTIES.map((diff) => {
                const isActive = selectedDifficulty === diff.id;
                return (
                  <button
                    key={diff.id}
                    type="button"
                    onClick={() => onSelectDifficulty(diff.id)}
                    className={`game-btn-tactile min-h-[52px] px-3 py-2.5 rounded-2xl border-2 border-b-4 font-display font-extrabold text-base sm:text-lg flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 whitespace-nowrap ${
                      isActive
                        ? diff.activeClass
                        : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    <span aria-hidden="true">{diff.emoji}</span>
                    <span>{diff.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4 Big Requested Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <button
              type="button"
              onClick={onStartQuickGame}
              className="game-btn-tactile sm:col-span-2 min-h-[68px] px-6 py-4 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white border-2 border-sky-700 border-b-[6px] font-display font-black text-xl sm:text-2xl flex items-center justify-center gap-3 cursor-pointer shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
            >
              <Gamepad2 className="w-7 h-7 shrink-0" aria-hidden="true" />
              <span>🎮 BẮT ĐẦU CHƠI</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('topics')}
              className="game-btn-tactile min-h-[60px] px-5 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 border-2 border-amber-600 border-b-[5px] font-display font-extrabold text-lg flex items-center justify-center gap-2.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 whitespace-nowrap"
            >
              <BookOpen className="w-6 h-6 shrink-0" aria-hidden="true" />
              <span>📚 CHỌN CHỦ ĐỀ</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('achievements')}
              className="game-btn-tactile min-h-[60px] px-5 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white border-2 border-emerald-700 border-b-[5px] font-display font-extrabold text-lg flex items-center justify-center gap-2.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 whitespace-nowrap"
            >
              <Trophy className="w-6 h-6 shrink-0" aria-hidden="true" />
              <span>🏆 THÀNH TÍCH</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('teacher')}
              className="game-btn-tactile sm:col-span-2 min-h-[54px] px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 border-2 border-slate-300 border-b-4 font-display font-extrabold text-base sm:text-lg flex items-center justify-center gap-2.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600 whitespace-nowrap"
            >
              <GraduationCap className="w-6 h-6 shrink-0" aria-hidden="true" />
              <span>👩‍🏫 KHU VỰC GIÁO VIÊN</span>
            </button>
          </div>
        </div>

        {/* Right Column: Hero Adventure Illustration */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-4 shadow-sm flex flex-col">
          <div className="relative flex-1 min-h-[260px] rounded-2xl overflow-hidden bg-sky-100">
            {!heroImgFailed ? (
              <img
                src="/src/assets/images/hero_math_adventure_1796440189310.jpg"
                alt="Bạn nhỏ và Cú Mèo cưỡi tên lửa chinh phục đỉnh núi Toán học"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-sky-100 to-amber-50">
                <Star className="w-16 h-16 text-amber-500 mb-3" />
                <p className="font-display font-bold text-xl text-slate-800">
                  Hành trình Chinh phục Toán Lớp 2
                </p>
              </div>
            )}
          </div>
          <div className="pt-4 px-2 pb-1 flex items-center justify-between gap-4 text-sm font-semibold text-slate-600">
            <span>10 câu hỏi mỗi lượt chơi</span>
            <span aria-hidden="true">·</span>
            <span>Không tính giờ áp lực</span>
          </div>
        </div>
      </section>

      {/* Bottom 4-column Progress Summary Strip */}
      <section aria-label="Bảng thành tích nhanh của em" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-sm font-semibold text-slate-500">Tổng điểm tích lũy</p>
          <p className="font-display text-3xl font-black text-sky-700 tabular-nums mt-1">
            {progress.totalScore}
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-sm font-semibold text-slate-500">Sao vàng đã đạt</p>
          <p className="font-display text-3xl font-black text-amber-600 tabular-nums mt-1">
            {progress.totalStars} ⭐
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-sm font-semibold text-slate-500">Danh hiệu hiện tại</p>
          <p className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 mt-1 truncate">
            {currentRank.name}
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-sm font-semibold text-slate-500">Lượt đã hoàn thành</p>
          <p className="font-display text-3xl font-black text-emerald-700 tabular-nums mt-1">
            {progress.roundsPlayed}
          </p>
        </div>
      </section>
    </div>
  );
};
