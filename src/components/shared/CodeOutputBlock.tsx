import { Terminal } from 'lucide-react';

interface CodeOutputBlockProps {
  title?: string;
  code: string;
  output?: string;
}

export function CodeOutputBlock({ title, code, output }: CodeOutputBlockProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#111111]">
      {title && (
        <div className="flex items-center gap-2 border-b border-neutral-200 bg-neutral-50 px-3.5 py-2 dark:border-neutral-800 dark:bg-neutral-900/70">
          <Terminal className="h-3.5 w-3.5 text-neutral-400" />
          <span className="font-mono text-[11px] font-medium text-neutral-600 dark:text-neutral-300">
            {title}
          </span>
        </div>
      )}
      <pre className="overflow-x-auto px-4 py-3 font-mono text-xs leading-relaxed text-neutral-800 dark:text-neutral-200">
        <code>{code}</code>
      </pre>
      {output && (
        <div className="border-t border-neutral-200 bg-neutral-50/90 px-4 py-2.5 dark:border-neutral-800 dark:bg-[#0D0D0D]">
          <div className="mb-1 font-mono text-[10px] uppercase tracking-wider text-neutral-400">
            Output
          </div>
          <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-neutral-900 dark:text-emerald-300">
            <code>{output}</code>
          </pre>
        </div>
      )}
    </div>
  );
}
