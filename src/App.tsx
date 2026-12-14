import { useCallback, useEffect, useState } from 'react';
import { CheatsheetView } from './components/cheatsheet/CheatsheetView';
import { ExamResults } from './components/exams/ExamResults';
import { ExamRunner } from './components/exams/ExamRunner';
import { ExamsDashboard } from './components/exams/ExamsDashboard';
import { LandingView } from './components/landing/LandingView';
import { FloatingDock } from './components/layout/FloatingDock';
import { TopStatusBar } from './components/layout/TopStatusBar';
import { ReviewerView } from './components/reviewer/ReviewerView';
import { ALL_EXAMS, getExamById } from './data/exams';
import { useLocalStorage } from './hooks/useLocalStorage';
import { AppView, ExamAttempt, ExamDraft, ExamId, ModuleId } from './types';
import { gradeExam } from './utils/grading';

export function App() {
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('qt_theme', 'light');
  const [view, setView] = useState<AppView>('landing');
  const [activeModuleId, setActiveModuleId] = useState<ModuleId>('M1');
  const [activeExamId, setActiveExamId] = useState<ExamId>('E1');

  const [reviewedModules, setReviewedModules] = useLocalStorage<ModuleId[]>(
    'qt_reviewed_modules',
    []
  );
  const [attempts, setAttempts] = useLocalStorage<Record<string, ExamAttempt>>(
    'qt_exam_attempts',
    {}
  );
  const [drafts, setDrafts] = useLocalStorage<Record<string, ExamDraft>>(
    'qt_exam_drafts',
    {}
  );

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleOpenModule = (moduleId: ModuleId) => {
    setActiveModuleId(moduleId);
    setView('reviewer');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleReviewed = (moduleId: ModuleId) => {
    setReviewedModules((prev) =>
      prev.includes(moduleId) ? prev.filter((id) => id !== moduleId) : [...prev, moduleId]
    );
  };

  const handleStartExam = (examId: ExamId) => {
    setActiveExamId(examId);
    setView('runner');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewResults = (examId: ExamId) => {
    setActiveExamId(examId);
    setView('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetExam = (examId: ExamId) => {
    setAttempts((prev) => {
      const next = { ...prev };
      delete next[examId];
      return next;
    });
    setDrafts((prev) => {
      const next = { ...prev };
      delete next[examId];
      return next;
    });
    setActiveExamId(examId);
    setView('runner');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveDraft = useCallback(
    (draft: ExamDraft) => {
      setDrafts((prev) => ({ ...prev, [draft.examId]: draft }));
    },
    [setDrafts]
  );

  const handleSubmitExam = (
    mcqAnswers: Record<string, number>,
    caseAnswers: Record<string, number | string>,
    scratchpads: Record<string, string>,
    elapsedSeconds: number
  ) => {
    const exam = getExamById(activeExamId);
    if (!exam) return;
    const result = gradeExam(exam, mcqAnswers, caseAnswers, scratchpads, elapsedSeconds);
    setAttempts((prev) => ({ ...prev, [exam.id]: result }));
    setDrafts((prev) => {
      const next = { ...prev };
      delete next[exam.id];
      return next;
    });
    setView('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const completedAttempts = ALL_EXAMS.map((e) => attempts[e.id]).filter(
    (a): a is ExamAttempt => Boolean(a)
  );
  const avgScore =
    completedAttempts.length > 0
      ? Math.round(
          completedAttempts.reduce((acc, a) => acc + a.totalScore, 0) /
            completedAttempts.length
        )
      : null;

  if (view === 'landing') {
    return (
      <LandingView
        reviewedModules={reviewedModules}
        attempts={attempts}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigate={(nextView) => {
          setView(nextView);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenModule={handleOpenModule}
      />
    );
  }

  const activeExam = getExamById(activeExamId) ?? ALL_EXAMS[0];
  const activeAttempt = attempts[activeExam.id];

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#111827] dark:bg-[#0A0A0A] dark:text-[#F5F5F5]">
      <FloatingDock
        currentView={view}
        onNavigate={(nextView) => {
          setView(nextView);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:pl-24">
        <TopStatusBar
          reviewedCount={reviewedModules.length}
          completedExamsCount={completedAttempts.length}
          avgScore={avgScore}
          onNavigate={(nextView) => {
            setView(nextView);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />

        {view === 'reviewer' && (
          <ReviewerView
            activeModuleId={activeModuleId}
            onSelectModule={setActiveModuleId}
            reviewedModules={reviewedModules}
            onToggleReviewed={handleToggleReviewed}
            onNavigate={setView}
          />
        )}

        {view === 'cheatsheet' && <CheatsheetView />}

        {view === 'exams' && (
          <ExamsDashboard
            attempts={attempts}
            drafts={drafts}
            onStartExam={handleStartExam}
            onViewResults={handleViewResults}
            onResetExam={handleResetExam}
          />
        )}

        {view === 'runner' && (
          <ExamRunner
            key={activeExam.id}
            exam={activeExam}
            initialDraft={drafts[activeExam.id]}
            onSaveDraft={handleSaveDraft}
            onSubmitExam={handleSubmitExam}
            onBack={() => setView('exams')}
          />
        )}

        {view === 'results' && activeAttempt && (
          <ExamResults
            exam={activeExam}
            attempt={activeAttempt}
            onBackToDashboard={() => setView('exams')}
            onRetake={() => handleResetExam(activeExam.id)}
            onOpenNextExam={handleStartExam}
          />
        )}
      </div>
    </div>
  );
}

export default App;
