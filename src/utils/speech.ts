import { OptionKey, Question } from '../types/assessment';

export function verbalizeMathText(input: string): string {
  let text = input;

  // Strip LaTeX delimiters
  text = text.replace(/\$\$/g, ' ').replace(/\$/g, ' ');

  // Convert common LaTeX commands to spoken Indonesian
  text = text.replace(/\\text\{([^}]*)\}/g, '$1');
  text = text.replace(/\\overline\{([^}]*)\}/g, 'bilangan $1');
  text = text.replace(/\\triangle\s*([A-Z'′]+)/g, 'segitiga $1');
  text = text.replace(/\\angle\s*([A-Z]+)/g, 'sudut $1');
  text = text.replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '$1 per $2');
  text = text.replace(/\\binom\{([^}]*)\}\{([^}]*)\}/g, 'vektor $1 dan $2');
  text = text.replace(/\\sqrt\{([^}]*)\}/g, 'akar dari $1');
  text = text.replace(/\\begin\{pmatrix\}([\s\S]*?)\\end\{pmatrix\}/g, (_, inner: string) => {
    const cleaned = inner.replace(/\\\\/g, ' dan ').replace(/&/g, ' ');
    return `vektor ${cleaned}`;
  });
  text = text.replace(/\\begin\{cases\}([\s\S]*?)\\end\{cases\}/g, (_, inner: string) =>
    inner.replace(/\\\\/g, ', dan '),
  );
  text = text.replace(/\\lfloor\s*([^\\]*?)\\rfloor/g, 'pembulatan ke bawah dari $1');
  text = text.replace(/\\left\(|\\right\)/g, ' ');
  text = text.replace(/\\left\[|\\right\]/g, ' ');
  text = text.replace(/\\pi/g, 'pi');
  text = text.replace(/\\times/g, ' kali ');
  text = text.replace(/\\cdot/g, ' kali ');
  text = text.replace(/\\div/g, ' dibagi ');
  text = text.replace(/\\pm/g, ' plus minus ');
  text = text.replace(/\\neq/g, ' tidak sama dengan ');
  text = text.replace(/\\approx/g, ' kira-kira sama dengan ');
  text = text.replace(/\\implies/g, ' sehingga ');
  text = text.replace(/\\iff/g, ' ekuivalen dengan ');
  text = text.replace(/\\leftrightarrow/g, ' berhadapan dengan ');
  text = text.replace(/\\rightarrow/g, ' menjadi ');
  text = text.replace(/\\perp/g, ' tegak lurus ');
  text = text.replace(/\\in/g, ' anggota ');
  text = text.replace(/\\mathbb\{R\}/g, 'bilangan real');
  text = text.replace(/\\le/g, ' kurang dari atau sama dengan ');
  text = text.replace(/\\ge/g, ' lebih dari atau sama dengan ');
  text = text.replace(/\\Delta/g, 'delta');
  text = text.replace(/\\theta/g, 'teta');
  text = text.replace(/\\;/g, ' ');
  text = text.replace(/\\,/g, ' ');
  text = text.replace(/\\quad/g, ' ');
  text = text.replace(/\\qquad/g, ' ');
  text = text.replace(/\\_/g, ' ');

  // Powers and degrees
  text = text.replace(/\^\\circ/g, ' derajat');
  text = text.replace(/°/g, ' derajat');
  text = text.replace(/\^2/g, ' kuadrat');
  text = text.replace(/²/g, ' kuadrat');
  text = text.replace(/\^3/g, ' pangkat tiga');
  text = text.replace(/³/g, ' pangkat tiga');
  text = text.replace(/\^\{([^}]*)\}/g, ' pangkat $1');

  // Subscripts like L_{\text{alas}} or g_1
  text = text.replace(/_\{([^}]*)\}/g, ' $1');
  text = text.replace(/_([a-zA-Z0-9])/g, ' $1');

  // Unicode math symbols
  text = text.replace(/π/g, 'pi');
  text = text.replace(/√/g, 'akar ');
  text = text.replace(/×/g, ' kali ');
  text = text.replace(/÷/g, ' dibagi ');
  text = text.replace(/→/g, ' menjadi ');
  text = text.replace(/↔/g, ' berhadapan dengan ');
  text = text.replace(/△/g, 'segitiga ');
  text = text.replace(/′/g, ' aksen');
  text = text.replace(/([A-Z])'/g, '$1 aksen');

  // Coordinate pairs like (x, y) or (4, -3)
  text = text.replace(
    /\(\s*([^(),]+?)\s*,\s*([^(),]+?)\s*\)/g,
    (_, a: string, b: string) => `pasangan koordinat ${a.trim()} koma ${b.trim()}`,
  );

  // Units
  text = text.replace(/\bcm kuadrat\b/gi, 'sentimeter persegi');
  text = text.replace(/\bcm pangkat tiga\b/gi, 'sentimeter kubik');
  text = text.replace(/\bcm\b/g, 'sentimeter');
  text = text.replace(/\bdm\b/g, 'desimeter');
  text = text.replace(/\bRp\s*/g, 'rupiah ');

  // Clean stray braces/backslashes and collapse spaces
  text = text.replace(/[{}]/g, ' ');
  text = text.replace(/\\/g, ' ');
  text = text.replace(/\s+/g, ' ').trim();

  return text;
}

export function buildQuestionSpeechScript(q: Question): string {
  const parts: string[] = [];
  parts.push(`Bimbingan Mr Jo. Soal nomor ${q.nomor}, materi ${q.bab}.`);
  parts.push(verbalizeMathText(q.stimulusTeks));
  parts.push(verbalizeMathText(q.pertanyaan));

  if (q.bentukSoal === 'pg') {
    const keys: OptionKey[] = ['A', 'B', 'C', 'D'];
    for (const key of keys) {
      parts.push(`Pilihan ${key}: ${verbalizeMathText(q.pilihan[key])}.`);
    }
  } else {
    parts.push('Pernyataan pada kolom kiri yang harus dipasangkan:');
    for (const p of q.prompts) {
      parts.push(`Nomor ${p.label}: ${verbalizeMathText(p.teks)}.`);
    }
    parts.push('Pilihan pasangan jawaban pada kolom kanan:');
    for (const o of q.options) {
      parts.push(`Huruf ${o.id}: ${verbalizeMathText(o.teks)}.`);
    }
  }

  return parts.join(' ');
}

export type SpeechStatus = 'idle' | 'playing' | 'paused';

export function isSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'
  );
}

export function selectPreferredIndonesianVoice(
  voices: SpeechSynthesisVoice[],
): SpeechSynthesisVoice | null {
  if (!voices || voices.length === 0) return null;
  const idVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('id'));
  if (idVoices.length === 0) return null;

  // Prefer male-sounding Indonesian voice labels when exposed by OS/browser
  const maleKeywords = ['ardi', 'male', 'pria', 'budi', 'joko', 'rizky', 'andra', 'man'];
  const preferredMale = idVoices.find((v) =>
    maleKeywords.some((kw) => v.name.toLowerCase().includes(kw)),
  );
  if (preferredMale) return preferredMale;

  return idVoices[0];
}
