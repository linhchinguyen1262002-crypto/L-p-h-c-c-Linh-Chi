import React, { useState } from 'react';
import {
  ArrowLeft,
  BarChart3,
  BookOpen,
  Check,
  PlusCircle,
  Trash2,
} from 'lucide-react';
import { BUILTIN_QUESTIONS } from '../data/questions';
import { DIFFICULTIES, TOPICS, getDifficultyLabel, getTopicById } from '../data/topics';
import { Difficulty, Question, StudentProgress, TopicId } from '../types/game';

interface TeacherViewProps {
  customQuestions: Question[];
  progress: StudentProgress;
  onAddQuestion: (q: Question) => void;
  onDeleteCustomQuestion: (id: string) => void;
  onResetProgress: () => void;
  onBack: () => void;
}

export const TeacherView: React.FC<TeacherViewProps> = ({
  customQuestions,
  progress,
  onAddQuestion,
  onDeleteCustomQuestion,
  onResetProgress,
  onBack,
}) => {
  const [activeTab, setActiveTab] = useState<'bank' | 'add' | 'stats'>('bank');
  const [filterTopic, setFilterTopic] = useState<TopicId | 'all'>('all');
  const [filterDiff, setFilterDiff] = useState<Difficulty | 'all'>('all');

  // Add Question Form State
  const [topic, setTopic] = useState<TopicId>('cong-tru');
  const [difficulty, setDifficulty] = useState<Difficulty>('de');
  const [prompt, setPrompt] = useState('');
  const [optA, setOptA] = useState('');
  const [optB, setOptB] = useState('');
  const [optC, setOptC] = useState('');
  const [optD, setOptD] = useState('');
  const [correctIndex, setCorrectIndex] = useState<0 | 1 | 2 | 3>(0);
  const [explanation, setExplanation] = useState('');
  const [formMsg, setFormMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Confirm reset inline state (no window.confirm)
  const [confirmingReset, setConfirmingReset] = useState(false);

  const allQuestions = [...customQuestions, ...BUILTIN_QUESTIONS];
  const filteredQuestions = allQuestions.filter((q) => {
    const matchTopic = filterTopic === 'all' || q.topic === filterTopic;
    const matchDiff = filterDiff === 'all' || q.difficulty === filterDiff;
    return matchTopic && matchDiff;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !prompt.trim() ||
      !optA.trim() ||
      !optB.trim() ||
      !optC.trim() ||
      !optD.trim() ||
      !explanation.trim()
    ) {
      setFormMsg({
        type: 'err',
        text: 'Thầy/cô vui lòng điền đầy đủ câu hỏi, 4 đáp án A/B/C/D và phần giải thích ngắn gọn.',
      });
      return;
    }

    const newQ: Question = {
      id: `custom-${Date.now()}`,
      topic,
      difficulty,
      prompt: prompt.trim(),
      options: [optA.trim(), optB.trim(), optC.trim(), optD.trim()],
      correctIndex,
      explanation: explanation.trim(),
      isCustom: true,
    };

    onAddQuestion(newQ);
    setPrompt('');
    setOptA('');
    setOptB('');
    setOptC('');
    setOptD('');
    setExplanation('');
    setCorrectIndex(0);
    setFormMsg({
      type: 'ok',
      text: 'Đã thêm câu hỏi mới thành công! Câu hỏi sẽ xuất hiện trong lượt chơi của học sinh.',
    });
  };

  return (
    <div className="space-y-6">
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
          👩‍🏫 Khu Vực Giáo Viên & Phụ Huynh
        </h1>
        <p className="text-slate-600 text-base sm:text-lg mt-1">
          Quản lý ngân hàng câu hỏi Toán lớp 2, thêm bài tập riêng và theo dõi kết quả học tập của học sinh.
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="inline-flex flex-wrap gap-2 p-1.5 bg-slate-200/70 rounded-2xl">
        <button
          type="button"
          onClick={() => setActiveTab('bank')}
          className={`min-h-[44px] px-4 py-2 rounded-xl font-display font-extrabold text-base inline-flex items-center gap-2 cursor-pointer transition-colors whitespace-nowrap ${
            activeTab === 'bank'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <BookOpen className="w-4 h-4" aria-hidden="true" />
          <span>Ngân hàng câu hỏi ({allQuestions.length})</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveTab('add');
            setFormMsg(null);
          }}
          className={`min-h-[44px] px-4 py-2 rounded-xl font-display font-extrabold text-base inline-flex items-center gap-2 cursor-pointer transition-colors whitespace-nowrap ${
            activeTab === 'add'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <PlusCircle className="w-4 h-4" aria-hidden="true" />
          <span>Thêm câu hỏi mới</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('stats')}
          className={`min-h-[44px] px-4 py-2 rounded-xl font-display font-extrabold text-base inline-flex items-center gap-2 cursor-pointer transition-colors whitespace-nowrap ${
            activeTab === 'stats'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <BarChart3 className="w-4 h-4" aria-hidden="true" />
          <span>Thống kê học tập</span>
        </button>
      </div>

      {/* TAB 1: QUESTION BANK */}
      {activeTab === 'bank' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center gap-4">
            <div>
              <label htmlFor="filter-topic" className="block text-xs font-bold text-slate-500 mb-1">
                Lọc theo chủ đề
              </label>
              <select
                id="filter-topic"
                value={filterTopic}
                onChange={(e) => setFilterTopic(e.target.value as TopicId | 'all')}
                className="min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 bg-white font-semibold text-slate-800"
              >
                <option value="all">Tất cả chủ đề</option>
                {TOPICS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-diff" className="block text-xs font-bold text-slate-500 mb-1">
                Lọc theo mức độ
              </label>
              <select
                id="filter-diff"
                value={filterDiff}
                onChange={(e) => setFilterDiff(e.target.value as Difficulty | 'all')}
                className="min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 bg-white font-semibold text-slate-800"
              >
                <option value="all">Tất cả mức độ</option>
                {DIFFICULTIES.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.emoji} {d.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="ml-auto text-sm font-bold text-slate-500 tabular-nums">
              Hiển thị {filteredQuestions.length} câu hỏi
            </div>
          </div>

          <div className="divide-y divide-slate-200">
            {filteredQuestions.map((q, index) => {
              const tInfo = getTopicById(q.topic);
              return (
                <div key={q.id} className="py-4 space-y-2">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="text-xs font-bold text-slate-500 flex flex-wrap items-center gap-2">
                        <span>#{index + 1}</span>
                        <span aria-hidden="true">·</span>
                        <span>{tInfo.name}</span>
                        <span aria-hidden="true">·</span>
                        <span>{getDifficultyLabel(q.difficulty)}</span>
                        {q.isCustom && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-sky-700">Câu hỏi giáo viên thêm</span>
                          </>
                        )}
                      </div>
                      <p className="font-display font-extrabold text-lg text-slate-900">
                        {q.prompt}
                      </p>
                    </div>

                    {q.isCustom && (
                      <button
                        type="button"
                        onClick={() => onDeleteCustomQuestion(q.id)}
                        className="min-h-[40px] px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                        <span>Xóa</span>
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm">
                    {(['A', 'B', 'C', 'D'] as const).map((letter, idx) => (
                      <div
                        key={letter}
                        className={`px-3 py-2 rounded-xl border ${
                          q.correctIndex === idx
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-bold'
                            : 'bg-slate-50 border-slate-200 text-slate-700'
                        }`}
                      >
                        {letter}. {q.options[idx]}
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-slate-600">
                    <strong>Giải thích:</strong> {q.explanation}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: ADD CUSTOM QUESTION */}
      {activeTab === 'add' && (
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5 max-w-3xl"
        >
          <h2 className="font-display text-2xl font-black text-slate-900">
            Thêm câu hỏi trắc nghiệm mới
          </h2>

          {formMsg && (
            <div
              className={`rounded-2xl border p-4 font-semibold text-sm sm:text-base flex items-center gap-2 ${
                formMsg.type === 'ok'
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                  : 'bg-amber-50 border-amber-300 text-amber-900'
              }`}
              role="status"
            >
              {formMsg.type === 'ok' && <Check className="w-5 h-5 shrink-0" aria-hidden="true" />}
              <span>{formMsg.text}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="add-topic" className="block text-sm font-bold text-slate-700 mb-1.5">
                Chủ đề Toán lớp 2
              </label>
              <select
                id="add-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value as TopicId)}
                className="w-full min-h-[46px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white font-semibold"
              >
                {TOPICS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="add-diff" className="block text-sm font-bold text-slate-700 mb-1.5">
                Mức độ
              </label>
              <select
                id="add-diff"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as Difficulty)}
                className="w-full min-h-[46px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white font-semibold"
              >
                {DIFFICULTIES.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.emoji} {d.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="add-prompt" className="block text-sm font-bold text-slate-700 mb-1.5">
              Nội dung câu hỏi
            </label>
            <textarea
              id="add-prompt"
              rows={3}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ví dụ: Hoa có 18 nhãn vở, chị cho Hoa thêm 12 nhãn vở. Hỏi Hoa có tất cả bao nhiêu nhãn vở?"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 text-slate-900 font-medium focus:outline-2 focus:outline-sky-600"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="opt-a" className="block text-sm font-bold text-slate-700 mb-1">
                Đáp án A
              </label>
              <input
                id="opt-a"
                type="text"
                value={optA}
                onChange={(e) => setOptA(e.target.value)}
                placeholder="Nhập đáp án A"
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300"
              />
            </div>
            <div>
              <label htmlFor="opt-b" className="block text-sm font-bold text-slate-700 mb-1">
                Đáp án B
              </label>
              <input
                id="opt-b"
                type="text"
                value={optB}
                onChange={(e) => setOptB(e.target.value)}
                placeholder="Nhập đáp án B"
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300"
              />
            </div>
            <div>
              <label htmlFor="opt-c" className="block text-sm font-bold text-slate-700 mb-1">
                Đáp án C
              </label>
              <input
                id="opt-c"
                type="text"
                value={optC}
                onChange={(e) => setOptC(e.target.value)}
                placeholder="Nhập đáp án C"
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300"
              />
            </div>
            <div>
              <label htmlFor="opt-d" className="block text-sm font-bold text-slate-700 mb-1">
                Đáp án D
              </label>
              <input
                id="opt-d"
                type="text"
                value={optD}
                onChange={(e) => setOptD(e.target.value)}
                placeholder="Nhập đáp án D"
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300"
              />
            </div>
          </div>

          <div>
            <span className="block text-sm font-bold text-slate-700 mb-2">
              Chọn đáp án đúng:
            </span>
            <div className="flex flex-wrap gap-3">
              {(['A', 'B', 'C', 'D'] as const).map((letter, idx) => (
                <button
                  key={letter}
                  type="button"
                  onClick={() => setCorrectIndex(idx as 0 | 1 | 2 | 3)}
                  className={`min-h-[44px] px-5 py-2 rounded-xl border-2 font-display font-black text-base cursor-pointer ${
                    correctIndex === idx
                      ? 'bg-emerald-600 text-white border-emerald-700'
                      : 'bg-slate-50 text-slate-700 border-slate-300'
                  }`}
                >
                  Đáp án {letter}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="add-expl" className="block text-sm font-bold text-slate-700 mb-1.5">
              Giải thích ngắn gọn (hiển thị sau khi học sinh trả lời)
            </label>
            <input
              id="add-expl"
              type="text"
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              placeholder="Ví dụ: Ta lấy 18 + 12 = 30 (nhãn vở)."
              className="w-full min-h-[44px] px-4 py-2 rounded-xl border border-slate-300"
            />
          </div>

          <button
            type="submit"
            className="game-btn-tactile min-h-[54px] px-7 py-3 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white border-2 border-sky-700 border-b-[5px] font-display font-black text-lg inline-flex items-center gap-2 cursor-pointer"
          >
            <PlusCircle className="w-5 h-5" aria-hidden="true" />
            <span>Lưu câu hỏi vào ngân hàng</span>
          </button>
        </form>
      )}

      {/* TAB 3: STUDENT STATS */}
      {activeTab === 'stats' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
              <p className="text-sm font-bold text-slate-500">Tổng lượt đã chơi</p>
              <p className="font-display text-3xl font-black text-slate-900 tabular-nums mt-1">
                {progress.roundsPlayed}
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
              <p className="text-sm font-bold text-slate-500">Điểm cao nhất/lượt</p>
              <p className="font-display text-3xl font-black text-sky-700 tabular-nums mt-1">
                {progress.bestScore}/100
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
              <p className="text-sm font-bold text-slate-500">Lượt đạt 10/10</p>
              <p className="font-display text-3xl font-black text-emerald-700 tabular-nums mt-1">
                {progress.perfectRounds}
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
              <p className="text-sm font-bold text-slate-500">Tổng số sao ⭐</p>
              <p className="font-display text-3xl font-black text-amber-600 tabular-nums mt-1">
                {progress.totalStars}
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-sm font-bold text-slate-500">
                  <th className="py-3 pr-4">Chủ đề Toán lớp 2</th>
                  <th className="py-3 px-4">Số câu đã làm</th>
                  <th className="py-3 px-4">Số câu đúng</th>
                  <th className="py-3 pl-4">Tỉ lệ chính xác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-base">
                {TOPICS.map((t) => {
                  const st = progress.topicStats[t.id] || { answered: 0, correct: 0 };
                  const pct = st.answered > 0 ? Math.round((st.correct / st.answered) * 100) : 0;
                  return (
                    <tr key={t.id}>
                      <td className="py-3.5 pr-4 font-display font-bold text-slate-900">
                        {t.name}
                      </td>
                      <td className="py-3.5 px-4 tabular-nums text-slate-700">{st.answered}</td>
                      <td className="py-3.5 px-4 tabular-nums text-emerald-700 font-bold">
                        {st.correct}
                      </td>
                      <td className="py-3.5 pl-4 tabular-nums font-bold text-sky-700">{pct}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-slate-500">
              Muốn bắt đầu lại bảng điểm cho học sinh mới?
            </p>
            {!confirmingReset ? (
              <button
                type="button"
                onClick={() => setConfirmingReset(true)}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-rose-300 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-sm cursor-pointer"
              >
                Đặt lại thành tích học sinh
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-rose-700">Xác nhận xóa điểm?</span>
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmingReset(false);
                  }}
                  className="min-h-[40px] px-4 py-1.5 rounded-xl bg-rose-600 text-white font-bold text-sm cursor-pointer"
                >
                  Đồng ý đặt lại
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingReset(false)}
                  className="min-h-[40px] px-4 py-1.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-sm cursor-pointer"
                >
                  Hủy
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
