import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Send,
} from 'lucide-react';
import { ExamDraft, MockExam } from '../../types';
import { countCaseStepsAnswered, formatDuration, parseNumericAnswer } from '../../utils/grading';
import { CodeOutputBlock } from '../shared/CodeOutputBlock';
import { DataTableCard } from '../shared/DataTableCard';

interface ExamRunnerProps {
  exam: MockExam;
  initialDraft?: ExamDraft;
  onSaveDraft: (draft: ExamDraft) => void;
  onSubmitExam: (
    mcqAnswers: Record<string, number>,
    caseAnswers: Record<string, number | string>,
    scratchpads: Record<string, string>,
    elapsedSeconds: number
  ) => void;
  onBack: () => void;
}

export function ExamRunner({
  exam,
  initialDraft,
  onSaveDraft,
  onSubmitExam,
  onBack,
}: ExamRunnerProps) {
  const [activePart, setActivePart] = useState<'part1' | 'part2'>('part1');
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>(
    initialDraft?.mcqAnswers ?? {}
  );
  const [caseAnswers, setCaseAnswers] = useState<Record<string, number | string>>(
    initialDraft?.caseAnswers ?? {}
  );
  const [scratchpads, setScratchpads] = useState<Record<string, string>>(
    initialDraft?.scratchpads ?? {}
  );
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(
    initialDraft?.elapsedSeconds ?? 0
  );
  const [timerPaused, setTimerPaused] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [openScratchpads, setOpenScratchpads] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (timerPaused) return;
    const id = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerPaused]);

  useEffect(() => {
    onSaveDraft({
      examId: exam.id,
      mcqAnswers,
      caseAnswers,
      scratchpads,
      elapsedSeconds,
    });
  }, [exam.id, mcqAnswers, caseAnswers, scratchpads, elapsedSeconds, onSaveDraft]);

  const progress = countCaseStepsAnswered(exam, mcqAnswers, caseAnswers);
  const remainingSeconds = Math.max(0, exam.durationMinutes * 60 - elapsedSeconds);

  const handleMcqSelect = (qId: string, optionIdx: number) => {
    setMcqAnswers((prev) => ({ ...prev, [qId]: optionIdx }));
  };

  const handleCaseChoice = (stepId: string, optionIdx: number) => {
    setCaseAnswers((prev) => ({ ...prev, [stepId]: optionIdx }));
  };

  const handleCaseNumeric = (stepId: string, value: string) => {
    setCaseAnswers((prev) => ({ ...prev, [stepId]: value }));
  };

  const handleRequestSubmit = () => {
    if (progress.answered < progress.total) {
      setShowConfirmModal(true);
    } else {
      onSubmitExam(mcqAnswers, caseAnswers, scratchpads, elapsedSeconds);
    }
  };

  return (
    <div className="space-y-6 pb-24">
      {/* Sticky Exam Control Header */}
      <div className="sticky top-3 z-30 rounded-2xl border border-neutral-200 bg-white/95 px-5 py-4 shadow-sm backdrop-blur dark:border-neutral-800 dark:bg-[#141414]/95">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 transition hover:bg-neutral-50 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-800 cursor-pointer"
              title="Save and exit to dashboard"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-[#111111] px-2 py-0.5 font-mono text-[11px] font-semibold text-white dark:bg-white dark:text-[#111111]">
                  {exam.code}
                </span>
                <h1 className="text-sm font-semibold text-neutral-900 sm:text-base dark:text-white">
                  {exam.title}
                </h1>
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-neutral-500">
                100 Points Total · {progress.answered}/{progress.total} items answered
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setTimerPaused((p) => !p)}
              title={timerPaused ? 'Resume timer' : 'Pause timer'}
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1.5 font-mono text-xs text-neutral-700 transition hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 cursor-pointer"
            >
              <Clock className="h-3.5 w-3.5" />
              <span>{formatDuration(remainingSeconds)}</span>
              {timerPaused && <span className="text-[10px] text-amber-500">PAUSED</span>}
            </button>

            <button
              type="button"
              onClick={handleRequestSubmit}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-4 py-1.5 text-xs font-medium text-white transition hover:bg-neutral-800 dark:bg-white dark:text-[#111111] dark:hover:bg-neutral-200 cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Submit Exam</span>
            </button>
          </div>
        </div>

        {/* Part Switcher Tabs */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-3 dark:border-neutral-800">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setActivePart('part1')}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition cursor-pointer ${
                activePart === 'part1'
                  ? 'bg-[#111111] text-white dark:bg-white dark:text-[#111111]'
                  : 'border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-[#111111] dark:text-neutral-300'
              }`}
            >
              Part I: Multiple Choice (40 pts)
            </button>
            <button
              type="button"
              onClick={() => setActivePart('part2')}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition cursor-pointer ${
                activePart === 'part2'
                  ? 'bg-[#111111] text-white dark:bg-white dark:text-[#111111]'
                  : 'border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-[#111111] dark:text-neutral-300'
              }`}
            >
              Part II: Hypothesis Testing Cases (60 pts)
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-1 font-mono text-[10px]">
            {activePart === 'part1'
              ? exam.mcqs.map((q) => {
                  const answered = mcqAnswers[q.id] !== undefined;
                  return (
                    <a
                      key={q.id}
                      href={`#${q.id}`}
                      className={`flex h-5 w-5 items-center justify-center rounded text-[10px] transition ${
                        answered
                          ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
                          : 'border border-neutral-200 text-neutral-400 hover:border-neutral-400 dark:border-neutral-800'
                      }`}
                    >
                      {q.number}
                    </a>
                  );
                })
              : exam.cases.map((c) => {
                  const done = c.steps.every((s) =>
                    s.kind === 'choice'
                      ? caseAnswers[s.id] !== undefined
                      : parseNumericAnswer(caseAnswers[s.id]) !== null
                  );
                  return (
                    <a
                      key={c.id}
                      href={`#${c.id}`}
                      className={`rounded px-2 py-0.5 text-[10px] transition ${
                        done
                          ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
                          : 'border border-neutral-200 text-neutral-400 hover:border-neutral-400 dark:border-neutral-800'
                      }`}
                    >
                      C{c.caseNumber}
                    </a>
                  );
                })}
          </div>
        </div>
      </div>

      {/* Part I: Multiple Choice (20 × 2 = 40 pts) */}
      {activePart === 'part1' && (
        <div className="space-y-4">
          {exam.mcqs.map((q) => {
            const selected = mcqAnswers[q.id];
            return (
              <div
                key={q.id}
                id={q.id}
                className="scroll-mt-36 rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-[#141414]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-md border border-neutral-200 bg-neutral-50 px-2 py-0.5 font-mono text-xs font-semibold text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
                      Q{q.number}
                    </span>
                    <span className="font-mono text-[11px] text-neutral-400">
                      {q.moduleId} · {q.slideRef}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-neutral-500">{q.points} pts</span>
                </div>

                <p className="mt-3 text-sm font-medium leading-relaxed text-neutral-900 dark:text-white">
                  {q.stem}
                </p>

                {q.codeSnippet && (
                  <div className="mt-3">
                    <CodeOutputBlock code={q.codeSnippet} />
                  </div>
                )}

                {q.dataSnippet && (
                  <div className="mt-3">
                    <DataTableCard table={q.dataSnippet} />
                  </div>
                )}

                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {q.options.map((opt, idx) => {
                    const isPicked = selected === idx;
                    const letter = String.fromCharCode(65 + idx);
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleMcqSelect(q.id, idx)}
                        className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-left text-xs leading-relaxed transition cursor-pointer ${
                          isPicked
                            ? 'border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-900'
                            : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-[#111111] dark:text-neutral-300 dark:hover:bg-neutral-900'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-semibold ${
                            isPicked
                              ? 'bg-white text-neutral-900 dark:bg-neutral-900 dark:text-white'
                              : 'border border-neutral-300 text-neutral-500 dark:border-neutral-700'
                          }`}
                        >
                          {letter}
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => {
                setActivePart('part2');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="rounded-full bg-[#111111] px-5 py-2.5 text-xs font-medium text-white transition hover:bg-neutral-800 dark:bg-white dark:text-[#111111] cursor-pointer"
            >
              Continue to Part II: Hypothesis Testing Cases →
            </button>
          </div>
        </div>
      )}

      {/* Part II: Hypothesis Testing Cases (4 × 15 = 60 pts) */}
      {activePart === 'part2' && (
        <div className="space-y-8">
          {exam.cases.map((c) => {
            const scratchOpen = Boolean(openScratchpads[c.id]);
            return (
              <section
                key={c.id}
                id={c.id}
                className="scroll-mt-36 rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-[#141414]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 pb-4 dark:border-neutral-800">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-[#111111] px-2.5 py-0.5 font-mono text-xs font-semibold text-white dark:bg-white dark:text-[#111111]">
                      Case {c.caseNumber}
                    </span>
                    <span className="rounded-full border border-neutral-200 px-2.5 py-0.5 font-mono text-[11px] text-neutral-600 dark:border-neutral-800 dark:text-neutral-400">
                      {c.moduleId} · {c.testCategory}
                    </span>
                    <span className="rounded-full border border-neutral-200 px-2.5 py-0.5 font-mono text-[11px] text-neutral-500 dark:border-neutral-800">
                      α = {c.alpha}
                    </span>
                  </div>
                  <span className="font-mono text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                    {c.points} pts (5 × 3 pts)
                  </span>
                </div>

                <h2 className="mt-4 text-lg font-semibold text-neutral-900 dark:text-white">
                  {c.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {c.scenario}
                </p>

                <div className="mt-4 space-y-4">
                  <DataTableCard table={c.dataTable} />
                  <CodeOutputBlock
                    title={c.pythonOutput.title}
                    code={c.pythonOutput.code}
                    output={c.pythonOutput.output}
                  />
                </div>

                {/* 5 Structured Steps */}
                <div className="mt-6 space-y-5 border-t border-neutral-100 pt-5 dark:border-neutral-800">
                  {c.steps.map((step) => (
                    <div
                      key={step.id}
                      className="rounded-xl border border-neutral-200/80 bg-neutral-50/50 p-4 dark:border-neutral-800 dark:bg-neutral-900/30"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                          {step.label}
                        </span>
                        <span className="font-mono text-[11px] text-neutral-400">
                          {step.points} pts
                        </span>
                      </div>

                      <p className="mt-1.5 text-sm text-neutral-800 dark:text-neutral-200">
                        {step.prompt}
                      </p>

                      {step.kind === 'choice' ? (
                        <div className="mt-3 space-y-2">
                          {step.options.map((opt, oIdx) => {
                            const picked = caseAnswers[step.id] === oIdx;
                            return (
                              <button
                                key={oIdx}
                                type="button"
                                onClick={() => handleCaseChoice(step.id, oIdx)}
                                className={`flex w-full items-start gap-3 rounded-lg border px-3.5 py-2.5 text-left text-xs leading-relaxed transition cursor-pointer ${
                                  picked
                                    ? 'border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-900'
                                    : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-300'
                                }`}
                              >
                                <span
                                  className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-semibold ${
                                    picked
                                      ? 'bg-white text-neutral-900 dark:bg-neutral-900 dark:text-white'
                                      : 'border border-neutral-300 text-neutral-500 dark:border-neutral-700'
                                  }`}
                                >
                                  {String.fromCharCode(65 + oIdx)}
                                </span>
                                <span>{opt}</span>
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="mt-3 flex flex-wrap items-center gap-3">
                          <input
                            type="text"
                            inputMode="decimal"
                            placeholder="Enter numeric value (e.g. 66.22)"
                            value={String(caseAnswers[step.id] ?? '')}
                            onChange={(e) => handleCaseNumeric(step.id, e.target.value)}
                            className="w-60 rounded-lg border border-neutral-300 bg-white px-3.5 py-2 font-mono text-sm text-neutral-900 outline-none focus:border-neutral-900 dark:border-neutral-700 dark:bg-[#141414] dark:text-white dark:focus:border-white"
                          />
                          <span className="font-mono text-xs text-neutral-500">
                            {step.unit}
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Optional Self-Check Written Conclusion Scratchpad */}
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenScratchpads((prev) => ({ ...prev, [c.id]: !scratchOpen }))
                    }
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200 cursor-pointer"
                  >
                    {scratchOpen ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                    <span>Optional: Practice Writing Full Conclusion (Self-Check)</span>
                  </button>

                  {scratchOpen && (
                    <textarea
                      rows={3}
                      value={scratchpads[c.id] ?? ''}
                      onChange={(e) =>
                        setScratchpads((prev) => ({ ...prev, [c.id]: e.target.value }))
                      }
                      placeholder="Write your full H0, decision, and contextual conclusion here to compare against Prof. Tejara's model answer after submitting..."
                      className="mt-2 w-full rounded-xl border border-neutral-200 bg-neutral-50 p-3 text-xs leading-relaxed text-neutral-800 outline-none focus:border-neutral-900 dark:border-neutral-800 dark:bg-[#111111] dark:text-neutral-200"
                    />
                  )}
                </div>
              </section>
            );
          })}

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => {
                setActivePart('part1');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="rounded-full border border-neutral-200 bg-white px-5 py-2.5 text-xs font-medium text-neutral-700 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-200 cursor-pointer"
            >
              ← Back to Part I
            </button>
            <button
              type="button"
              onClick={handleRequestSubmit}
              className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-6 py-2.5 text-xs font-medium text-white transition hover:bg-neutral-800 dark:bg-white dark:text-[#111111] cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Submit Exam &amp; Grade (100 pts)</span>
            </button>
          </div>
        </div>
      )}

      {/* Unanswered Items Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-6 shadow-xl dark:border-neutral-800 dark:bg-[#141414]">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400">
                <AlertTriangle className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-neutral-900 dark:text-white">
                  Submit incomplete exam?
                </h3>
                <p className="text-xs text-neutral-500">
                  You answered {progress.answered} of {progress.total} graded items.
                </p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
              Unanswered items will be marked as 0 points. You can return to finish them or submit now for immediate grading.
            </p>
            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="rounded-full border border-neutral-200 px-4 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-50 dark:border-neutral-700 dark:text-neutral-200 cursor-pointer"
              >
                Continue Exam
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowConfirmModal(false);
                  onSubmitExam(mcqAnswers, caseAnswers, scratchpads, elapsedSeconds);
                }}
                className="rounded-full bg-[#111111] px-4 py-2 text-xs font-medium text-white hover:bg-neutral-800 dark:bg-white dark:text-[#111111] cursor-pointer"
              >
                Submit Anyway
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
