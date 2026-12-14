import { ArrowRight, Plus, RotateCcw } from 'lucide-react';
import { ALL_EXAMS } from '../../data/exams';
import { ExamAttempt, ExamDraft, ExamId } from '../../types';
import { countCaseStepsAnswered } from '../../utils/grading';

interface ExamsDashboardProps {
  attempts: Record<string, ExamAttempt>;
  drafts: Record<string, ExamDraft>;
  onStartExam: (examId: ExamId) => void;
  onViewResults: (examId: ExamId) => void;
  onResetExam: (examId: ExamId) => void;
}

export function ExamsDashboard({
  attempts,
  drafts,
  onStartExam,
  onViewResults,
  onResetExam,
}: ExamsDashboardProps) {
  const completedAttempts = ALL_EXAMS.map((e) => attempts[e.id]).filter(
    (a): a is ExamAttempt => Boolean(a)
  );
  const completedCount = completedAttempts.length;
  const avgScore =
    completedCount > 0
      ? Math.round(
          completedAttempts.reduce((acc, a) => acc + a.totalScore, 0) / completedCount
        )
      : null;
  const bestScore =
    completedCount > 0 ? Math.max(...completedAttempts.map((a) => a.totalScore)) : null;

  const nextUnfinished =
    ALL_EXAMS.find((e) => !attempts[e.id]) ?? ALL_EXAMS[0];

  return (
    <div className="space-y-6 pb-20">
      {/* Header Row (DevTrack Reference Screenshot 1) */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white">
          Mock Exams
        </h1>
        <button
          type="button"
          onClick={() => onStartExam(nextUnfinished.id)}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-4 py-2 text-xs font-medium text-white transition hover:bg-neutral-800 dark:bg-white dark:text-[#111111] dark:hover:bg-neutral-200 cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Start {nextUnfinished.code}</span>
        </button>
      </div>

      {/* 2 KPI Summary Cards (DevTrack Reference Screenshot 1) */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-[#141414]">
          <div className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
            Completed Exams
          </div>
          <div className="mt-2 font-mono text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
            {completedCount}
          </div>
          <div className="mt-1 font-mono text-xs text-neutral-400">
            {completedCount} / 5 mock exams · 100 pts each
          </div>
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-[#141414]">
          <div className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
            Average Score
          </div>
          <div className="mt-2 font-mono text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
            {avgScore !== null ? `${avgScore}%` : '--'}
          </div>
          <div className="mt-1 font-mono text-xs text-neutral-400">
            {bestScore !== null ? `best score: ${bestScore}/100` : '40 pts MCQ + 60 pts Hypothesis Cases'}
          </div>
        </div>
      </div>

      {/* Exams Table Card (DevTrack Reference Screenshot 1) */}
      <div className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-[#141414]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-semibold text-neutral-900 dark:text-white">
            Mock Exams (5 × 100 pts)
          </h2>
          <button
            type="button"
            onClick={() => onStartExam(nextUnfinished.id)}
            className="rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-medium text-neutral-700 transition hover:bg-neutral-50 dark:border-neutral-700 dark:bg-[#141414] dark:text-neutral-200 dark:hover:bg-neutral-800 cursor-pointer"
          >
            Resume / New Attempt
          </button>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="border-b border-neutral-200 bg-neutral-100/70 text-[11px] font-medium text-neutral-500 dark:border-neutral-800 dark:bg-neutral-900/70 dark:text-neutral-400">
                <th className="rounded-l-lg px-4 py-2.5">Exam</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="px-4 py-2.5">Progress</th>
                <th className="px-4 py-2.5">Score</th>
                <th className="rounded-r-lg px-4 py-2.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800/70">
              {ALL_EXAMS.map((exam) => {
                const attempt = attempts[exam.id];
                const draft = drafts[exam.id];
                const draftProgress = draft
                  ? countCaseStepsAnswered(exam, draft.mcqAnswers, draft.caseAnswers)
                  : null;

                const pct = attempt
                  ? 100
                  : draftProgress
                  ? Math.round((draftProgress.answered / draftProgress.total) * 100)
                  : 0;

                const statusLabel = attempt
                  ? 'Completed'
                  : draftProgress && draftProgress.answered > 0
                  ? 'In Progress'
                  : 'Not Started';

                return (
                  <tr
                    key={exam.id}
                    className="group transition hover:bg-neutral-50/70 dark:hover:bg-neutral-900/30"
                  >
                    <td className="px-4 py-4">
                      <div className="flex items-start gap-3.5">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#111111] font-mono text-xs font-semibold text-white dark:bg-white dark:text-[#111111]">
                          {exam.code}
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-semibold text-neutral-900 dark:text-white">
                              {exam.title}
                            </span>
                            <span className="font-mono text-[11px] text-neutral-400">
                              100 pts · {exam.durationMinutes}m
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
                            {exam.subtitle}
                          </p>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {exam.focusTags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-md border border-neutral-200 bg-neutral-50 px-2 py-0.5 font-mono text-[10px] text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4 align-middle">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-neutral-700 dark:text-neutral-300">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            attempt
                              ? 'bg-emerald-500'
                              : draftProgress && draftProgress.answered > 0
                              ? 'bg-amber-500'
                              : 'bg-neutral-300 dark:bg-neutral-700'
                          }`}
                        />
                        {statusLabel}
                      </span>
                    </td>

                    <td className="px-4 py-4 align-middle">
                      <div className="w-40">
                        <div className="flex items-center justify-between font-mono text-[11px] text-neutral-500">
                          <span>{pct}% complete</span>
                          <span>
                            {attempt
                              ? '40/40 items'
                              : draftProgress
                              ? `${draftProgress.answered}/${draftProgress.total}`
                              : '0/40'}
                          </span>
                        </div>
                        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800">
                          <div
                            className="h-full rounded-full bg-[#111111] transition-all dark:bg-white"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4 align-middle font-mono text-xs">
                      {attempt ? (
                        <span
                          className={`font-semibold ${
                            attempt.totalScore >= 75
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-amber-600 dark:text-amber-400'
                          }`}
                        >
                          {attempt.totalScore}/100
                        </span>
                      ) : (
                        <span className="text-neutral-400">--/100</span>
                      )}
                    </td>

                    <td className="px-4 py-4 text-right align-middle">
                      <div className="inline-flex items-center gap-2">
                        {attempt && (
                          <button
                            type="button"
                            onClick={() => onResetExam(exam.id)}
                            title="Retake exam"
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-900 dark:border-neutral-800 dark:text-neutral-400 dark:hover:bg-neutral-800 cursor-pointer"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            attempt ? onViewResults(exam.id) : onStartExam(exam.id)
                          }
                          title={attempt ? 'View Results' : 'Start Exam'}
                          aria-label={attempt ? `View results for ${exam.code}` : `Start ${exam.code}`}
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 transition hover:border-neutral-400 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-[#141414] dark:text-neutral-200 dark:hover:bg-neutral-800 cursor-pointer"
                        >
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
