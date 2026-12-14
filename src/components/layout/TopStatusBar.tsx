import { ArrowUpRight } from 'lucide-react';
import { AppView } from '../../types';

interface TopStatusBarProps {
  reviewedCount: number;
  completedExamsCount: number;
  avgScore: number | null;
  onNavigate: (view: AppView) => void;
}

export function TopStatusBar({
  reviewedCount,
  completedExamsCount,
  avgScore,
  onNavigate,
}: TopStatusBarProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 py-5">
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => onNavigate('reviewer')}
          className="text-sm font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 cursor-pointer hover:opacity-80"
        >
          QuantiTrack
        </button>

        <span className="rounded-full border border-neutral-200 bg-white px-2.5 py-0.5 font-mono text-[11px] font-medium text-neutral-600 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-400">
          CSci 154 · Finals
        </span>

        <button
          type="button"
          onClick={() => onNavigate('reviewer')}
          className="rounded-full border border-neutral-200 bg-neutral-100/80 px-2.5 py-0.5 font-mono text-[11px] text-neutral-600 transition hover:border-neutral-300 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 cursor-pointer"
        >
          modules {reviewedCount}/6
        </button>

        <button
          type="button"
          onClick={() => onNavigate('exams')}
          className="rounded-full border border-neutral-200 bg-neutral-100/80 px-2.5 py-0.5 font-mono text-[11px] text-neutral-600 transition hover:border-neutral-300 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 cursor-pointer"
        >
          exams {completedExamsCount}/5
        </button>

        <span className="hidden sm:inline-flex rounded-full border border-neutral-200 bg-neutral-100/80 px-2.5 py-0.5 font-mono text-[11px] text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
          avg score {avgScore !== null ? `${avgScore}%` : '--'}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <span className="hidden md:inline text-xs text-neutral-500 dark:text-neutral-400">
          Prof. Nelson H. Tejara
        </span>
        <button
          type="button"
          onClick={() => onNavigate('exams')}
          className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 transition hover:border-neutral-300 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-200 dark:hover:bg-neutral-800 cursor-pointer"
        >
          <span>Mock Exams</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </header>
  );
}
