import React, { useState } from 'react';
import { X, CheckCircle2, AlertCircle } from 'lucide-react';
import { MatchingQuestion } from '../types/assessment';
import { MathText } from './MathText';

interface MatchingInteractionProps {
  question: MatchingQuestion;
  userPairs: Record<string, string>;
  submitted: boolean;
  onUpdatePair: (promptId: string, optionId: string | null) => void;
}

export const MatchingInteraction: React.FC<MatchingInteractionProps> = ({
  question,
  userPairs,
  submitted,
  onUpdatePair,
}) => {
  const [selectedPromptId, setSelectedPromptId] = useState<string | null>(null);
  const [dragOptionId, setDragOptionId] = useState<string | null>(null);

  const usedOptionIds = new Set(
    Object.values(userPairs).filter((v): v is string => Boolean(v)),
  );

  const handlePromptClick = (promptId: string) => {
    if (submitted) return;
    setSelectedPromptId((prev) => (prev === promptId ? null : promptId));
  };

  const handleOptionClick = (optionId: string) => {
    if (submitted) return;
    if (selectedPromptId) {
      // If this option is already assigned to another prompt, reassign cleanly
      for (const p of question.prompts) {
        if (p.id !== selectedPromptId && userPairs[p.id] === optionId) {
          onUpdatePair(p.id, null);
        }
      }
      onUpdatePair(selectedPromptId, optionId);
      // Auto-advance selection to next unpaired prompt if any
      const nextUnpaired = question.prompts.find(
        (p) => p.id !== selectedPromptId && !userPairs[p.id],
      );
      setSelectedPromptId(nextUnpaired ? nextUnpaired.id : null);
    }
  };

  const handleDropOnPrompt = (promptId: string, e: React.DragEvent) => {
    e.preventDefault();
    if (submitted) return;
    const droppedOptId = e.dataTransfer.getData('text/plain') || dragOptionId;
    if (!droppedOptId) return;

    for (const p of question.prompts) {
      if (p.id !== promptId && userPairs[p.id] === droppedOptId) {
        onUpdatePair(p.id, null);
      }
    }
    onUpdatePair(promptId, droppedOptId);
    setDragOptionId(null);
    setSelectedPromptId(null);
  };

  return (
    <div className="mt-4">
      {!submitted && (
        <p className="text-xs sm:text-sm text-slate-600 mb-3">
          Cara menjawab: sentuh/klik satu pernyataan di kolom kiri lalu pilih pasangan jawabannya di
          kolom kanan, atau seret (drag-and-drop) kartu jawaban ke pernyataan yang sesuai.
        </p>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left column: 4 prompts */}
        <div className="lg:col-span-7 space-y-2.5">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">
            Kolom Pernyataan (1–4)
          </div>
          {question.prompts.map((prompt) => {
            const assignedId = userPairs[prompt.id];
            const assignedOption = question.options.find((o) => o.id === assignedId);
            const isSelected = selectedPromptId === prompt.id;
            const correctId = question.kunciJawaban[prompt.id];
            const isCorrect = submitted && assignedId === correctId;
            const isWrong = submitted && assignedId !== correctId;

            let cardClasses =
              'border-slate-200 bg-white hover:border-teal-400';
            if (submitted) {
              cardClasses = isCorrect
                ? 'border-emerald-500 bg-emerald-50/50'
                : 'border-rose-300 bg-rose-50/40';
            } else if (isSelected) {
              cardClasses = 'border-teal-600 bg-teal-50/60 ring-2 ring-teal-600/20';
            } else if (assignedOption) {
              cardClasses = 'border-teal-500 bg-teal-50/30';
            }

            return (
              <div
                key={prompt.id}
                onDragOver={(e) => {
                  if (!submitted) e.preventDefault();
                }}
                onDrop={(e) => handleDropOnPrompt(prompt.id, e)}
                className={`rounded-xl border p-3.5 transition-colors ${cardClasses}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <button
                    type="button"
                    disabled={submitted}
                    onClick={() => handlePromptClick(prompt.id)}
                    className="text-left flex-1 min-w-0 flex items-start gap-2.5 cursor-pointer disabled:cursor-default"
                  >
                    <span className="font-mono-tabular text-xs font-bold w-6 h-6 rounded-md bg-slate-100 text-[#0F2933] flex items-center justify-center shrink-0 mt-0.5">
                      {prompt.label}
                    </span>
                    <span className="text-sm sm:text-[15px] text-[#0F2933] leading-relaxed">
                      <MathText text={prompt.teks} />
                    </span>
                  </button>

                  {/* Assigned slot */}
                  <div className="shrink-0 flex items-center gap-1.5">
                    {assignedOption ? (
                      <div className="flex items-center gap-1.5 rounded-lg border border-teal-600 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0F2933]">
                        <span className="font-mono-tabular text-teal-700">{assignedOption.id}.</span>
                        <span>
                          <MathText text={assignedOption.teks} />
                        </span>
                        {!submitted && (
                          <button
                            type="button"
                            onClick={() => onUpdatePair(prompt.id, null)}
                            aria-label={`Hapus pasangan nomor ${prompt.label}`}
                            className="ml-1 p-0.5 rounded text-slate-400 hover:text-rose-600 cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    ) : (
                      <button
                        type="button"
                        disabled={submitted}
                        onClick={() => handlePromptClick(prompt.id)}
                        className={`rounded-lg border border-dashed px-2.5 py-1.5 text-xs font-medium cursor-pointer disabled:cursor-default ${
                          isSelected
                            ? 'border-teal-600 text-teal-800 bg-white'
                            : 'border-slate-300 text-slate-400 bg-slate-50/70'
                        }`}
                      >
                        {isSelected ? 'Pilih di kanan →' : 'Belum dipasangkan'}
                      </button>
                    )}
                  </div>
                </div>

                {submitted && (
                  <div className="mt-2 pt-2 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-2 text-xs">
                    {isCorrect ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Pasangan Benar</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-semibold text-rose-700">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>
                          {assignedId ? 'Pasangan Salah' : 'Tidak Dijawab'} · Kunci:{' '}
                          <strong className="font-mono-tabular">{correctId}</strong> (
                          <MathText
                            text={
                              question.options.find((o) => o.id === correctId)?.teks ?? ''
                            }
                          />
                          )
                        </span>
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right column: 6 candidate options (4 targets + 2 distractors) */}
        <div className="lg:col-span-5 space-y-2">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">
            Pilihan Pasangan (A–F · Termasuk Pengecoh)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
            {question.options.map((opt) => {
              const isUsed = usedOptionIds.has(opt.id);
              const canClick = !submitted && Boolean(selectedPromptId);

              return (
                <button
                  key={opt.id}
                  type="button"
                  draggable={!submitted}
                  disabled={submitted}
                  onDragStart={(e) => {
                    setDragOptionId(opt.id);
                    e.dataTransfer.setData('text/plain', opt.id);
                  }}
                  onDragEnd={() => setDragOptionId(null)}
                  onClick={() => handleOptionClick(opt.id)}
                  className={`w-full min-h-[44px] text-left rounded-xl border px-3.5 py-2.5 flex items-center justify-between gap-2 transition-colors ${
                    submitted
                      ? 'border-slate-200 bg-slate-50 text-slate-700 cursor-default'
                      : canClick
                        ? 'border-teal-500 bg-white hover:bg-teal-50 text-[#0F2933] cursor-pointer shadow-xs'
                        : isUsed
                          ? 'border-teal-200 bg-teal-50/40 text-slate-600 cursor-grab'
                          : 'border-slate-200 bg-white hover:border-slate-300 text-[#0F2933] cursor-grab'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span className="font-mono-tabular text-xs font-bold w-6 h-6 rounded-md bg-teal-50 border border-teal-200 text-teal-800 flex items-center justify-center shrink-0">
                      {opt.id}
                    </span>
                    <span className="text-sm font-medium text-[#0F2933]">
                      <MathText text={opt.teks} />
                    </span>
                  </span>
                  {isUsed && (
                    <span className="text-[11px] font-medium text-teal-700 shrink-0">
                      Terpasang
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
