import React, { useEffect, useState } from 'react';
import { Volume2, Pause, Play, Square } from 'lucide-react';
import { Question } from '../types/assessment';
import {
  SpeechStatus,
  buildQuestionSpeechScript,
  isSpeechSupported,
  selectPreferredIndonesianVoice,
} from '../utils/speech';

interface NarratorBarProps {
  question: Question;
  submitted: boolean;
}

export const NarratorBar: React.FC<NarratorBarProps> = ({ question, submitted }) => {
  const [status, setStatus] = useState<SpeechStatus>('idle');
  const [activeTarget, setActiveTarget] = useState<'soal' | 'pembahasan' | null>(null);
  const [rate, setRate] = useState<number>(0.95);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const supported = isSpeechSupported();

  useEffect(() => {
    if (!supported) return;

    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices();
      if (list.length > 0) setVoices(list);
    };

    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
    };
  }, [supported]);

  // Stop speech whenever question changes or component unmounts
  useEffect(() => {
    if (supported) {
      window.speechSynthesis.cancel();
    }
    setStatus('idle');
    setActiveTarget(null);
    return () => {
      if (supported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [question.nomor, supported]);

  const speakText = (text: string, target: 'soal' | 'pembahasan') => {
    if (!supported) return;
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'id-ID';
    utterance.rate = rate;
    utterance.pitch = 0.94;

    const preferredVoice = selectPreferredIndonesianVoice(
      voices.length > 0 ? voices : window.speechSynthesis.getVoices(),
    );
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.onend = () => {
      setStatus('idle');
      setActiveTarget(null);
    };
    utterance.onerror = () => {
      setStatus('idle');
      setActiveTarget(null);
    };

    setActiveTarget(target);
    setStatus('playing');
    window.speechSynthesis.speak(utterance);
  };

  const handlePause = () => {
    if (!supported) return;
    window.speechSynthesis.pause();
    setStatus('paused');
  };

  const handleResume = () => {
    if (!supported) return;
    window.speechSynthesis.resume();
    setStatus('playing');
  };

  const handleStop = () => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    setStatus('idle');
    setActiveTarget(null);
  };

  return (
    <div className="rounded-xl border border-teal-200 bg-teal-50/50 px-3.5 py-3 mb-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
        <div className="flex items-center gap-2">
          <Volume2 className="w-4 h-4 text-teal-700 shrink-0" />
          <span className="text-xs font-bold tracking-wide text-[#0F2933]">BIMBINGAN MR JO</span>
          {activeTarget && status !== 'idle' && (
            <span className="text-xs text-teal-700 font-medium">
              · {status === 'paused' ? 'Dijeda' : 'Sedang membacakan'}{' '}
              {activeTarget === 'soal' ? 'soal' : 'pembahasan'}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            disabled={!supported}
            onClick={() => speakText(buildQuestionSpeechScript(question), 'soal')}
            className="min-h-[34px] px-2.5 py-1 rounded-lg border border-teal-700 bg-teal-700 hover:bg-teal-800 disabled:opacity-40 text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
          >
            DENGARKAN SOAL
          </button>

          {submitted && (
            <button
              type="button"
              disabled={!supported}
              onClick={() => speakText(question.pembahasan.narasiPembahasan, 'pembahasan')}
              className="min-h-[34px] px-2.5 py-1 rounded-lg border border-teal-600 bg-white hover:bg-teal-50 disabled:opacity-40 text-teal-800 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              DENGARKAN PEMBAHASAN
            </button>
          )}

          {status === 'playing' && (
            <button
              type="button"
              onClick={handlePause}
              className="min-h-[34px] px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1 cursor-pointer"
            >
              <Pause className="w-3.5 h-3.5" />
              <span>PAUSE</span>
            </button>
          )}

          {status === 'paused' && (
            <button
              type="button"
              onClick={handleResume}
              className="min-h-[34px] px-2.5 py-1 rounded-lg border border-teal-600 bg-white hover:bg-teal-50 text-teal-800 text-xs font-semibold flex items-center gap-1 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>LANJUTKAN</span>
            </button>
          )}

          {status !== 'idle' && (
            <button
              type="button"
              onClick={handleStop}
              className="min-h-[34px] px-2.5 py-1 rounded-lg border border-rose-300 bg-white hover:bg-rose-50 text-rose-700 text-xs font-semibold flex items-center gap-1 cursor-pointer"
            >
              <Square className="w-3 h-3" />
              <span>HENTIKAN</span>
            </button>
          )}

          <label className="flex items-center gap-1 text-xs text-slate-600 ml-1">
            <span>Kecepatan</span>
            <select
              aria-label="Kecepatan suara narator"
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="min-h-[34px] rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-mono-tabular text-[#0F2933]"
            >
              <option value={0.85}>0.85x</option>
              <option value={0.95}>1.0x</option>
              <option value={1.15}>1.15x</option>
            </select>
          </label>
        </div>
      </div>

      {!supported && (
        <p className="mt-2 text-xs text-slate-500">
          Perangkat atau peramban ini tidak mendukung sintesis suara sistem.
        </p>
      )}
    </div>
  );
};
