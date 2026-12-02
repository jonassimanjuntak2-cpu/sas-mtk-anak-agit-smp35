import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_QUESTIONS } from '../data/questions';
import { countCompletedQuestions, evaluateAssessment } from './scoring';
import { verbalizeMathText } from './speech';

test('exact 40 questions exist in sequential order 1 to 40 with proper shapes', () => {
  assert.equal(ALL_QUESTIONS.length, 40);
  const numbers = ALL_QUESTIONS.map((q) => q.nomor);
  assert.deepEqual(
    numbers,
    Array.from({ length: 40 }, (_, i) => i + 1),
  );

  for (let i = 0; i < 30; i += 1) {
    const q = ALL_QUESTIONS[i];
    assert.equal(q.bentukSoal, 'pg');
    if (q.bentukSoal === 'pg') {
      assert.deepEqual(Object.keys(q.pilihan).sort(), ['A', 'B', 'C', 'D']);
      assert.ok(['A', 'B', 'C', 'D'].includes(q.kunciJawaban));
    }
  }

  for (let i = 30; i < 40; i += 1) {
    const q = ALL_QUESTIONS[i];
    assert.equal(q.bentukSoal, 'matching');
    if (q.bentukSoal === 'matching') {
      assert.equal(q.prompts.length, 4);
      assert.equal(q.options.length, 6);
      const optionIds = new Set(q.options.map((o) => o.id));
      const mappedValues = Object.values(q.kunciJawaban);
      assert.equal(mappedValues.length, 4);
      // Every mapped target must exist and be unique (no ambiguous double answer)
      assert.equal(new Set(mappedValues).size, 4);
      for (const v of mappedValues) {
        assert.ok(optionIds.has(v));
      }
    }
  }
});

test('every question includes all mandatory explanation fields', () => {
  for (const q of ALL_QUESTIONS) {
    const p = q.pembahasan;
    assert.ok(p.konsepDasar.trim().length > 10);
    assert.ok(p.landasanTeoretis.trim().length > 10);
    assert.ok(p.diketahui.length > 0);
    assert.ok(p.ditanyakan.trim().length > 5);
    assert.ok(p.rumusUtama.trim().length > 3);
    assert.ok(p.penyelesaianSistematis.length >= 2);
    assert.ok(p.substitusiPerhitungan.length >= 1);
    assert.ok(p.kesimpulan.trim().length > 5);
    assert.ok(p.quickReminder.trim().length > 5);
    assert.ok(p.kesalahanUmum.length >= 1);
    assert.ok(p.narasiPembahasan.trim().length > 20);
  }
});

test('scoring awards exactly 100 points for all correct answers and 0 for empty', () => {
  const emptyEval = evaluateAssessment(ALL_QUESTIONS, {
    pgAnswers: {},
    matchingAnswers: {},
  });
  assert.equal(emptyEval.totalScore, 0);
  assert.equal(emptyEval.maxScore, 100);
  assert.equal(emptyEval.unansweredCount, 40);
  assert.equal(emptyEval.correctCount, 0);
  assert.equal(emptyEval.incorrectCount, 0);

  const pgAllCorrect: Record<number, 'A' | 'B' | 'C' | 'D'> = {};
  const matchingAllCorrect: Record<number, Record<string, string>> = {};

  for (const q of ALL_QUESTIONS) {
    if (q.bentukSoal === 'pg') {
      pgAllCorrect[q.nomor] = q.kunciJawaban;
    } else {
      matchingAllCorrect[q.nomor] = { ...q.kunciJawaban };
    }
  }

  const perfectEval = evaluateAssessment(ALL_QUESTIONS, {
    pgAnswers: pgAllCorrect,
    matchingAnswers: matchingAllCorrect,
  });

  assert.equal(perfectEval.totalScore, 100);
  assert.equal(perfectEval.percentage, 100);
  assert.equal(perfectEval.correctCount, 40);
  assert.equal(perfectEval.incorrectCount, 0);
  assert.equal(perfectEval.unansweredCount, 0);
  assert.equal(perfectEval.topicBreakdown.length, 3);
  for (const t of perfectEval.topicBreakdown) {
    assert.equal(t.percentage, 100);
  }
});

test('partial matching credit and completed count work accurately', () => {
  const q31 = ALL_QUESTIONS[30];
  assert.equal(q31.bentukSoal, 'matching');
  if (q31.bentukSoal !== 'matching') return;

  const partialMatching: Record<number, Record<string, string>> = {
    31: {
      p1: q31.kunciJawaban.p1,
      p2: q31.kunciJawaban.p2,
      // p3 & p4 omitted or wrong
      p3: q31.kunciJawaban.p1,
      p4: q31.kunciJawaban.p2,
    },
  };

  assert.equal(countCompletedQuestions(ALL_QUESTIONS, { 1: ALL_QUESTIONS[0].bentukSoal === 'pg' ? ALL_QUESTIONS[0].kunciJawaban : 'A' }, partialMatching), 2);

  const res = evaluateAssessment(ALL_QUESTIONS, {
    pgAnswers: { 1: ALL_QUESTIONS[0].bentukSoal === 'pg' ? ALL_QUESTIONS[0].kunciJawaban : 'A' },
    matchingAnswers: partialMatching,
  });

  // Q1 = 2 pts, Q31 = 2/4 correct pairs = 2 pts => 4 pts total
  assert.equal(res.totalScore, 4);
  assert.equal(res.correctCount, 1);
  assert.equal(res.incorrectCount, 1);
  assert.equal(res.unansweredCount, 38);
});

test('verbalizeMathText converts math notation cleanly to Indonesian speech', () => {
  const spoken = verbalizeMathText('Hitung $x^2 + \\sqrt{9} + \\pi$ dan koordinat $(x, y)$');
  assert.ok(spoken.includes('x kuadrat'));
  assert.ok(spoken.includes('akar dari 9'));
  assert.ok(spoken.includes('pi'));
  assert.ok(spoken.includes('pasangan koordinat x koma y'));
});
