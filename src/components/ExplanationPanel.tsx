import React from 'react';
import { ChevronDown, ChevronUp, BookMarked, AlertTriangle } from 'lucide-react';
import { ExplanationContent } from '../types/assessment';
import { MathText } from './MathText';

interface ExplanationPanelProps {
  nomor: number;
  pembahasan: ExplanationContent;
  isOpen: boolean;
  onToggle: () => void;
}

export const ExplanationPanel: React.FC<ExplanationPanelProps> = ({
  nomor,
  pembahasan,
  isOpen,
  onToggle,
}) => {
  return (
    <section
      aria-label={`Pembahasan Soal Nomor ${nomor}`}
      className="mt-6 border-t border-slate-200 pt-5"
    >
      {/* Toggle button sits strictly ABOVE the explanation content (never below it) */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          className="min-h-[42px] px-4 py-2 rounded-xl border border-teal-700 bg-teal-700 hover:bg-teal-800 text-white text-xs sm:text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer"
        >
          <span>{isOpen ? 'TUTUP PEMBAHASAN' : 'BUKA PEMBAHASAN'}</span>
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        <span className="text-xs text-slate-500">Pembahasan Lengkap Buku Teks</span>
      </div>

      {isOpen && (
        <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 space-y-5">
          <div>
            <h3 className="text-xs font-bold tracking-wide text-teal-800 uppercase mb-1.5">
              1. Konsep Dasar
            </h3>
            <p className="text-sm sm:text-[15px] text-[#0F2933] leading-relaxed">
              <MathText text={pembahasan.konsepDasar} />
            </p>
          </div>

          <div className="border-t border-slate-100 pt-4">
            <h3 className="text-xs font-bold tracking-wide text-teal-800 uppercase mb-1.5">
              2. Landasan Teoretis
            </h3>
            <p className="text-sm sm:text-[15px] text-[#0F2933] leading-relaxed">
              <MathText text={pembahasan.landasanTeoretis} />
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-slate-100 pt-4">
            <div>
              <h3 className="text-xs font-bold tracking-wide text-teal-800 uppercase mb-1.5">
                3. Diketahui
              </h3>
              <ul className="list-disc pl-5 space-y-1 text-sm text-[#0F2933]">
                {pembahasan.diketahui.map((item, idx) => (
                  <li key={idx}>
                    <MathText text={item} />
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold tracking-wide text-teal-800 uppercase mb-1.5">
                4. Ditanyakan
              </h3>
              <p className="text-sm text-[#0F2933] leading-relaxed">
                <MathText text={pembahasan.ditanyakan} />
              </p>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-4">
            <h3 className="text-xs font-bold tracking-wide text-teal-800 uppercase mb-2">
              5. Rumus Utama
            </h3>
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-[#0F2933]">
              <MathText text={pembahasan.rumusUtama} />
            </div>
          </div>

          <div className="border-t border-slate-100 pt-4">
            <h3 className="text-xs font-bold tracking-wide text-teal-800 uppercase mb-2">
              6. Penyelesaian Sistematis
            </h3>
            <ol className="list-decimal pl-5 space-y-2 text-sm sm:text-[15px] text-[#0F2933] leading-relaxed">
              {pembahasan.penyelesaianSistematis.map((step, idx) => (
                <li key={idx}>
                  <MathText text={step} />
                </li>
              ))}
            </ol>
          </div>

          <div className="border-t border-slate-100 pt-4">
            <h3 className="text-xs font-bold tracking-wide text-teal-800 uppercase mb-2">
              7. Substitusi dan Perhitungan
            </h3>
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 space-y-2 text-sm sm:text-[15px] text-[#0F2933]">
              {pembahasan.substitusiPerhitungan.map((line, idx) => (
                <div key={idx} className="leading-relaxed">
                  <MathText text={line} />
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-100 pt-4">
            <h3 className="text-xs font-bold tracking-wide text-teal-800 uppercase mb-1.5">
              8. Kesimpulan
            </h3>
            <p className="text-sm sm:text-[15px] font-semibold text-[#0F2933] leading-relaxed">
              <MathText text={pembahasan.kesimpulan} />
            </p>
          </div>

          <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-4">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-teal-900 uppercase mb-1.5">
              <BookMarked className="w-4 h-4 text-teal-700" />
              <span>9. MATHEMATICS QUICK REMINDER</span>
            </div>
            <p className="text-sm text-teal-950 leading-relaxed">
              <MathText text={pembahasan.quickReminder} />
            </p>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-amber-900 uppercase mb-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-700" />
              <span>10. KESALAHAN YANG SERING TERJADI</span>
            </div>
            <ul className="list-disc pl-5 space-y-1 text-sm text-amber-950 leading-relaxed">
              {pembahasan.kesalahanUmum.map((err, idx) => (
                <li key={idx}>
                  <MathText text={err} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
};
