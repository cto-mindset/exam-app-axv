import { ArrowLeft, FlaskConical, Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../types/test';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  showBack?: boolean;
  onBack?: () => void;
  showSampleShortcut?: boolean;
  onOpenSample?: () => void;
}

export function Header({
  theme,
  onToggleTheme,
  showBack = false,
  onBack,
  showSampleShortcut = false,
  onOpenSample,
}: HeaderProps) {
  return (
    <header className="no-print sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--surface)]/92 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-2.5">
          {showBack && onBack ? (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 text-sm font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]"
              aria-label="Katalogga qaytish"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Katalog</span>
            </button>
          ) : null}

          <div className="flex min-w-0 items-center gap-2.5">
            <div
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[var(--text)] text-[var(--surface)]"
              aria-hidden="true"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <rect x="1.5" y="1.5" width="4.5" height="4.5" rx="1" fill="currentColor" />
                <rect x="8" y="1.5" width="4.5" height="4.5" rx="1" fill="currentColor" fillOpacity="0.45" />
                <rect x="1.5" y="8" width="4.5" height="4.5" rx="1" fill="currentColor" fillOpacity="0.45" />
                <rect x="8" y="8" width="4.5" height="4.5" rx="1" fill="currentColor" />
              </svg>
            </div>
            <span className="truncate text-sm font-semibold tracking-[-0.015em] text-[var(--text)]">
              UI/UX Studio
            </span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {showSampleShortcut && onOpenSample ? (
            <button
              type="button"
              onClick={onOpenSample}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]"
            >
              <FlaskConical className="h-4 w-4 text-[var(--accent)]" />
              <span className="hidden sm:inline">Namuna test</span>
              <span className="sm:hidden">Namuna</span>
            </button>
          ) : null}

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors duration-150 hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]"
            aria-label={theme === 'dark' ? 'Yorug‘ rejim' : 'Qorong‘i rejim'}
            title={theme === 'dark' ? 'Yorug‘ rejimga o‘tish' : 'Qorong‘i rejimga o‘tish'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
