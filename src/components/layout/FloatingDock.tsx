import { BookOpen, ClipboardCheck, Compass, Moon, Sliders, Sun } from 'lucide-react';
import { AppView } from '../../types';

interface FloatingDockProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function FloatingDock({
  currentView,
  onNavigate,
  theme,
  onToggleTheme,
}: FloatingDockProps) {
  const isExamActive = currentView === 'exams' || currentView === 'runner' || currentView === 'results';

  const navItems: { id: AppView; label: string; icon: typeof Compass; active: boolean }[] = [
    { id: 'landing', label: 'Overview', icon: Compass, active: currentView === 'landing' },
    { id: 'reviewer', label: 'Reviewer', icon: BookOpen, active: currentView === 'reviewer' },
    { id: 'exams', label: 'Mock Exams', icon: ClipboardCheck, active: isExamActive },
    { id: 'cheatsheet', label: 'Cheatsheet & Selector', icon: Sliders, active: currentView === 'cheatsheet' },
  ];

  return (
    <>
      {/* Desktop Floating Left Pill Dock (DevTrack reference) */}
      <aside
        aria-label="Primary navigation"
        className="hidden lg:flex flex-col items-center gap-2 fixed left-6 top-6 z-40 rounded-full border border-neutral-200/90 bg-white/95 p-2 shadow-sm backdrop-blur dark:border-neutral-800 dark:bg-[#141414]/95"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              title={item.label}
              aria-label={item.label}
              className={`group relative flex h-10 w-10 items-center justify-center rounded-full transition-colors cursor-pointer ${
                item.active
                  ? 'bg-[#111111] text-white dark:bg-white dark:text-[#111111]'
                  : 'text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100'
              }`}
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={1.85} />
            </button>
          );
        })}

        <div className="my-0.5 h-px w-5 bg-neutral-200 dark:bg-neutral-800" />

        <button
          type="button"
          onClick={onToggleTheme}
          title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          aria-label="Toggle theme"
          className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100 cursor-pointer"
        >
          {theme === 'light' ? (
            <Moon className="h-[18px] w-[18px]" strokeWidth={1.85} />
          ) : (
            <Sun className="h-[18px] w-[18px]" strokeWidth={1.85} />
          )}
        </button>
      </aside>

      {/* Mobile Bottom Pill Dock */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white/95 px-2.5 py-1.5 shadow-md backdrop-blur dark:border-neutral-800 dark:bg-[#141414]/95"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-label={item.label}
              className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors cursor-pointer ${
                item.active
                  ? 'bg-[#111111] text-white dark:bg-white dark:text-[#111111]'
                  : 'text-neutral-500 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800'
              }`}
            >
              <Icon className="h-4 w-4" strokeWidth={1.85} />
            </button>
          );
        })}
        <div className="h-4 w-px bg-neutral-200 dark:bg-neutral-800 mx-0.5" />
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label="Toggle theme"
          className="flex h-9 w-9 items-center justify-center rounded-full text-neutral-500 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800 cursor-pointer"
        >
          {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        </button>
      </nav>
    </>
  );
}
