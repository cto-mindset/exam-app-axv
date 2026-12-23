import { ArrowLeft, FlaskConical, Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../types/test';

export type NavSection = 'tests' | 'guides';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  activeSection: NavSection;
  onNavigateSection: (section: NavSection) => void;
  showBack?: boolean;
  onBack?: () => void;
  showSampleShortcut?: boolean;
  onOpenSample?: () => void;
}

export function Header({
  theme,
  onToggleTheme,
  activeSection,
  onNavigateSection,
  showBack = false,
  onBack,
  showSampleShortcut = false,
  onOpenSample,
}: HeaderProps) {
  return (
    <header className="no-print sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--surface)]/92 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          {showBack && onBack ? (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex h-9 shrink-0 items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2 text-sm font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]"
              aria-label="Katalogga qaytish"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Ortga</span>
            </button>
          ) : null}

          <button
            type="button"
            onClick={() => onNavigateSection('tests')}
            className="flex min-w-0 items-center gap-2 text-left"
          >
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
            <span className="hidden truncate text-sm font-semibold tracking-[-0.015em] text-[var(--text)] sm:inline">
              UI/UX Studio
            </span>
          </button>

          {/* Compact top navigation */}
          <nav
            aria-label="Asosiy bo‘limlar"
            className="flex items-center gap-0.5 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-0.5"
          >
            <button
              type="button"
              onClick={() => onNavigateSection('tests')}
              aria-current={activeSection === 'tests' ? 'page' : undefined}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150 sm:text-sm ${
                activeSection === 'tests'
                  ? 'bg-[var(--surface)] text-[var(--text)] studio-shadow'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text)]'
              }`}
            >
              Testlar
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('guides')}
              aria-current={activeSection === 'guides' ? 'page' : undefined}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150 sm:text-sm ${
                activeSection === 'guides'
                  ? 'bg-[var(--surface)] text-[var(--text)] studio-shadow'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text)]'
              }`}
            >
              Qo‘llanmalar
            </button>
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {showSampleShortcut && onOpenSample ? (
            <button
              type="button"
              onClick={onOpenSample}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg px-2 text-xs font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:bg-[var(--surface-subtle)] hover:text-[var(--text)] sm:px-2.5 sm:text-sm"
              title="Namuna test (1.1 — 2 savol)"
              aria-label="Namuna test"
            >
              <FlaskConical className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <span className="hidden md:inline">Namuna test</span>
            </button>
          ) : null}

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors duration-150 hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]"
            aria-label={theme === 'dark' ? 'Yorug‘ rejim' : 'Qorong‘i rejim'}
            title={theme === 'dark' ? 'Yorug‘ rejimga o‘tish' : 'Qorong‘i rejimga o‘tish'}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
