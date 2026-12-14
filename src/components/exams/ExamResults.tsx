import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { ALL_EXAMS } from '../../data/exams';
import { MODULES } from '../../data/modules';
import { ExamAttempt, ExamId, MockExam } from '../../types';
import {
  formatDuration,
  getScoreVerdict,
  isCaseStepCorrect,
  MODULE_IDS,
  parseNumericAnswer,
} from '../../utils/grading';

interface ExamResultsProps {
  exam: MockExam;
  attempt: ExamAttempt;
  onBackToDashboard: () => void;
  onRetake: () => void;
  onOpenNextExam: (examId: ExamId) => void;
}

type FilterMode = 'all' | 'missed' | 'part1' | 'part2';

export function ExamResults({
  exam,
  attempt,
  onBackToDashboard,
  onRetake,
  onOpenNextExam,
}: ExamResultsProps) {
  const [filter, setFilter] = useState<FilterMode>('all');
  const verdict = getScoreVerdict(attempt.totalScore);

  const currentIdx = ALL_EXAMS.findIndex((e) => e.id === exam.id);
  const nextExam = ALL_EXAMS[currentIdx + 1];

  const showPart1 = filter === 'all' || filter === 'missed' || filter === 'part1';
  const showPart2 = filter === 'all' || filter === 'missed' || filter === 'part2';

  const filteredMcqs = exam.mcqs.filter((q) => {
    if (filter !== 'missed') return true;
    return attempt.mcqAnswers[q.id] !== q.correctIndex;
  });

  const filteredCases = exam.cases.filter((c) => {
    if (filter !== 'missed') return true;
    return c.steps.some((s) => !isCaseStepCorrect(s, attempt.caseAnswers[s.id]));
  });

  return (
    <div className="space-y-6 pb-20">
      {/* Top Action Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToDashboard}
          className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-medium text-neutral-700 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-200 cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Mock Exams</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onRetake}
            className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-4 py-1.5 text-xs font-medium text-neutral-700 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-200 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Retake {exam.code}</span>
          </button>
          {nextExam && (
            <button
              type="button"
              onClick={() => onOpenNextExam(nextExam.id)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-4 py-1.5 text-xs font-medium text-white hover:bg-neutral-800 dark:bg-white dark:text-[#111111] cursor-pointer"
            >
              <span>Next: {nextExam.code}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Hero Score Card */}
      <div className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-[#141414]">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-[#111111] px-2 py-0.5 font-mono text-xs font-semibold text-white dark:bg-white dark:text-[#111111]">
                {exam.code}
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                  verdict.tone === 'emerald'
                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : verdict.tone === 'amber'
                    ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                    : 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                }`}
              >
                {verdict.grade} · {verdict.label}
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="font-mono text-5xl font-semibold tracking-tight text-neutral-900 dark:text-white">
                {attempt.totalScore}
              </span>
              <span className="font-mono text-lg text-neutral-400">/ 100 pts</span>
            </div>

            <div className="mt-3 flex flex-wrap gap-4 font-mono text-xs text-neutral-500">
              <span>Part I (MCQ): {attempt.mcqScore}/40</span>
              <span>Part II (Cases): {attempt.caseScore}/60</span>
              <span>Time: {formatDuration(attempt.elapsedSeconds)}</span>
            </div>
          </div>

          {/* 6-Module Accuracy Bars */}
          <div className="lg:col-span-7">
            <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-neutral-400">
              Accuracy by Module
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {MODULE_IDS.map((mId) => {
                const entry = attempt.moduleBreakdown[mId];
                const mod = MODULES.find((m) => m.id === mId);
                const pct =
                  entry.possible > 0 ? Math.round((entry.earned / entry.possible) * 100) : null;
                return (
                  <div
                    key={mId}
                    className="rounded-xl border border-neutral-200/80 bg-neutral-50/70 px-3.5 py-2.5 dark:border-neutral-800 dark:bg-neutral-900/40"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-neutral-800 dark:text-neutral-200">
                        <span className="font-mono text-neutral-400 mr-1.5">{mId}</span>
                        {mod?.title.split(':')[0]}
                      </span>
                      <span className="font-mono text-[11px] text-neutral-600 dark:text-neutral-300">
                        {pct !== null ? `${entry.earned}/${entry.possible} (${pct}%)` : '—'}
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-800">
                      <div
                        className="h-full rounded-full bg-[#111111] dark:bg-white"
                        style={{ width: `${pct ?? 0}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['all', 'All Items'],
            ['missed', 'Missed Only'],
            ['part1', 'Part I: MCQs'],
            ['part2', 'Part II: Hypothesis Cases'],
          ] as [FilterMode, string][]
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setFilter(key)}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition cursor-pointer ${
              filter === key
                ? 'bg-[#111111] text-white dark:bg-white dark:text-[#111111]'
                : 'border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-300'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Part I Review */}
      {showPart1 && filteredMcqs.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-base font-semibold text-neutral-900 dark:text-white">
            Part I Review — Multiple Choice ({attempt.mcqScore} / 40 pts)
          </h2>
          {filteredMcqs.map((q) => {
            const userIdx = attempt.mcqAnswers[q.id];
            const correct = userIdx === q.correctIndex;
            return (
              <div
                key={q.id}
                className="rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-[#141414]"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {correct ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <XCircle className="h-4 w-4 text-rose-600" />
                    )}
                    <span className="font-mono text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                      Q{q.number} · {q.moduleId}
                    </span>
                  </div>
                  <span
                    className={`font-mono text-xs font-semibold ${
                      correct ? 'text-emerald-600' : 'text-rose-600'
                    }`}
                  >
                    {correct ? `+${q.points}` : '0'} / {q.points} pts
                  </span>
                </div>

                <p className="mt-2 text-sm font-medium text-neutral-900 dark:text-white">
                  {q.stem}
                </p>

                <div className="mt-3 space-y-1 text-xs">
                  <div className="text-neutral-600 dark:text-neutral-400">
                    <span className="font-semibold">Your answer: </span>
                    {userIdx !== undefined
                      ? `${String.fromCharCode(65 + userIdx)}. ${q.options[userIdx]}`
                      : 'No answer selected'}
                  </div>
                  {!correct && (
                    <div className="text-emerald-700 dark:text-emerald-400">
                      <span className="font-semibold">Correct answer: </span>
                      {String.fromCharCode(65 + q.correctIndex)}. {q.options[q.correctIndex]}
                    </div>
                  )}
                </div>

                <p className="mt-2.5 rounded-xl bg-neutral-50 px-3.5 py-2.5 text-xs leading-relaxed text-neutral-600 dark:bg-neutral-900/50 dark:text-neutral-300">
                  {q.explanation}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {/* Part II Review */}
      {showPart2 && filteredCases.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-base font-semibold text-neutral-900 dark:text-white">
            Part II Review — Hypothesis Testing &amp; Regression Cases ({attempt.caseScore} / 60 pts)
          </h2>

          {filteredCases.map((c) => {
            const caseEarned = c.steps.reduce(
              (acc, s) => acc + (isCaseStepCorrect(s, attempt.caseAnswers[s.id]) ? s.points : 0),
              0
            );
            const userScratch = attempt.scratchpads[c.id]?.trim();

            return (
              <div
                key={c.id}
                className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-[#141414]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 pb-3 dark:border-neutral-800">
                  <div>
                    <span className="font-mono text-xs text-neutral-400">
                      Case {c.caseNumber} · {c.moduleId} · {c.testCategory}
                    </span>
                    <h3 className="text-base font-semibold text-neutral-900 dark:text-white">
                      {c.title}
                    </h3>
                  </div>
                  <span className="font-mono text-sm font-semibold text-neutral-900 dark:text-white">
                    {caseEarned} / {c.points} pts
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  {c.steps.map((step) => {
                    const rawAns = attempt.caseAnswers[step.id];
                    const correct = isCaseStepCorrect(step, rawAns);
                    if (filter === 'missed' && correct) return null;

                    return (
                      <div
                        key={step.id}
                        className="rounded-xl border border-neutral-200/80 bg-neutral-50/60 p-4 dark:border-neutral-800 dark:bg-neutral-900/30"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {correct ? (
                              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                            ) : (
                              <XCircle className="h-4 w-4 text-rose-600" />
                            )}
                            <span className="font-mono text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                              {step.label}
                            </span>
                          </div>
                          <span
                            className={`font-mono text-xs font-semibold ${
                              correct ? 'text-emerald-600' : 'text-rose-600'
                            }`}
                          >
                            {correct ? `+${step.points}` : '0'} / {step.points} pts
                          </span>
                        </div>

                        <p className="mt-1.5 text-xs font-medium text-neutral-800 dark:text-neutral-200">
                          {step.prompt}
                        </p>

                        {step.kind === 'choice' ? (
                          <div className="mt-2 space-y-1 text-xs">
                            <div className="text-neutral-600 dark:text-neutral-400">
                              <span className="font-semibold">Your answer: </span>
                              {typeof rawAns === 'number'
                                ? `${String.fromCharCode(65 + rawAns)}. ${step.options[rawAns]}`
                                : 'No answer selected'}
                            </div>
                            {!correct && (
                              <div className="text-emerald-700 dark:text-emerald-400">
                                <span className="font-semibold">Correct answer: </span>
                                {String.fromCharCode(65 + step.correctIndex)}.{' '}
                                {step.options[step.correctIndex]}
                              </div>
                            )}
                            <p className="pt-1 text-neutral-500 dark:text-neutral-400">
                              {step.explanation}
                            </p>
                          </div>
                        ) : (
                          <div className="mt-2 space-y-1 text-xs">
                            <div className="text-neutral-600 dark:text-neutral-400">
                              <span className="font-semibold">Your input: </span>
                              <span className="font-mono">
                                {parseNumericAnswer(rawAns) !== null
                                  ? `${parseNumericAnswer(rawAns)} ${step.unit}`
                                  : 'None / invalid number'}
                              </span>
                            </div>
                            <div className="text-emerald-700 dark:text-emerald-400">
                              <span className="font-semibold">Expected: </span>
                              <span className="font-mono">
                                {step.expectedNumber} {step.unit} (±{step.tolerance})
                              </span>
                            </div>
                            <p className="pt-1 font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
                              {step.formulaExplanation}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Model Conclusion & Self-Check Comparison */}
                <div className="mt-4 rounded-xl border border-neutral-200 bg-neutral-50 p-4 text-xs leading-relaxed dark:border-neutral-800 dark:bg-[#111111]">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                    Model Professor Conclusion
                  </div>
                  <p className="mt-1.5 text-neutral-800 dark:text-neutral-200">
                    {c.modelConclusion}
                  </p>
                  {userScratch && (
                    <div className="mt-3 border-t border-neutral-200 pt-3 dark:border-neutral-800">
                      <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                        Your Self-Check Draft
                      </div>
                      <p className="mt-1 text-neutral-600 dark:text-neutral-400">
                        {userScratch}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
