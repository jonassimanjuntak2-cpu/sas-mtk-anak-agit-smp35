import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Grid3X3,
  CheckCircle2,
  RotateCcw,
  BarChart3,
  X,
} from 'lucide-react';
import { OptionKey, Question, StudentSession } from '../types/assessment';
import {
  AssessmentEvaluation,
  countCompletedQuestions,
  hasPartialAnswer,
  isQuestionAnswered,
} from '../utils/scoring';

interface TopControlPanelProps {
  questions: Question[];
  session: StudentSession;
  activeIndex: number;
  viewMode: 'assessment' | 'results';
  evaluation: AssessmentEvaluation | null;
  onSelectQuestion: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onSubmitAssessment: () => void;
  onResetProgress: () => void;
  onSwitchViewMode: (mode: 'assessment' | 'results') => void;
}

export const TopControlPanel: React.FC<TopControlPanelProps> = ({
  questions,
  session,
  activeIndex,
  viewMode,
  evaluation,
  onSelectQuestion,
  onPrev,
  onNext,
  onSubmitAssessment,
  onResetProgress,
  onSwitchViewMode,
}) => {
  const [gridOpen, setGridOpen] = useState(false);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const total = questions.length;
  const completedCount = countCompletedQuestions(
    questions,
    session.pgAnswers,
    session.matchingAnswers,
  );
  const progressPct = Math.round((completedCount / total) * 100);
  const currentQuestion = questions[activeIndex];

  const handleJump = (idx: number) => {
    onSelectQuestion(idx);
    if (viewMode === 'results') {
      onSwitchViewMode('assessment');
    }
    setGridOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-3 sm:px-6">
          {/* Row 1: Student identity, progress summary, reset & primary submit/results action */}
          <div className="flex items-center justify-between gap-2 py-2 border-b border-slate-100">
            <div className="min-w-0 flex items-center gap-2 text-xs sm:text-sm">
              <span className="font-bold text-[#0F2933] truncate max-w-[140px] sm:max-w-[240px]">
                {session.studentName}
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="font-semibold text-teal-700 whitespace-nowrap shrink-0">
                {session.studentClass}
              </span>
              <span aria-hidden="true" className="hidden sm:inline text-slate-300">
                ·
              </span>
              <span className="hidden sm:inline font-mono-tabular text-slate-600 whitespace-nowrap shrink-0">
                Terjawab {completedCount}/{total} ({progressPct}%)
              </span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(true)}
                aria-label="Reset Progres"
                className="min-h-[36px] px-2.5 sm:px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
                <span className="hidden sm:inline">RESET PROGRES</span>
                <span className="sm:hidden">Reset</span>
              </button>

              {!session.submitted ? (
                <button
                  type="button"
                  onClick={() => setConfirmSubmitOpen(true)}
                  className="min-h-[36px] px-3 sm:px-4 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-xs font-semibold text-white flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">KUMPULKAN JAWABAN</span>
                  <span className="sm:hidden">Kumpulkan</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    onSwitchViewMode(viewMode === 'results' ? 'assessment' : 'results')
                  }
                  className="min-h-[36px] px-3 sm:px-4 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-xs font-semibold text-white flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <BarChart3 className="w-3.5 h-3.5" />
                  <span>{viewMode === 'results' ? 'TELAAH SOAL' : 'DASHBOARD HASIL'}</span>
                </button>
              )}
            </div>
          </div>

          {/* Row 2: Question navigation controls (always at top) */}
          <div className="flex items-center justify-between gap-2 py-2">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => {
                  if (viewMode === 'results') onSwitchViewMode('assessment');
                  onPrev();
                }}
                disabled={activeIndex === 0 && viewMode === 'assessment'}
                aria-label="Soal Sebelumnya"
                className="min-h-[38px] px-2.5 sm:px-3.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed text-xs sm:text-sm font-medium text-[#0F2933] flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden xs:inline sm:inline">Sebelumnya</span>
              </button>

              <button
                type="button"
                onClick={() => setGridOpen((prev) => !prev)}
                aria-expanded={gridOpen}
                aria-label="Pilih Nomor Soal"
                className={`min-h-[38px] px-3 py-1.5 rounded-lg border text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  gridOpen
                    ? 'bg-teal-50 border-teal-600 text-teal-900'
                    : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-[#0F2933]'
                }`}
              >
                <Grid3X3 className="w-4 h-4 text-teal-700" />
                <span className="font-mono-tabular">
                  No. {currentQuestion.nomor}/{total}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (viewMode === 'results') onSwitchViewMode('assessment');
                  onNext();
                }}
                disabled={activeIndex === total - 1 && viewMode === 'assessment'}
                aria-label="Soal Berikutnya"
                className="min-h-[38px] px-2.5 sm:px-3.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed text-xs sm:text-sm font-medium text-[#0F2933] flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="hidden xs:inline sm:inline">Berikutnya</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="text-right min-w-0">
              <div className="text-xs font-medium text-teal-800 truncate">
                {viewMode === 'results' ? 'Ringkasan Evaluasi' : currentQuestion.bab}
              </div>
              <div className="sm:hidden font-mono-tabular text-[11px] text-slate-500">
                {completedCount}/{total} selesai
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-1 w-full bg-slate-100">
          <div
            className="h-full bg-teal-600 transition-all duration-200"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Expandable Top Question Number Grid */}
        {gridOpen && (
          <div className="border-t border-slate-200 bg-white shadow-md">
            <div className="max-w-5xl mx-auto px-3 sm:px-6 py-4">
              <div className="flex items-center justify-between mb-3">
                <div className="text-xs sm:text-sm font-semibold text-[#0F2933]">
                  Navigasi Nomor Soal (1–30 Pilihan Ganda · 31–40 Menjodohkan)
                </div>
                <button
                  type="button"
                  onClick={() => setGridOpen(false)}
                  aria-label="Tutup daftar nomor soal"
                  className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-8 sm:grid-cols-10 gap-1.5">
                {questions.map((q, idx) => {
                  const isActive = idx === activeIndex && viewMode === 'assessment';
                  const full = isQuestionAnswered(
                    q,
                    session.pgAnswers as Record<number, OptionKey>,
                    session.matchingAnswers,
                  );
                  const partial =
                    !full &&
                    hasPartialAnswer(
                      q,
                      session.pgAnswers as Record<number, OptionKey>,
                      session.matchingAnswers,
                    );

                  let btnStyle = 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50';
                  if (session.submitted && evaluation) {
                    const ev = evaluation.itemResults[q.nomor];
                    if (ev?.status === 'correct') {
                      btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900';
                    } else if (ev?.status === 'partial') {
                      btnStyle = 'bg-amber-50 border-amber-500 text-amber-900';
                    } else if (ev?.status === 'incorrect') {
                      btnStyle = 'bg-rose-50 border-rose-400 text-rose-900';
                    } else {
                      btnStyle = 'bg-slate-50 border-slate-300 text-slate-500';
                    }
                  } else if (full) {
                    btnStyle = 'bg-teal-600 border-teal-700 text-white';
                  } else if (partial) {
                    btnStyle = 'bg-teal-50 border-teal-400 text-teal-900';
                  }

                  return (
                    <button
                      key={q.nomor}
                      type="button"
                      onClick={() => handleJump(idx)}
                      className={`h-9 rounded-lg border font-mono-tabular text-xs font-semibold transition-colors cursor-pointer ${btnStyle} ${
                        isActive ? 'ring-2 ring-offset-1 ring-[#0F2933]' : ''
                      }`}
                    >
                      {q.nomor}
                    </button>
                  );
                })}
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                {!session.submitted ? (
                  <>
                    <span>Putih: Belum dijawab</span>
                    <span>·</span>
                    <span className="text-teal-700 font-medium">Tosca: Sudah dijawab</span>
                  </>
                ) : (
                  <>
                    <span className="text-emerald-700 font-medium">Hijau: Benar</span>
                    <span>·</span>
                    <span className="text-amber-700 font-medium">Kuning: Sebagian Benar</span>
                    <span>·</span>
                    <span className="text-rose-700 font-medium">Merah: Salah</span>
                    <span>·</span>
                    <span>Abu-abu: Tidak Dijawab</span>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Top-Anchored Submission Confirmation Modal */}
      {confirmSubmitOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-[1px] flex items-start justify-center pt-6 sm:pt-12 px-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-dialog-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-lg p-5 sm:p-6">
            <h2 id="submit-dialog-title" className="text-base font-bold text-[#0F2933] mb-2">
              Konfirmasi Pengumpulan Jawaban
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-3">
              Apakah Anda yakin ingin mengumpulkan seluruh jawaban? Pastikan kembali jawaban Anda
              sebelum menyelesaikan latihan.
            </p>
            <p className="text-xs font-mono-tabular text-slate-500 mb-5">
              Status saat ini: {completedCount} dari {total} soal telah terjawab lengkap.
            </p>
            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmSubmitOpen(false)}
                className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-sm font-semibold text-slate-700 cursor-pointer"
              >
                BATAL
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmSubmitOpen(false);
                  onSubmitAssessment();
                }}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-sm font-semibold text-white cursor-pointer"
              >
                YA, KUMPULKAN
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Top-Anchored Reset Confirmation Modal */}
      {confirmResetOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-[1px] flex items-start justify-center pt-6 sm:pt-12 px-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-lg p-5 sm:p-6">
            <h2 id="reset-dialog-title" className="text-base font-bold text-[#0F2933] mb-2">
              Konfirmasi Reset Progres
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-5">
              Seluruh jawaban, hasil penilaian, dan identitas sesi saat ini akan dihapus agar Anda
              dapat mengulang latihan dari awal. Lanjutkan reset progres?
            </p>
            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-sm font-semibold text-slate-700 cursor-pointer"
              >
                BATAL
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmResetOpen(false);
                  onResetProgress();
                }}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-rose-700 hover:bg-rose-800 text-sm font-semibold text-white cursor-pointer"
              >
                YA, RESET PROGRES
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
