import { ArrowRight, CheckCircle2, Moon, Sun } from 'lucide-react';
import { AppView, ExamAttempt, ModuleId } from '../../types';
import { MODULES } from '../../data/modules';

interface LandingViewProps {
  reviewedModules: ModuleId[];
  attempts: Record<string, ExamAttempt>;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onNavigate: (view: AppView) => void;
  onOpenModule: (moduleId: ModuleId) => void;
}

export function LandingView({
  reviewedModules,
  attempts,
  theme,
  onToggleTheme,
  onNavigate,
  onOpenModule,
}: LandingViewProps) {
  const completedExams = Object.keys(attempts).length;

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#111827] dark:bg-[#0A0A0A] dark:text-[#F5F5F5]">
      {/* Top Navbar (DevTrack Reference Screenshot 2) */}
      <header className="border-b border-neutral-200/80 bg-white/80 backdrop-blur dark:border-neutral-800 dark:bg-[#111111]/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-full border border-neutral-900 bg-neutral-900 font-mono text-xs font-semibold text-white dark:border-white dark:bg-white dark:text-neutral-900">
              Q
            </div>
            <span className="text-sm font-semibold tracking-tight">QuantiTrack</span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle theme"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-600 transition hover:bg-neutral-50 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-300 dark:hover:bg-neutral-800 cursor-pointer"
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('reviewer')}
              className="rounded-full border border-neutral-200 bg-white px-4 py-1.5 text-xs font-medium text-neutral-800 transition hover:bg-neutral-50 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-200 dark:hover:bg-neutral-800 cursor-pointer"
            >
              Reviewer
            </button>
            <button
              type="button"
              onClick={() => onNavigate('exams')}
              className="rounded-full bg-[#111111] px-4 py-1.5 text-xs font-medium text-white transition hover:bg-neutral-800 dark:bg-white dark:text-[#111111] dark:hover:bg-neutral-200 cursor-pointer"
            >
              Start Mock Exam
            </button>
          </div>
        </div>
      </header>

      {/* Hero Band */}
      <section className="border-b border-neutral-200/80 bg-[#F3F4F6]/65 dark:border-neutral-800 dark:bg-[#101010]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 py-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
              CSCI 154 · FINALS REVIEWER &amp; 500-PT EXAM SUITE
            </div>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-neutral-900 sm:text-[42px] sm:leading-[1.12] dark:text-white">
              Master every test before your finals.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
              Structured notes from all 5 Quantitative Methods slide decks by Prof. Nelson H. Tejara, paired with five 100-point mock exams combining multiple choice and hypothesis testing cases.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('exams')}
                className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-800 dark:bg-white dark:text-[#111111] dark:hover:bg-neutral-200 cursor-pointer"
              >
                <span>Open Mock Exams</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('reviewer')}
                className="rounded-full border border-neutral-200 bg-white px-5 py-2.5 text-sm font-medium text-neutral-800 transition hover:bg-neutral-50 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-200 dark:hover:bg-neutral-800 cursor-pointer"
              >
                Browse Modules
              </button>
              <button
                type="button"
                onClick={() => onNavigate('cheatsheet')}
                className="rounded-full border border-neutral-200 bg-white px-5 py-2.5 text-sm font-medium text-neutral-800 transition hover:bg-neutral-50 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-200 dark:hover:bg-neutral-800 cursor-pointer"
              >
                Test Selector
              </button>
            </div>
          </div>

          {/* Right Floating Overview Card (Modeled after DevTrack "Software Lifecycle") */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-[#141414]">
              <div className="flex items-center justify-between border-b border-neutral-100 pb-3.5 dark:border-neutral-800">
                <span className="text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                  Finals Syllabus
                </span>
                <span className="rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-0.5 font-mono text-[11px] text-neutral-500 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-400">
                  M1–M6
                </span>
              </div>

              <div className="mt-2 divide-y divide-neutral-100 dark:divide-neutral-800/70">
                {MODULES.slice(0, 4).map((mod) => {
                  const done = reviewedModules.includes(mod.id);
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => onOpenModule(mod.id)}
                      className="flex w-full items-center justify-between py-3 text-left transition hover:opacity-75 cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-neutral-400">{mod.code}</span>
                        <span className="text-sm font-medium text-neutral-800 dark:text-neutral-200">
                          {mod.title}
                        </span>
                      </div>
                      <span className="flex items-center gap-1.5 font-mono text-xs text-neutral-500 dark:text-neutral-400">
                        {done && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />}
                        {mod.tags.length} topics
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-neutral-100 pt-3 text-xs text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
                <span className="font-mono">
                  {reviewedModules.length}/6 reviewed · {completedExams}/5 exams done
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('reviewer')}
                  className="font-medium text-neutral-900 hover:underline dark:text-white cursor-pointer"
                >
                  View all →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="mx-auto max-w-6xl px-6 py-12">
        {/* 2-Column Mode Comparison Strip (Modeled after Soft Gating / Strict Gating) */}
        <div className="grid grid-cols-1 gap-8 border-b border-neutral-200 pb-10 md:grid-cols-2 dark:border-neutral-800">
          <button
            type="button"
            onClick={() => onNavigate('reviewer')}
            className="group text-left cursor-pointer"
          >
            <div className="font-mono text-[11px] text-neutral-400">Study Mode</div>
            <div className="mt-1 flex items-center gap-2 text-lg font-semibold text-neutral-900 group-hover:underline dark:text-white">
              <span>Interactive Reviewer</span>
              <ArrowRight className="h-4 w-4 text-neutral-400 transition-transform group-hover:translate-x-0.5" />
            </div>
            <p className="mt-1.5 text-sm text-neutral-600 dark:text-neutral-400">
              Jump freely across all 6 topics with assumption tables, Python SciPy/OLS outputs, and worked slide examples.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('exams')}
            className="group text-left cursor-pointer"
          >
            <div className="font-mono text-[11px] text-neutral-400">Exam Mode</div>
            <div className="mt-1 flex items-center gap-2 text-lg font-semibold text-neutral-900 group-hover:underline dark:text-white">
              <span>5 Timed 100-Point Mock Exams</span>
              <ArrowRight className="h-4 w-4 text-neutral-400 transition-transform group-hover:translate-x-0.5" />
            </div>
            <p className="mt-1.5 text-sm text-neutral-600 dark:text-neutral-400">
              Each exam features 20 MCQs (40 pts) + 4 structured Hypothesis Testing &amp; Regression cases (60 pts) with auto-grading.
            </p>
          </button>
        </div>

        {/* 6 Modules 3x2 Grid (Modeled after "9 Phases") */}
        <section className="mt-10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white">
              6 Modules
            </h2>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-neutral-500 dark:text-neutral-400">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              SciPy + Statsmodels + Interpretation
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
            {MODULES.map((mod) => {
              const isReviewed = reviewedModules.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => onOpenModule(mod.id)}
                  className="group flex flex-col justify-between border-t border-neutral-200 pt-4 text-left transition hover:border-neutral-400 dark:border-neutral-800 dark:hover:border-neutral-600 cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-medium text-neutral-400">
                        {mod.code}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-neutral-400">
                        {isReviewed && (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                        )}
                        {mod.workedExamples.length > 0
                          ? `${mod.workedExamples.length} worked ex.`
                          : `${mod.sections.length} sections`}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-base font-semibold text-neutral-900 group-hover:underline dark:text-white">
                      {mod.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {mod.shortDesc}
                    </p>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {mod.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] text-neutral-400 dark:text-neutral-500"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
