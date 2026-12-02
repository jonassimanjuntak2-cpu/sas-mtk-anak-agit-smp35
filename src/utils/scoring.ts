import {
  BabType,
  MatchingQuestion,
  OptionKey,
  PGQuestion,
  Question,
  StudentSession,
} from '../types/assessment';

export type ItemStatus = 'correct' | 'partial' | 'incorrect' | 'unanswered';

export interface QuestionEvaluation {
  nomor: number;
  bab: BabType;
  bentukSoal: 'pg' | 'matching';
  earnedPoints: number;
  maxPoints: number;
  status: ItemStatus;
  matchedCorrectCount?: number;
  totalPairs?: number;
}

export interface TopicAnalysis {
  bab: BabType;
  totalQuestions: number;
  correctCount: number;
  earnedPoints: number;
  maxPoints: number;
  percentage: number;
  level: 'Sangat Baik' | 'Baik' | 'Perlu Penguatan';
}

export interface AssessmentEvaluation {
  totalScore: number;
  maxScore: number;
  percentage: number;
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  itemResults: Record<number, QuestionEvaluation>;
  topicBreakdown: TopicAnalysis[];
  strengths: string[];
  areasToReview: string[];
}

export const PG_POINTS = 2;
export const MATCHING_PAIR_POINTS = 1;

export function isQuestionAnswered(
  q: Question,
  pgAnswers: Record<number, OptionKey>,
  matchingAnswers: Record<number, Record<string, string>>,
): boolean {
  if (q.bentukSoal === 'pg') {
    return Boolean(pgAnswers[q.nomor]);
  }
  const pairs = matchingAnswers[q.nomor];
  if (!pairs) return false;
  return q.prompts.every((p) => Boolean(pairs[p.id]));
}

export function hasPartialAnswer(
  q: Question,
  pgAnswers: Record<number, OptionKey>,
  matchingAnswers: Record<number, Record<string, string>>,
): boolean {
  if (q.bentukSoal === 'pg') {
    return Boolean(pgAnswers[q.nomor]);
  }
  const pairs = matchingAnswers[q.nomor];
  if (!pairs) return false;
  return Object.keys(pairs).some((k) => Boolean(pairs[k]));
}

export function countCompletedQuestions(
  questions: Question[],
  pgAnswers: Record<number, OptionKey>,
  matchingAnswers: Record<number, Record<string, string>>,
): number {
  return questions.filter((q) => isQuestionAnswered(q, pgAnswers, matchingAnswers)).length;
}

function evaluatePG(q: PGQuestion, selected?: OptionKey): QuestionEvaluation {
  if (!selected) {
    return {
      nomor: q.nomor,
      bab: q.bab,
      bentukSoal: 'pg',
      earnedPoints: 0,
      maxPoints: PG_POINTS,
      status: 'unanswered',
    };
  }
  const isCorrect = selected === q.kunciJawaban;
  return {
    nomor: q.nomor,
    bab: q.bab,
    bentukSoal: 'pg',
    earnedPoints: isCorrect ? PG_POINTS : 0,
    maxPoints: PG_POINTS,
    status: isCorrect ? 'correct' : 'incorrect',
  };
}

function evaluateMatching(
  q: MatchingQuestion,
  userPairs?: Record<string, string>,
): QuestionEvaluation {
  const totalPairs = q.prompts.length;
  const maxPoints = totalPairs * MATCHING_PAIR_POINTS;
  if (!userPairs || Object.keys(userPairs).filter((k) => Boolean(userPairs[k])).length === 0) {
    return {
      nomor: q.nomor,
      bab: q.bab,
      bentukSoal: 'matching',
      earnedPoints: 0,
      maxPoints,
      status: 'unanswered',
      matchedCorrectCount: 0,
      totalPairs,
    };
  }

  let matchedCorrectCount = 0;
  for (const prompt of q.prompts) {
    if (userPairs[prompt.id] && userPairs[prompt.id] === q.kunciJawaban[prompt.id]) {
      matchedCorrectCount += 1;
    }
  }

  const earnedPoints = matchedCorrectCount * MATCHING_PAIR_POINTS;
  const status: ItemStatus =
    matchedCorrectCount === totalPairs
      ? 'correct'
      : matchedCorrectCount > 0
        ? 'partial'
        : 'incorrect';

  return {
    nomor: q.nomor,
    bab: q.bab,
    bentukSoal: 'matching',
    earnedPoints,
    maxPoints,
    status,
    matchedCorrectCount,
    totalPairs,
  };
}

export function evaluateAssessment(
  questions: Question[],
  session: Pick<StudentSession, 'pgAnswers' | 'matchingAnswers'>,
): AssessmentEvaluation {
  const itemResults: Record<number, QuestionEvaluation> = {};
  let totalScore = 0;
  let maxScore = 0;
  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;

  const topicsOrder: BabType[] = ['SPLDV', 'Bangun Ruang', 'Transformasi Geometri'];
  const topicAccum: Record<
    BabType,
    { totalQuestions: number; correctCount: number; earnedPoints: number; maxPoints: number }
  > = {
    SPLDV: { totalQuestions: 0, correctCount: 0, earnedPoints: 0, maxPoints: 0 },
    'Bangun Ruang': { totalQuestions: 0, correctCount: 0, earnedPoints: 0, maxPoints: 0 },
    'Transformasi Geometri': { totalQuestions: 0, correctCount: 0, earnedPoints: 0, maxPoints: 0 },
  };

  for (const q of questions) {
    const res =
      q.bentukSoal === 'pg'
        ? evaluatePG(q, session.pgAnswers[q.nomor])
        : evaluateMatching(q, session.matchingAnswers[q.nomor]);

    itemResults[q.nomor] = res;
    totalScore += res.earnedPoints;
    maxScore += res.maxPoints;

    if (res.status === 'correct') {
      correctCount += 1;
    } else if (res.status === 'unanswered') {
      unansweredCount += 1;
    } else {
      incorrectCount += 1;
    }

    const acc = topicAccum[q.bab];
    acc.totalQuestions += 1;
    acc.earnedPoints += res.earnedPoints;
    acc.maxPoints += res.maxPoints;
    if (res.status === 'correct') {
      acc.correctCount += 1;
    }
  }

  const percentage = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;

  const topicBreakdown: TopicAnalysis[] = topicsOrder.map((bab) => {
    const acc = topicAccum[bab];
    const pct = acc.maxPoints > 0 ? Math.round((acc.earnedPoints / acc.maxPoints) * 100) : 0;
    const level: TopicAnalysis['level'] =
      pct >= 80 ? 'Sangat Baik' : pct >= 60 ? 'Baik' : 'Perlu Penguatan';
    return {
      bab,
      totalQuestions: acc.totalQuestions,
      correctCount: acc.correctCount,
      earnedPoints: acc.earnedPoints,
      maxPoints: acc.maxPoints,
      percentage: pct,
      level,
    };
  });

  const strengths: string[] = [];
  const areasToReview: string[] = [];

  for (const topic of topicBreakdown) {
    if (topic.percentage >= 75) {
      strengths.push(
        `Penguasaan materi ${topic.bab} sudah kuat (${topic.percentage}% dari bobot materi).`,
      );
    } else {
      areasToReview.push(
        `Perlu latihan lanjutan pada materi ${topic.bab} (capaian saat ini ${topic.percentage}%).`,
      );
    }
  }

  if (strengths.length === 0) {
    const best = [...topicBreakdown].sort((a, b) => b.percentage - a.percentage)[0];
    strengths.push(
      `Capaian tertinggi sementara berada pada materi ${best.bab} (${best.percentage}%). Terus tingkatkan ketelitian pada langkah perhitungan.`,
    );
  }

  if (areasToReview.length === 0) {
    areasToReview.push(
      'Seluruh tiga materi utama sudah mencapai ketuntasan di atas 75%. Pertahankan ketelitian pada soal penalaran bertahap dan tanda aljabar.',
    );
  }

  return {
    totalScore,
    maxScore,
    percentage,
    totalQuestions: questions.length,
    correctCount,
    incorrectCount,
    unansweredCount,
    itemResults,
    topicBreakdown,
    strengths,
    areasToReview,
  };
}
