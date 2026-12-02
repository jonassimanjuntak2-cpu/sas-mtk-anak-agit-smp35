import React, { useState } from 'react';
import { BookOpen, ArrowRight } from 'lucide-react';
import { STUDENT_CLASSES, StudentClass } from '../types/assessment';

interface LoginScreenProps {
  onLogin: (studentName: string, studentClass: StudentClass) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [studentClass, setStudentClass] = useState<StudentClass | ''>('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Nama lengkap murid wajib diisi sebelum memulai latihan.');
      return;
    }
    if (trimmed.length < 3) {
      setError('Masukkan nama lengkap minimal 3 karakter.');
      return;
    }
    if (!studentClass) {
      setError('Silakan pilih kelas Anda terlebih dahulu.');
      return;
    }
    setError('');
    onLogin(trimmed, studentClass);
  };

  return (
    <main className="min-h-screen bg-[#F7FAFA] flex flex-col items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg rounded-2xl bg-white border border-slate-200 shadow-sm p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-11 h-11 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-teal-700">Asesmen Matematika SMP</p>
            <h1 className="text-lg sm:text-xl font-bold text-[#0F2933] leading-snug text-balance">
              Latihan Sumatif Akhir Semester (SAS) Matematika Kelas IX
            </h1>
          </div>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed mb-6">
          Platform latihan terstruktur berisi 40 soal HOTS (30 Pilihan Ganda dan 10 Menjodohkan)
          mencakup materi SPLDV, Bangun Ruang, dan Transformasi Geometri. Progres pengerjaan
          tersimpan otomatis di perangkat Anda.
        </p>

        <div className="grid grid-cols-3 gap-2.5 mb-6 text-center rounded-xl bg-slate-50 border border-slate-200 p-3">
          <div>
            <div className="font-mono-tabular text-base font-bold text-[#0F2933]">40</div>
            <div className="text-xs text-slate-500">Total Soal</div>
          </div>
          <div className="border-x border-slate-200">
            <div className="font-mono-tabular text-base font-bold text-[#0F2933]">3 Bab</div>
            <div className="text-xs text-slate-500">Materi Inti</div>
          </div>
          <div>
            <div className="font-mono-tabular text-base font-bold text-[#0F2933]">100</div>
            <div className="text-xs text-slate-500">Skor Maks</div>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="student-name"
              className="block text-sm font-semibold text-[#0F2933] mb-1.5"
            >
              Nama Lengkap Murid
            </label>
            <input
              id="student-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError('');
              }}
              placeholder="Contoh: Nadia Putri Maharani"
              autoComplete="name"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F2933] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600 transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="student-class"
              className="block text-sm font-semibold text-[#0F2933] mb-1.5"
            >
              Kelas
            </label>
            <select
              id="student-class"
              value={studentClass}
              onChange={(e) => {
                setStudentClass(e.target.value as StudentClass | '');
                if (error) setError('');
              }}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F2933] focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600 transition-colors"
            >
              <option value="">-- Pilih Kelas IX --</option>
              {STUDENT_CLASSES.map((cls) => (
                <option key={cls} value={cls}>
                  {cls}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-800"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full min-h-[46px] rounded-xl bg-teal-700 hover:bg-teal-800 active:bg-teal-900 text-white font-semibold text-sm px-5 py-3 flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <span>MULAI LATIHAN</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </main>
  );
};
