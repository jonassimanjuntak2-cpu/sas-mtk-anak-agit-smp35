import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { OptionKey, Question } from '../types/assessment';
import { QuestionEvaluation } from '../utils/scoring';
import { MathText } from './MathText';
import { MathDiagram } from './MathDiagram';
import { NarratorBar } from './NarratorBar';
import { MatchingInteraction } from './MatchingInteraction';
import { ExplanationPanel } from './ExplanationPanel';

interface QuestionCardProps {
  question: Question;
  selectedPG?: OptionKey;
  selectedMatching: Record<string, string>;
  submitted: boolean;
  evaluation?: QuestionEvaluation;
  explanationOpen: boolean;
  onSelectPG: (option: OptionKey) => void;
  onUpdateMatching: (promptId: string, optionId: string | null) => void;
  onToggleExplanation: () => void;
}

const PG_KEYS: OptionKey[] = ['A', 'B', 'C', 'D'];

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedPG,
  selectedMatching,
  submitted,
  evaluation,
  explanationOpen,
  onSelectPG,
  onUpdateMatching,
  onToggleExplanation,
}) => {
  return (
    <article className="max-w-5xl mx-auto px-3 sm:px-6 pt-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-7">
        {/* Clean unboxed metadata header */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-100">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-600">
            <span className="font-mono-tabular font-bold text-[#0F2933]">
              Soal {question.nomor}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-teal-800">{question.bab}</span>
            <span aria-hidden="true">·</span>
            <span>{question.bentukSoal === 'pg' ? 'Pilihan Ganda' : 'Menjodohkan'}</span>
          </div>

          {submitted && evaluation && (
            <div className="text-xs font-semibold">
              {evaluation.status === 'correct' && (
                <span className="inline-flex items-center gap-1 text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    Benar (+{evaluation.earnedPoints}/{evaluation.maxPoints} poin)
                  </span>
                </span>
              )}
              {evaluation.status === 'partial' && (
                <span className="inline-flex items-center gap-1 text-amber-700">
                  <span>
                    Sebagian Benar (+{evaluation.earnedPoints}/{evaluation.maxPoints} poin)
                  </span>
                </span>
              )}
              {evaluation.status === 'incorrect' && (
                <span className="inline-flex items-center gap-1 text-rose-700">
                  <XCircle className="w-4 h-4" />
                  <span>
                    Salah (0/{evaluation.maxPoints} poin)
                  </span>
                </span>
              )}
              {evaluation.status === 'unanswered' && (
                <span className="text-slate-500">
                  Tidak Dijawab (0/{evaluation.maxPoints} poin)
                </span>
              )}
            </div>
          )}
        </div>

        <p className="text-xs text-slate-500 mb-4">Indikator: {question.indikator}</p>

        {/* Narrator Bar — Bimbingan Mr Jo (placed above stimulus) */}
        <NarratorBar question={question} submitted={submitted} />

        {/* Stimulus Text */}
        <div className="text-[15px] sm:text-base text-[#0F2933] leading-relaxed mb-4">
          <MathText text={question.stimulusTeks} />
        </div>

        {/* Visual Stimulus Diagram (if applicable) */}
        {question.diagram && <MathDiagram spec={question.diagram} />}

        {/* Main Question Prompt */}
        <h2 className="text-[15px] sm:text-[17px] font-semibold text-[#0F2933] leading-relaxed mt-4 mb-4">
          <MathText text={question.pertanyaan} />
        </h2>

        {/* Answer Area */}
        {question.bentukSoal === 'pg' ? (
          <div className="space-y-2.5" role="radiogroup" aria-label={`Pilihan soal ${question.nomor}`}>
            {PG_KEYS.map((key) => {
              const isSelected = selectedPG === key;
              const isCorrectOption = question.kunciJawaban === key;

              let buttonStyle =
                'border-slate-200 bg-white hover:border-teal-500 hover:bg-teal-50/30 text-[#0F2933]';
              let badgeStyle = 'bg-slate-100 text-[#0F2933] border-slate-200';
              let statusText: string | null = null;

              if (submitted) {
                if (isCorrectOption) {
                  buttonStyle = 'border-emerald-500 bg-emerald-50/70 text-emerald-950';
                  badgeStyle = 'bg-emerald-600 text-white border-emerald-700';
                  statusText = isSelected ? 'Jawaban Anda (Benar)' : 'Kunci Jawaban';
                } else if (isSelected && !isCorrectOption) {
                  buttonStyle = 'border-rose-400 bg-rose-50/70 text-rose-950';
                  badgeStyle = 'bg-rose-600 text-white border-rose-700';
                  statusText = 'Jawaban Anda (Salah)';
                } else {
                  buttonStyle = 'border-slate-200 bg-slate-50/50 text-slate-600';
                  badgeStyle = 'bg-slate-100 text-slate-500 border-slate-200';
                }
              } else if (isSelected) {
                buttonStyle =
                  'border-teal-700 bg-teal-50/70 text-[#0F2933] ring-1 ring-teal-700';
                badgeStyle = 'bg-teal-700 text-white border-teal-800';
                statusText = 'Dipilih';
              }

              return (
                <button
                  key={key}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={submitted}
                  onClick={() => onSelectPG(key)}
                  className={`w-full min-h-[50px] text-left rounded-xl border px-4 py-3 flex items-center justify-between gap-3 transition-colors ${
                    submitted ? 'cursor-default' : 'cursor-pointer'
                  } ${buttonStyle}`}
                >
                  <span className="flex items-start gap-3 min-w-0">
                    <span
                      className={`font-mono-tabular text-xs font-bold w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 ${badgeStyle}`}
                    >
                      {key}
                    </span>
                    <span className="text-sm sm:text-[15px] leading-relaxed pt-0.5">
                      <MathText text={question.pilihan[key]} />
                    </span>
                  </span>

                  {statusText && (
                    <span className="text-xs font-semibold shrink-0 whitespace-nowrap">
                      {statusText}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ) : (
          <MatchingInteraction
            question={question}
            userPairs={selectedMatching}
            submitted={submitted}
            onUpdatePair={onUpdateMatching}
          />
        )}

        {/* Explanation Panel (ONLY rendered after submission) */}
        {submitted && (
          <ExplanationPanel
            nomor={question.nomor}
            pembahasan={question.pembahasan}
            isOpen={explanationOpen}
            onToggle={onToggleExplanation}
          />
        )}
      </div>

      {/* Mandatory long empty safe area at bottom of page (zero buttons, links, or text) */}
      <div aria-hidden="true" className="min-h-[45vh] w-full pointer-events-none select-none" />
    </article>
  );
};
