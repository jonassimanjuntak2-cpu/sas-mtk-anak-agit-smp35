import { useEffect, useMemo, useState } from 'react';
import { ALL_QUESTIONS } from './data/questions';
import { OptionKey, StudentClass, StudentSession } from './types/assessment';
import { evaluateAssessment } from './utils/scoring';
import { clearSession, createNewSession, loadSession, saveSession } from './utils/storage';
import { LoginScreen } from './components/LoginScreen';
import { TopControlPanel } from './components/TopControlPanel';
import { QuestionCard } from './components/QuestionCard';
import { ResultsDashboard } from './components/ResultsDashboard';

function getInitialSession(): StudentSession | null {
  const saved = loadSession();
  if (saved) return saved;

  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      const demoSession = createNewSession('Siswa Latihan', 'IX-1');
      saveSession(demoSession);
      return demoSession;
    }
  }
  return null;
}

export default function App() {
  const [session, setSession] = useState<StudentSession | null>(() => getInitialSession());
  const [activeIndex, setActiveIndex] = useState<number>(() => {
    const initial = getInitialSession();
    if (!initial) return 0;
    return Math.min(Math.max(initial.lastQuestionIndex, 0), ALL_QUESTIONS.length - 1);
  });
  const [viewMode, setViewMode] = useState<'assessment' | 'results'>(() => {
    const initial = getInitialSession();
    return initial?.submitted ? 'results' : 'assessment';
  });
  const [openExplanations, setOpenExplanations] = useState<Record<number, boolean>>({});

  // Sync every session update cleanly to localStorage
  useEffect(() => {
    if (session) {
      saveSession(session);
    }
  }, [session]);

  const evaluation = useMemo(() => {
    if (!session || !session.submitted) return null;
    return evaluateAssessment(ALL_QUESTIONS, session);
  }, [session]);

  const handleLogin = (studentName: string, studentClass: StudentClass) => {
    const newSession = createNewSession(studentName, studentClass);
    saveSession(newSession);
    setSession(newSession);
    setActiveIndex(0);
    setViewMode('assessment');
    setOpenExplanations({});
  };

  const handleSelectQuestion = (index: number) => {
    const clamped = Math.min(Math.max(index, 0), ALL_QUESTIONS.length - 1);
    setActiveIndex(clamped);
    setSession((prev) => (prev ? { ...prev, lastQuestionIndex: clamped } : prev));
    window.scrollTo(0, 0);
  };

  const handleSelectPG = (questionNumber: number, option: OptionKey) => {
    setSession((prev) => {
      if (!prev || prev.submitted) return prev;
      return {
        ...prev,
        pgAnswers: {
          ...prev.pgAnswers,
          [questionNumber]: option,
        },
        lastQuestionIndex: activeIndex,
      };
    });
  };

  const handleUpdateMatching = (
    questionNumber: number,
    promptId: string,
    optionId: string | null,
  ) => {
    setSession((prev) => {
      if (!prev || prev.submitted) return prev;
      const existing = { ...(prev.matchingAnswers[questionNumber] || {}) };
      if (optionId === null) {
        delete existing[promptId];
      } else {
        existing[promptId] = optionId;
      }
      return {
        ...prev,
        matchingAnswers: {
          ...prev.matchingAnswers,
          [questionNumber]: existing,
        },
        lastQuestionIndex: activeIndex,
      };
    });
  };

  const handleSubmitAssessment = () => {
    setSession((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        submitted: true,
        submittedAt: new Date().toISOString(),
      };
    });
    setViewMode('results');
    window.scrollTo(0, 0);
  };

  const handleResetProgress = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    clearSession();
    setSession(null);
    setActiveIndex(0);
    setViewMode('assessment');
    setOpenExplanations({});
  };

  if (!session) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  const currentQuestion = ALL_QUESTIONS[activeIndex];

  return (
    <div className="min-h-screen bg-[#F7FAFA] text-[#0F2933]">
      <TopControlPanel
        questions={ALL_QUESTIONS}
        session={session}
        activeIndex={activeIndex}
        viewMode={viewMode}
        evaluation={evaluation}
        onSelectQuestion={handleSelectQuestion}
        onPrev={() => handleSelectQuestion(activeIndex - 1)}
        onNext={() => handleSelectQuestion(activeIndex + 1)}
        onSubmitAssessment={handleSubmitAssessment}
        onResetProgress={handleResetProgress}
        onSwitchViewMode={(mode) => {
          setViewMode(mode);
          window.scrollTo(0, 0);
        }}
      />

      <main>
        {session.submitted && viewMode === 'results' && evaluation ? (
          <ResultsDashboard
            questions={ALL_QUESTIONS}
            session={session}
            evaluation={evaluation}
            onReviewQuestion={(idx) => {
              handleSelectQuestion(idx);
              setViewMode('assessment');
            }}
          />
        ) : (
          <QuestionCard
            question={currentQuestion}
            selectedPG={session.pgAnswers[currentQuestion.nomor]}
            selectedMatching={session.matchingAnswers[currentQuestion.nomor] || {}}
            submitted={session.submitted}
            evaluation={evaluation?.itemResults[currentQuestion.nomor]}
            explanationOpen={Boolean(openExplanations[currentQuestion.nomor])}
            onSelectPG={(opt) => handleSelectPG(currentQuestion.nomor, opt)}
            onUpdateMatching={(promptId, optionId) =>
              handleUpdateMatching(currentQuestion.nomor, promptId, optionId)
            }
            onToggleExplanation={() =>
              setOpenExplanations((prev) => ({
                ...prev,
                [currentQuestion.nomor]: !prev[currentQuestion.nomor],
              }))
            }
          />
        )}
      </main>
    </div>
  );
}
