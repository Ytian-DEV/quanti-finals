import { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Info,
  Lightbulb,
} from 'lucide-react';
import { MODULES } from '../../data/modules';
import { AppView, ModuleId } from '../../types';
import { CodeOutputBlock } from '../shared/CodeOutputBlock';
import { DataTableCard } from '../shared/DataTableCard';

interface ReviewerViewProps {
  activeModuleId: ModuleId;
  onSelectModule: (id: ModuleId) => void;
  reviewedModules: ModuleId[];
  onToggleReviewed: (id: ModuleId) => void;
  onNavigate: (view: AppView) => void;
}

export function ReviewerView({
  activeModuleId,
  onSelectModule,
  reviewedModules,
  onToggleReviewed,
  onNavigate,
}: ReviewerViewProps) {
  const activeModule = MODULES.find((m) => m.id === activeModuleId) ?? MODULES[0];
  const isReviewed = reviewedModules.includes(activeModule.id);
  const [expandedExamples, setExpandedExamples] = useState<Record<string, boolean>>({});

  const toggleExample = (id: string) => {
    setExpandedExamples((prev) => ({
      ...prev,
      [id]: prev[id] === undefined ? false : !prev[id],
    }));
  };

  const currentIdx = MODULES.findIndex((m) => m.id === activeModule.id);
  const nextModule = MODULES[currentIdx + 1];

  return (
    <div className="space-y-6 pb-20">
      {/* Page Title Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white">
            Course Reviewer
          </h1>
          <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
            Complete notes, assumptions, Python outputs, and worked examples from all 5 slide decks.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('cheatsheet')}
          className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-medium text-neutral-800 transition hover:bg-neutral-50 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-200 dark:hover:bg-neutral-800 cursor-pointer"
        >
          <span>Open Test Selector &amp; Cheatsheet</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Layout: Left Module Selector + Right Content */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Module List */}
        <aside className="lg:col-span-4">
          <div className="rounded-2xl border border-neutral-200 bg-white p-3 dark:border-neutral-800 dark:bg-[#141414] lg:sticky lg:top-6">
            <div className="px-2.5 py-2 font-mono text-[11px] uppercase tracking-wider text-neutral-400">
              Modules ({reviewedModules.length}/6 Reviewed)
            </div>
            <div className="mt-1 space-y-1">
              {MODULES.map((mod) => {
                const selected = mod.id === activeModule.id;
                const done = reviewedModules.includes(mod.id);
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => onSelectModule(mod.id)}
                    className={`flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition cursor-pointer ${
                      selected
                        ? 'bg-[#111111] text-white dark:bg-white dark:text-[#111111]'
                        : 'text-neutral-700 hover:bg-neutral-100/80 dark:text-neutral-300 dark:hover:bg-neutral-800/70'
                    }`}
                  >
                    <span
                      className={`mt-0.5 font-mono text-xs font-semibold ${
                        selected ? 'text-neutral-300 dark:text-neutral-600' : 'text-neutral-400'
                      }`}
                    >
                      {mod.code}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-sm font-medium">{mod.title}</span>
                        {done && (
                          <CheckCircle2
                            className={`h-4 w-4 shrink-0 ${
                              selected
                                ? 'text-emerald-400 dark:text-emerald-600'
                                : 'text-emerald-600'
                            }`}
                          />
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Right Module Content */}
        <div className="space-y-6 lg:col-span-8">
          {/* Module Header Card */}
          <div className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-[#141414]">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-neutral-900 px-2 py-0.5 font-mono text-xs font-semibold text-white dark:bg-white dark:text-neutral-900">
                    {activeModule.code}
                  </span>
                  {activeModule.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-neutral-200 px-2 py-0.5 font-mono text-[11px] text-neutral-500 dark:border-neutral-800 dark:text-neutral-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h2 className="mt-3 text-xl font-semibold tracking-tight text-neutral-900 dark:text-white">
                  {activeModule.title}
                </h2>
                <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                  {activeModule.shortDesc}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onToggleReviewed(activeModule.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition cursor-pointer ${
                  isReviewed
                    ? 'border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800/60 dark:bg-emerald-950/50 dark:text-emerald-300'
                    : 'bg-[#111111] text-white hover:bg-neutral-800 dark:bg-white dark:text-[#111111] dark:hover:bg-neutral-200'
                }`}
              >
                <BookCheck className="h-3.5 w-3.5" />
                <span>{isReviewed ? 'Reviewed' : 'Mark as Reviewed'}</span>
              </button>
            </div>

            {/* Learning Outcomes */}
            <div className="mt-5 rounded-xl border border-neutral-200/80 bg-neutral-50/70 p-4 dark:border-neutral-800 dark:bg-neutral-900/40">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                Learning Outcomes
              </div>
              <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-neutral-700 dark:text-neutral-300">
                {activeModule.learningOutcomes.map((outcome, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-neutral-400" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Concept Sections */}
          {activeModule.sections.map((section, idx) => (
            <section
              key={idx}
              className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-[#141414]"
            >
              <h3 className="text-base font-semibold text-neutral-900 dark:text-white">
                {section.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                {section.summary}
              </p>

              {section.formula && (
                <div className="mt-4 rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3.5 dark:border-neutral-800 dark:bg-neutral-900/60">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                    {section.formula.label}
                  </div>
                  <div className="mt-1 font-mono text-sm font-semibold text-neutral-900 dark:text-white">
                    {section.formula.expression}
                  </div>
                  {section.formula.legend && (
                    <div className="mt-1.5 text-xs text-neutral-500 dark:text-neutral-400">
                      {section.formula.legend}
                    </div>
                  )}
                </div>
              )}

              {section.bullets && (
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                  {section.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-600" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.table && (
                <div className="mt-4">
                  <DataTableCard table={section.table} />
                </div>
              )}

              {section.codeBlock && (
                <div className="mt-4">
                  <CodeOutputBlock
                    title={section.codeBlock.title}
                    code={section.codeBlock.code}
                    output={section.codeBlock.output}
                  />
                </div>
              )}

              {section.callout && (
                <div
                  className={`mt-4 flex items-start gap-3 rounded-xl border p-4 text-xs leading-relaxed ${
                    section.callout.kind === 'warning'
                      ? 'border-amber-200 bg-amber-50/70 text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200'
                      : section.callout.kind === 'tip'
                      ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-200'
                      : 'border-neutral-200 bg-neutral-50 text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-300'
                  }`}
                >
                  {section.callout.kind === 'warning' ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : section.callout.kind === 'tip' ? (
                    <Lightbulb className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <Info className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <div>
                    <div className="font-semibold">{section.callout.title}</div>
                    <div className="mt-0.5">{section.callout.body}</div>
                  </div>
                </div>
              )}
            </section>
          ))}

          {/* Worked Examples */}
          {activeModule.workedExamples.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between px-1">
                <h3 className="text-base font-semibold text-neutral-900 dark:text-white">
                  Worked Slide Examples ({activeModule.workedExamples.length})
                </h3>
                <span className="font-mono text-xs text-neutral-400">
                  Professor&apos;s exact format
                </span>
              </div>

              {activeModule.workedExamples.map((ex) => {
                const isOpen = expandedExamples[ex.id] !== false;
                return (
                  <div
                    key={ex.id}
                    className="overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#141414]"
                  >
                    <button
                      type="button"
                      onClick={() => toggleExample(ex.id)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition hover:bg-neutral-50/70 dark:hover:bg-neutral-900/40 cursor-pointer"
                    >
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="rounded-md border border-neutral-200 bg-neutral-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-neutral-700 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">
                          {ex.badge}
                        </span>
                        <span className="text-sm font-semibold text-neutral-900 dark:text-white">
                          {ex.title}
                        </span>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4 shrink-0 text-neutral-400" />
                      ) : (
                        <ChevronDown className="h-4 w-4 shrink-0 text-neutral-400" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="space-y-4 border-t border-neutral-100 px-6 py-5 dark:border-neutral-800">
                        <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                          {ex.scenario}
                        </p>

                        {ex.dataTable && <DataTableCard table={ex.dataTable} />}

                        <div className="rounded-xl border border-neutral-200 bg-neutral-50/80 p-4 text-xs dark:border-neutral-800 dark:bg-neutral-900/50">
                          <div className="font-semibold text-neutral-900 dark:text-white">
                            Question: {ex.researchQuestion}
                          </div>
                          <div className="mt-2 space-y-1 text-neutral-700 dark:text-neutral-300">
                            <div>
                              <span className="font-mono font-semibold">H0:</span> {ex.hypotheses.h0}
                            </div>
                            <div>
                              <span className="font-mono font-semibold">H1:</span> {ex.hypotheses.h1}
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          {ex.pythonSteps.map((step, sIdx) => (
                            <CodeOutputBlock
                              key={sIdx}
                              title={step.label}
                              code={step.code}
                              output={step.output}
                            />
                          ))}
                        </div>

                        {ex.resultSummary.predictionSteps && (
                          <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 font-mono text-xs text-neutral-800 dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-200">
                            <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                              Prediction Substitution
                            </div>
                            {ex.resultSummary.predictionSteps.map((line, lIdx) => (
                              <div key={lIdx} className="leading-relaxed">
                                {line}
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="rounded-xl border border-neutral-200 bg-white p-4 text-xs leading-relaxed dark:border-neutral-800 dark:bg-[#111111]">
                          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
                            <span>α = {ex.resultSummary.alpha}</span>
                            <span className="text-neutral-300 dark:text-neutral-700">·</span>
                            <span>{ex.resultSummary.statistic}</span>
                            <span className="text-neutral-300 dark:text-neutral-700">·</span>
                            <span>p = {ex.resultSummary.pValue}</span>
                            <span
                              className={`rounded-full px-2.5 py-0.5 font-semibold ${
                                ex.resultSummary.decision.startsWith('Reject')
                                  ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                                  : 'bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300'
                              }`}
                            >
                              {ex.resultSummary.decision}
                            </span>
                          </div>
                          <p className="mt-2.5 text-sm text-neutral-800 dark:text-neutral-200">
                            <span className="font-semibold">Conclusion: </span>
                            {ex.resultSummary.conclusion}
                          </p>
                          {ex.resultSummary.postHoc && (
                            <p className="mt-1.5 text-xs text-neutral-600 dark:text-neutral-400">
                              <span className="font-semibold">Post-hoc: </span>
                              {ex.resultSummary.postHoc}
                            </p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Exam Tips & Next Module Footer */}
          <div className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-[#141414]">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
              High-Yield Exam Tips
            </div>
            <ul className="mt-3 space-y-2 text-sm text-neutral-700 dark:text-neutral-300">
              {activeModule.examTips.map((tip, tIdx) => (
                <li key={tIdx} className="flex items-start gap-2.5">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-4 dark:border-neutral-800">
              <button
                type="button"
                onClick={() => onNavigate('exams')}
                className="rounded-full border border-neutral-200 px-4 py-2 text-xs font-medium text-neutral-700 transition hover:bg-neutral-50 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800 cursor-pointer"
              >
                Practice in Mock Exams
              </button>
              {nextModule && (
                <button
                  type="button"
                  onClick={() => onSelectModule(nextModule.id)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-4 py-2 text-xs font-medium text-white transition hover:bg-neutral-800 dark:bg-white dark:text-[#111111] dark:hover:bg-neutral-200 cursor-pointer"
                >
                  <span>
                    Next: {nextModule.code} · {nextModule.title}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
