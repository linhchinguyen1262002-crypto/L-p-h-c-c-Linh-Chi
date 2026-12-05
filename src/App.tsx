import { useEffect, useState } from 'react';
import { CelebrationView } from './components/CelebrationView';
import { AchievementsView } from './components/AchievementsView';
import { HomeView } from './components/HomeView';
import { QuizView } from './components/QuizView';
import { TeacherView } from './components/TeacherView';
import { TopicSelectView } from './components/TopicSelectView';
import { buildRoundQuestions } from './data/questions';
import {
  AnswerRecord,
  AppScreen,
  Difficulty,
  Question,
  StudentProgress,
  TopicId,
} from './types/game';
import { soundEngine } from './utils/sound';
import {
  loadCustomQuestions,
  loadProgress,
  resetProgressStorage,
  saveCustomQuestions,
  saveProgress,
} from './utils/storage';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('home');
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>('de');
  const [selectedTopic, setSelectedTopic] = useState<TopicId | 'all'>('all');

  const [progress, setProgress] = useState<StudentProgress>(() => loadProgress());
  const [customQuestions, setCustomQuestions] = useState<Question[]>(() =>
    loadCustomQuestions()
  );

  // Active Quiz Round State
  const [roundQuestions, setRoundQuestions] = useState<Question[]>([]);
  const [roundKey, setRoundKey] = useState(0);
  const [lastRecords, setLastRecords] = useState<AnswerRecord[]>([]);
  const [lastRoundScore, setLastRoundScore] = useState(0);
  const [lastRoundStars, setLastRoundStars] = useState(0);
  const [lastBonusStars, setLastBonusStars] = useState(0);
  const [newlyUnlockedBadges, setNewlyUnlockedBadges] = useState<string[]>([]);

  useEffect(() => {
    soundEngine.setEnabled(progress.soundEnabled);
  }, [progress.soundEnabled]);

  const startRound = (topic: TopicId | 'all', difficulty: Difficulty) => {
    soundEngine.playTap();
    const qs = buildRoundQuestions(customQuestions, difficulty, topic, 10);
    setSelectedTopic(topic);
    setSelectedDifficulty(difficulty);
    setRoundQuestions(qs);
    setRoundKey((k) => k + 1);
    setScreen('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSound = () => {
    setProgress((prev) => {
      const next = { ...prev, soundEnabled: !prev.soundEnabled };
      saveProgress(next);
      return next;
    });
  };

  const handleFinishRound = (
    records: AnswerRecord[],
    roundScore: number,
    roundStars: number
  ) => {
    const correctCount = records.filter((r) => r.isCorrect).length;
    const bonusStars = correctCount === 10 ? 3 : correctCount >= 7 ? 1 : 0;

    setProgress((prev) => {
      const nextTopicStats = { ...prev.topicStats };
      for (const rec of records) {
        const current = nextTopicStats[rec.question.topic] ?? { answered: 0, correct: 0 };
        nextTopicStats[rec.question.topic] = {
          answered: current.answered + 1,
          correct: current.correct + (rec.isCorrect ? 1 : 0),
        };
      }

      const nextTotalStars = prev.totalStars + roundStars + bonusStars;
      const nextRoundsPlayed = prev.roundsPlayed + 1;
      const nextPerfectRounds = prev.perfectRounds + (correctCount === 10 ? 1 : 0);

      const candidateBadges = new Set(prev.unlockedBadges);
      const justUnlocked: string[] = [];

      const tryUnlock = (id: string, condition: boolean) => {
        if (condition && !candidateBadges.has(id)) {
          candidateBadges.add(id);
          justUnlocked.push(id);
        }
      };

      tryUnlock('khoi-hanh', nextRoundsPlayed >= 1);
      tryUnlock('tham-tu-nhi', nextTotalStars >= 15);
      tryUnlock('cao-thu-tinh-nhanh', roundScore >= 80);
      tryUnlock('sieu-sao-diem-10', correctCount === 10);
      tryUnlock('nguoi-chinh-phuc-kho', selectedDifficulty === 'kho' && correctCount >= 5);
      tryUnlock('cham-chi-luyen-tap', nextRoundsPlayed >= 5);
      const geoMeasureCorrect =
        (nextTopicStats['do-luong']?.correct ?? 0) +
        (nextTopicStats['hinh-hoc']?.correct ?? 0);
      tryUnlock('nha-do-luong', geoMeasureCorrect >= 5);
      tryUnlock('dinh-cao-toan-hoc', nextTotalStars >= 80);

      setNewlyUnlockedBadges(justUnlocked);

      const nextProgress: StudentProgress = {
        ...prev,
        totalScore: prev.totalScore + roundScore,
        totalStars: nextTotalStars,
        roundsPlayed: nextRoundsPlayed,
        bestScore: Math.max(prev.bestScore, roundScore),
        perfectRounds: nextPerfectRounds,
        unlockedBadges: Array.from(candidateBadges),
        topicStats: nextTopicStats,
      };
      saveProgress(nextProgress);
      return nextProgress;
    });

    setLastRecords(records);
    setLastRoundScore(roundScore);
    setLastRoundStars(roundStars);
    setLastBonusStars(bonusStars);
    setScreen('celebration');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddCustomQuestion = (q: Question) => {
    setCustomQuestions((prev) => {
      const next = [q, ...prev];
      saveCustomQuestions(next);
      return next;
    });
  };

  const handleDeleteCustomQuestion = (id: string) => {
    setCustomQuestions((prev) => {
      const next = prev.filter((q) => q.id !== id);
      saveCustomQuestions(next);
      return next;
    });
  };

  const handleResetProgress = () => {
    const clean = resetProgressStorage();
    setProgress(clean);
  };

  const navigateTo = (nextScreen: AppScreen) => {
    soundEngine.playTap();
    setScreen(nextScreen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F8FF] text-slate-900">
      {/* 3-Zone Top Bar Contract */}
      <header className="bg-white/95 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="font-display text-xl font-black tracking-tight text-sky-700 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Toán Lớp 2
          </button>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-bold text-slate-600">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className={`hover:text-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                screen === 'home' ? 'text-sky-700 underline underline-offset-4' : ''
              }`}
            >
              Trang chủ
            </button>
            <button
              type="button"
              onClick={() => navigateTo('topics')}
              className={`hover:text-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                screen === 'topics' ? 'text-sky-700 underline underline-offset-4' : ''
              }`}
            >
              Chọn chủ đề
            </button>
            <button
              type="button"
              onClick={() => navigateTo('achievements')}
              className={`hover:text-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                screen === 'achievements' ? 'text-sky-700 underline underline-offset-4' : ''
              }`}
            >
              Thành tích
            </button>
            <button
              type="button"
              onClick={() => navigateTo('teacher')}
              className={`hover:text-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                screen === 'teacher' ? 'text-sky-700 underline underline-offset-4' : ''
              }`}
            >
              Giáo viên
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => startRound('all', selectedDifficulty)}
              className="game-btn-tactile px-4 py-2 text-sm font-display font-extrabold text-white bg-sky-600 hover:bg-sky-500 rounded-xl border-b-2 border-sky-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Bắt đầu chơi
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {screen === 'home' && (
          <HomeView
            progress={progress}
            selectedDifficulty={selectedDifficulty}
            onSelectDifficulty={(d) => {
              soundEngine.playTap();
              setSelectedDifficulty(d);
            }}
            onStartQuickGame={() => startRound('all', selectedDifficulty)}
            onNavigate={navigateTo}
          />
        )}

        {screen === 'topics' && (
          <TopicSelectView
            selectedDifficulty={selectedDifficulty}
            onSelectDifficulty={(d) => {
              soundEngine.playTap();
              setSelectedDifficulty(d);
            }}
            progress={progress}
            onStartTopic={(topic) => startRound(topic, selectedDifficulty)}
            onBack={() => navigateTo('home')}
          />
        )}

        {screen === 'quiz' && roundQuestions.length > 0 && (
          <QuizView
            key={roundKey}
            questions={roundQuestions}
            soundEnabled={progress.soundEnabled}
            onToggleSound={handleToggleSound}
            onFinishRound={handleFinishRound}
            onExitHome={() => navigateTo('home')}
          />
        )}

        {screen === 'celebration' && (
          <CelebrationView
            records={lastRecords}
            roundScore={lastRoundScore}
            roundStars={lastRoundStars}
            bonusStars={lastBonusStars}
            newlyUnlockedBadges={newlyUnlockedBadges}
            progress={progress}
            onPlayAgain={() => startRound(selectedTopic, selectedDifficulty)}
            onGoHome={() => navigateTo('home')}
            onViewAchievements={() => navigateTo('achievements')}
          />
        )}

        {screen === 'achievements' && (
          <AchievementsView
            progress={progress}
            onBack={() => navigateTo('home')}
          />
        )}

        {screen === 'teacher' && (
          <TeacherView
            customQuestions={customQuestions}
            progress={progress}
            onAddQuestion={handleAddCustomQuestion}
            onDeleteCustomQuestion={handleDeleteCustomQuestion}
            onResetProgress={handleResetProgress}
            onBack={() => navigateTo('home')}
          />
        )}
      </main>
    </div>
  );
}
