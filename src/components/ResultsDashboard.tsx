import React from 'react';
import { Award, CheckCircle2, XCircle, MinusCircle, BookOpenCheck } from 'lucide-react';
import { Question, StudentSession } from '../types/assessment';
import { AssessmentEvaluation } from '../utils/scoring';

interface ResultsDashboardProps {
  questions: Question[];
  session: StudentSession;
  evaluation: AssessmentEvaluation;
  onReviewQuestion: (index: number) => void;
}

export const ResultsDashboard: React.FC<ResultsDashboardProps> = ({
  questions,
  session,
  evaluation,
  onReviewQuestion,
}) => {
  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 pt-6">
      {/* Top Action Strip inside Results Dashboard (never at bottom) */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-100 pb-5 mb-5">
          <div>
            <p className="text-xs font-semibold text-teal-700 mb-1">
              Laporan Evaluasi Sumatif Akhir Semester
            </p>
            <h1 className="text-xl sm:text-2xl font-bold text-[#0F2933] text-balance">
              {session.studentName} · Kelas {session.studentClass}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Ringkasan hasil asesmen dan pemetaan penguasaan kompetensi matematika kelas IX.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onReviewQuestion(0)}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer"
            >
              <BookOpenCheck className="w-4 h-4" />
              <span>LIHAT SOAL &amp; PEMBAHASAN</span>
            </button>
          </div>
        </div>

        {/* Main Score KPI Row */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-5">
          <div className="col-span-2 sm:col-span-1 rounded-xl border border-teal-200 bg-teal-50/70 p-4 text-center">
            <div className="flex items-center justify-center gap-1 text-xs font-semibold text-teal-800 mb-1">
              <Award className="w-4 h-4" />
              <span>Nilai Akhir</span>
            </div>
            <div className="font-mono-tabular text-3xl font-bold text-teal-900">
              {evaluation.totalScore}
            </div>
            <div className="font-mono-tabular text-xs text-teal-700 mt-0.5">
              dari {evaluation.maxScore} ({evaluation.percentage}%)
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-center">
            <div className="text-xs font-medium text-slate-500 mb-1">Total Soal</div>
            <div className="font-mono-tabular text-2xl font-bold text-[#0F2933]">
              {evaluation.totalQuestions}
            </div>
            <div className="text-xs text-slate-500 mt-0.5">butir</div>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 text-center">
            <div className="flex items-center justify-center gap-1 text-xs font-medium text-emerald-800 mb-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Benar</span>
            </div>
            <div className="font-mono-tabular text-2xl font-bold text-emerald-900">
              {evaluation.correctCount}
            </div>
            <div className="text-xs text-emerald-700 mt-0.5">soal</div>
          </div>

          <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-4 text-center">
            <div className="flex items-center justify-center gap-1 text-xs font-medium text-rose-800 mb-1">
              <XCircle className="w-3.5 h-3.5" />
              <span>Salah / Kurang</span>
            </div>
            <div className="font-mono-tabular text-2xl font-bold text-rose-900">
              {evaluation.incorrectCount}
            </div>
            <div className="text-xs text-rose-700 mt-0.5">soal</div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-center">
            <div className="flex items-center justify-center gap-1 text-xs font-medium text-slate-600 mb-1">
              <MinusCircle className="w-3.5 h-3.5" />
              <span>Tidak Dijawab</span>
            </div>
            <div className="font-mono-tabular text-2xl font-bold text-slate-800">
              {evaluation.unansweredCount}
            </div>
            <div className="text-xs text-slate-500 mt-0.5">soal</div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
          <strong className="text-[#0F2933]">Rincian Bobot Penilaian:</strong> Nomor 1–30 (Pilihan
          Ganda) berbobot <span className="font-mono-tabular font-semibold">2 poin/soal</span>{' '}
          (maksimal 60 poin). Nomor 31–40 (Menjodohkan) terdiri atas 4 pasangan per soal dengan
          bobot <span className="font-mono-tabular font-semibold">1 poin/pasangan benar</span>{' '}
          (maksimal 4 poin/soal atau 40 poin total). Total nilai maksimal adalah{' '}
          <span className="font-mono-tabular font-semibold">100</span>.
        </div>
      </div>

      {/* Topic Analysis across 3 core chapters */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 mb-6">
        <h2 className="text-base sm:text-lg font-bold text-[#0F2933] mb-4">
          Analisis Kemampuan Berdasarkan Materi
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {evaluation.topicBreakdown.map((topic) => (
            <div
              key={topic.bab}
              className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="text-sm font-bold text-[#0F2933]">{topic.bab}</h3>
                  <span className="font-mono-tabular text-sm font-bold text-teal-800">
                    {topic.percentage}%
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden mb-3">
                  <div
                    className="h-full bg-teal-600"
                    style={{ width: `${topic.percentage}%` }}
                  />
                </div>
                <div className="text-xs text-slate-600 space-y-1 font-mono-tabular">
                  <div>
                    Poin: {topic.earnedPoints} / {topic.maxPoints}
                  </div>
                  <div>
                    Tuntas Penuh: {topic.correctCount} / {topic.totalQuestions} soal
                  </div>
                </div>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-200/80 text-xs font-semibold text-teal-800">
                Kategori: {topic.level}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4">
            <h3 className="text-xs font-bold tracking-wide text-emerald-900 uppercase mb-2">
              Ringkasan Kekuatan
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-emerald-950">
              {evaluation.strengths.map((s, idx) => (
                <li key={idx}>{s}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-4">
            <h3 className="text-xs font-bold tracking-wide text-amber-900 uppercase mb-2">
              Bagian yang Perlu Dipelajari Kembali
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-amber-950">
              {evaluation.areasToReview.map((a, idx) => (
                <li key={idx}>{a}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Quick Item-by-Item Review Grid (placed inside dashboard, above bottom safe zone) */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-[#0F2933]">
              Daftar Status Jawaban Soal (1–40)
            </h2>
            <p className="text-xs text-slate-500">
              Klik nomor soal di bawah ini untuk membuka soal beserta pembahasan lengkapnya.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-8 md:grid-cols-10 gap-2">
          {questions.map((q, idx) => {
            const item = evaluation.itemResults[q.nomor];
            let style = 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100';
            let statusLabel = 'Kosong';

            if (item.status === 'correct') {
              style = 'border-emerald-400 bg-emerald-50 text-emerald-900 hover:bg-emerald-100';
              statusLabel = 'Benar';
            } else if (item.status === 'partial') {
              style = 'border-amber-400 bg-amber-50 text-amber-900 hover:bg-amber-100';
              statusLabel = `${item.matchedCorrectCount}/${item.totalPairs}`;
            } else if (item.status === 'incorrect') {
              style = 'border-rose-300 bg-rose-50 text-rose-900 hover:bg-rose-100';
              statusLabel = 'Salah';
            }

            return (
              <button
                key={q.nomor}
                type="button"
                onClick={() => onReviewQuestion(idx)}
                className={`rounded-xl border p-2 text-center transition-colors cursor-pointer ${style}`}
              >
                <div className="font-mono-tabular text-sm font-bold">{q.nomor}</div>
                <div className="text-[11px] font-medium truncate">{statusLabel}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mandatory long empty safe area at the bottom of the page (zero buttons, links, or text) */}
      <div aria-hidden="true" className="min-h-[45vh] w-full pointer-events-none select-none" />
    </div>
  );
};
