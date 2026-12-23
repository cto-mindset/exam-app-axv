import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Flag,
  LayoutGrid,
  Moon,
  Sun,
  X,
  XCircle,
} from 'lucide-react';
import {
  OPTION_KEYS,
  type ActiveAttempt,
  type CatalogData,
  type OptionKey,
  type PreparedQuestion,
  type ThemeMode,
} from '../types/test';
import { GuideDrawer } from './GuideDrawer';
import {
  formatDuration,
  getDifficultyLabel,
  getModeLabel,
  getTypeLabel,
} from '../lib/format';

interface ExamTimerProps {
  isExam: boolean;
  startedAt: string;
  endsAt: string | null;
  timeLimitSec: number;
  onTimeUp: () => void;
}

const ExamTimer = memo(function ExamTimer({
  isExam,
  startedAt,
  endsAt,
  timeLimitSec,
  onTimeUp,
}: ExamTimerProps) {
  const [nowMs, setNowMs] = useState(() => Date.now());
  const autoFinishedRef = useRef(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const remainingSec = useMemo(() => {
    if (!isExam || !endsAt) return null;
    const ends = new Date(endsAt).getTime();
    return Math.max(0, Math.ceil((ends - nowMs) / 1000));
  }, [isExam, endsAt, nowMs]);

  const elapsedSec = useMemo(() => {
    const start = new Date(startedAt).getTime();
    return Math.max(0, Math.floor((nowMs - start) / 1000));
  }, [startedAt, nowMs]);

  useEffect(() => {
    if (isExam && remainingSec === 0 && !autoFinishedRef.current) {
      autoFinishedRef.current = true;
      onTimeUp();
    }
  }, [isExam, remainingSec, onTimeUp]);

  const timerTone: 'normal' | 'warning' | 'danger' = useMemo(() => {
    if (!isExam || remainingSec === null) return 'normal';
    const warnThreshold = Math.max(60, Math.floor(timeLimitSec * 0.2));
    if (remainingSec <= 30) return 'danger';
    if (remainingSec <= warnThreshold) return 'warning';
    return 'normal';
  }, [isExam, remainingSec, timeLimitSec]);

  const timerStyle =
    timerTone === 'danger'
      ? 'border-[var(--danger-border)] bg-[var(--danger-soft)] text-[var(--danger-fg)]'
      : timerTone === 'warning'
        ? 'border-[var(--warning-border)] bg-[var(--warning-soft)] text-[var(--warning-fg)]'
        : 'border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text)]';

  return (
    <div
      className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 font-mono text-xs font-semibold tabular-nums transition-colors duration-200 sm:px-3 sm:text-sm ${timerStyle}`}
      title={isExam ? 'Qolgan vaqt' : 'O‘tgan vaqt'}
      aria-live="off"
    >
      <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>
        {isExam && remainingSec !== null
          ? formatDuration(remainingSec)
          : formatDuration(elapsedSec)}
      </span>
    </div>
  );
});

interface QuestionNavigatorProps {
  questions: PreparedQuestion[];
  currentIndex: number;
  answers: Record<string, OptionKey>;
  flags: Record<string, boolean>;
  isExam: boolean;
  onSelect: (index: number) => void;
}

const QuestionNavigator = memo(function QuestionNavigator({
  questions,
  currentIndex,
  answers,
  flags,
  isExam,
  onSelect,
}: QuestionNavigatorProps) {
  return (
    <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-8 lg:grid-cols-5">
      {questions.map((q, idx) => {
        const isCurrent = idx === currentIndex;
        const ans = answers[q.id];
        const flagged = Boolean(flags[q.id]);

        let cls =
          'border-[var(--border)] bg-[var(--bg)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text)]';

        if (flagged) {
          cls =
            'border-[var(--warning-border)] bg-[var(--warning-soft)] text-[var(--warning-fg)]';
        } else if (!isExam && ans) {
          cls =
            ans === q.correct
              ? 'border-[var(--success-border)] bg-[var(--success-soft)] text-[var(--success-fg)]'
              : 'border-[var(--danger-border)] bg-[var(--danger-soft)] text-[var(--danger-fg)]';
        } else if (ans) {
          cls = 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-on)]';
        }

        return (
          <button
            key={q.id}
            type="button"
            onClick={() => onSelect(idx)}
            aria-label={`Savol ${idx + 1}${isCurrent ? ' (joriy)' : ''}${flagged ? ' (belgilangan)' : ''}`}
            aria-current={isCurrent ? 'step' : undefined}
            className={`flex h-9 items-center justify-center rounded-md border font-mono text-xs font-medium tabular-nums transition-colors duration-150 ${cls} ${
              isCurrent
                ? 'ring-2 ring-[var(--text)] ring-offset-1 ring-offset-[var(--surface)]'
                : ''
            }`}
          >
            {idx + 1}
          </button>
        );
      })}
    </div>
  );
});

interface ExamViewProps {
  catalog: CatalogData;
  attempt: ActiveAttempt;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onExit: () => void;
  onUpdateAttempt: (next: ActiveAttempt) => void;
  onFinish: (finalAttempt: ActiveAttempt) => void;
}

export function ExamView({
  catalog,
  attempt,
  theme,
  onToggleTheme,
  onExit,
  onUpdateAttempt,
  onFinish,
}: ExamViewProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);

  const isExam = attempt.mode === 'exam';
  const total = attempt.questions.length;
  const currentQ = attempt.questions[attempt.currentIndex] ?? attempt.questions[0];
  const selected = attempt.answers[currentQ.id] ?? null;
  const isFlagged = Boolean(attempt.flags[currentQ.id]);
  const showInstantFeedback = !isExam && selected !== null;

  const answeredCount = useMemo(
    () => attempt.questions.filter((q) => Boolean(attempt.answers[q.id])).length,
    [attempt.questions, attempt.answers],
  );
  const flaggedCount = useMemo(
    () => attempt.questions.filter((q) => Boolean(attempt.flags[q.id])).length,
    [attempt.questions, attempt.flags],
  );
  const unansweredCount = total - answeredCount;
  const progressPct = total > 0 ? Math.round((answeredCount / total) * 100) : 0;

  const attemptRef = useRef(attempt);
  attemptRef.current = attempt;

  const handleTimeUp = useCallback(() => {
    onFinish(attemptRef.current);
  }, [onFinish]);

  const handleCloseGuide = useCallback(() => {
    setGuideOpen(false);
  }, []);

  const handleSelectOption = useCallback(
    (opt: OptionKey) => {
      if (!isExam && attempt.answers[currentQ.id]) return;
      onUpdateAttempt({
        ...attempt,
        answers: {
          ...attempt.answers,
          [currentQ.id]: opt,
        },
      });
    },
    [attempt, currentQ.id, isExam, onUpdateAttempt],
  );

  const handleToggleFlag = useCallback(() => {
    const nextFlags = { ...attempt.flags };
    if (nextFlags[currentQ.id]) {
      delete nextFlags[currentQ.id];
    } else {
      nextFlags[currentQ.id] = true;
    }
    onUpdateAttempt({ ...attempt, flags: nextFlags });
  }, [attempt, currentQ.id, onUpdateAttempt]);

  const goToIndex = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(total - 1, index));
      if (clamped === attempt.currentIndex) return;
      onUpdateAttempt({ ...attempt, currentIndex: clamped });
    },
    [attempt, onUpdateAttempt, total],
  );

  // Keyboard shortcuts: A/B/C/D or 1-4 select, ArrowLeft/ArrowRight navigate, F flag
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (confirmOpen) {
        if (e.key === 'Escape') setConfirmOpen(false);
        return;
      }
      if (guideOpen) {
        if (e.key === 'Escape') setGuideOpen(false);
        return;
      }
      if (drawerOpen) {
        if (e.key === 'Escape') setDrawerOpen(false);
        return;
      }
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      const key = e.key.toLowerCase();
      if (key === 'a' || key === '1') {
        e.preventDefault();
        handleSelectOption('A');
      } else if (key === 'b' || key === '2') {
        e.preventDefault();
        handleSelectOption('B');
      } else if (key === 'c' || key === '3') {
        e.preventDefault();
        handleSelectOption('C');
      } else if (key === 'd' || key === '4') {
        e.preventDefault();
        handleSelectOption('D');
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToIndex(attempt.currentIndex - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToIndex(attempt.currentIndex + 1);
      } else if (key === 'f') {
        e.preventDefault();
        handleToggleFlag();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [attempt.currentIndex, confirmOpen, drawerOpen, guideOpen, goToIndex, handleSelectOption, handleToggleFlag]);

  const handleMobileNavSelect = useCallback(
    (idx: number) => {
      goToIndex(idx);
      setDrawerOpen(false);
    },
    [goToIndex],
  );

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      {/* Dedicated Focus Mode sticky top bar with 2px bottom progress line */}
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              onClick={onExit}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg px-2 text-sm font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]"
              title="Katalogga chiqish (urinish saqlanadi)"
              aria-label="Katalogga chiqish"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Chiqish</span>
            </button>

            <div className="hidden h-5 w-px bg-[var(--border)] sm:block" aria-hidden="true" />

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[var(--text)]">{attempt.title}</p>
              <p className="hidden truncate text-xs text-[var(--text-muted)] sm:block">
                {getModeLabel(attempt.mode)}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Guide button strictly allowed ONLY in Practice mode */}
            {!isExam ? (
              <button
                type="button"
                onClick={() => setGuideOpen(true)}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 text-xs font-medium text-[var(--text)] transition-colors duration-150 hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent-fg)] sm:px-3 sm:text-sm"
                title={`Joriy mavzu (${currentQ.topicCode}) qo‘llanmasi`}
                aria-label="Qo‘llanmani ochish"
              >
                <BookOpen className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span className="hidden sm:inline">Qo‘llanma</span>
              </button>
            ) : null}

            <ExamTimer
              isExam={isExam}
              startedAt={attempt.startedAt}
              endsAt={attempt.endsAt}
              timeLimitSec={attempt.timeLimitSec}
              onTimeUp={handleTimeUp}
            />

            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors duration-150 hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]"
              aria-label={theme === 'dark' ? 'Yorug‘ rejim' : 'Qorong‘i rejim'}
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setConfirmOpen(true)}
              className="inline-flex h-9 items-center rounded-lg bg-[var(--text)] px-3 text-xs font-medium text-[var(--surface)] transition-opacity duration-150 hover:opacity-90 sm:px-3.5 sm:text-sm"
            >
              Yakunlash
            </button>
          </div>
        </div>

        {/* Hairline 2px progress track */}
        <div className="h-[2px] w-full bg-[var(--surface-subtle)]">
          <div
            className="h-full bg-[var(--accent)] transition-[width] duration-200 ease-out"
            style={{ width: `${progressPct}%` }}
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Test jarayoni"
          />
        </div>
      </header>

      {/* Main content */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 pb-24 pt-6 sm:px-6 lg:grid-cols-[1fr_260px] lg:pb-12 lg:pt-8">
        {/* Reading & interaction column */}
        <section className="mx-auto w-full max-w-3xl space-y-6 lg:mx-0">
          {/* Meta row */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-mono font-semibold tabular-nums text-[var(--text)]">
                Savol {attempt.currentIndex + 1} / {total}
              </span>
              <span className="text-[var(--border-strong)]" aria-hidden="true">
                ·
              </span>
              <span className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono font-medium tabular-nums text-[var(--text-secondary)]">
                {currentQ.topicCode}
              </span>
              <span className="text-[var(--text-muted)]">
                {getTypeLabel(currentQ.type)} · {getDifficultyLabel(currentQ.difficulty)}
              </span>
            </div>

            <button
              type="button"
              onClick={handleToggleFlag}
              className={`hidden h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors duration-150 lg:inline-flex ${
                isFlagged
                  ? 'border-[var(--warning-border)] bg-[var(--warning-soft)] text-[var(--warning-fg)]'
                  : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]'
              }`}
            >
              <Flag className="h-3.5 w-3.5" fill={isFlagged ? 'currentColor' : 'none'} />
              <span>{isFlagged ? 'Belgilangan' : 'Belgilash'}</span>
            </button>
          </div>

          {/* Question text */}
          <h1 className="text-[17px] font-medium leading-relaxed tracking-[-0.01em] text-[var(--text)] sm:text-[19px]">
            {currentQ.question}
          </h1>

          {/* Options list */}
          <div className="space-y-2.5" role="radiogroup" aria-label="Javob variantlari">
            {OPTION_KEYS.map((key) => {
              const isSelected = selected === key;
              const isCorrect = key === currentQ.correct;

              let btnClass =
                'border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)]';
              let kbdClass =
                'border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-secondary)]';

              if (showInstantFeedback) {
                if (isCorrect) {
                  btnClass =
                    'border-[var(--success-border)] bg-[var(--success-soft)] text-[var(--text)]';
                  kbdClass = 'border-[var(--success)] bg-[var(--success)] text-white';
                } else if (isSelected && !isCorrect) {
                  btnClass =
                    'border-[var(--danger-border)] bg-[var(--danger-soft)] text-[var(--text)]';
                  kbdClass = 'border-[var(--danger)] bg-[var(--danger)] text-white';
                } else {
                  btnClass =
                    'border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)] opacity-75';
                }
              } else if (isSelected) {
                btnClass =
                  'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text)]';
                kbdClass =
                  'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-on)]';
              }

              return (
                <button
                  key={key}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => handleSelectOption(key)}
                  disabled={showInstantFeedback}
                  className={`flex min-h-[56px] w-full items-center gap-3.5 rounded-xl border px-4 py-3.5 text-left transition-colors duration-150 ${btnClass} ${
                    showInstantFeedback ? 'cursor-default' : ''
                  }`}
                >
                  <kbd
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border font-mono text-xs font-semibold transition-colors duration-150 ${kbdClass}`}
                  >
                    {key}
                  </kbd>
                  <span className="flex-1 text-[15px] leading-snug">{currentQ.options[key]}</span>
                  {showInstantFeedback && isCorrect ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--success)]" />
                  ) : showInstantFeedback && isSelected && !isCorrect ? (
                    <XCircle className="h-5 w-5 shrink-0 text-[var(--danger)]" />
                  ) : null}
                </button>
              );
            })}
          </div>

          {/* Instant feedback (Practice mode) */}
          {showInstantFeedback ? (
            <div
              aria-live="polite"
              className={`rounded-xl border p-4 text-sm ${
                selected === currentQ.correct
                  ? 'border-[var(--success-border)] bg-[var(--success-soft)]'
                  : 'border-[var(--danger-border)] bg-[var(--danger-soft)]'
              }`}
            >
              <div
                className={`flex items-center gap-2 font-semibold ${
                  selected === currentQ.correct
                    ? 'text-[var(--success-fg)]'
                    : 'text-[var(--danger-fg)]'
                }`}
              >
                {selected === currentQ.correct ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    <span>To‘g‘ri javob</span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-4 w-4" />
                    <span>
                      Noto‘g‘ri — to‘g‘ri javob:{' '}
                      <span className="font-mono">{currentQ.correct}</span>
                    </span>
                  </>
                )}
              </div>
              <p className="mt-2 leading-relaxed text-[var(--text)]">{currentQ.explanation}</p>
              <p className="mt-2.5 inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-xs text-[var(--text-secondary)]">
                <BookOpen className="h-3.5 w-3.5" />
                {currentQ.source}
              </p>
            </div>
          ) : null}

          {/* Desktop bottom navigation bar */}
          <div className="hidden items-center justify-between gap-3 border-t border-[var(--border)] pt-5 lg:flex">
            <button
              type="button"
              disabled={attempt.currentIndex === 0}
              onClick={() => goToIndex(attempt.currentIndex - 1)}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 text-sm font-medium text-[var(--text)] transition-colors duration-150 hover:bg-[var(--surface-subtle)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" />
              Oldingi
            </button>

            <button
              type="button"
              onClick={handleToggleFlag}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg px-3.5 text-sm font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]"
            >
              <Flag className="h-4 w-4" fill={isFlagged ? 'currentColor' : 'none'} />
              <span>{isFlagged ? 'Belgini olish' : 'Keyinga qoldirish'}</span>
              <kbd className="rounded border border-[var(--border)] bg-[var(--surface-subtle)] px-1 py-0.5 font-mono text-[10px]">
                F
              </kbd>
            </button>

            {attempt.currentIndex < total - 1 ? (
              <button
                type="button"
                onClick={() => goToIndex(attempt.currentIndex + 1)}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--accent-on)] transition-colors duration-150 hover:bg-[var(--accent-hover)]"
              >
                Keyingi
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmOpen(true)}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--accent-on)] transition-colors duration-150 hover:bg-[var(--accent-hover)]"
              >
                Yakunlash
              </button>
            )}
          </div>
        </section>

        {/* Desktop sticky navigator sidebar */}
        <aside className="hidden space-y-3 lg:sticky lg:top-20 lg:block lg:self-start">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xs font-semibold uppercase tracking-wide text-[var(--text-secondary)]">
                Savollar
              </h2>
              <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                {answeredCount}/{total}
              </span>
            </div>

            <QuestionNavigator
              questions={attempt.questions}
              currentIndex={attempt.currentIndex}
              answers={attempt.answers}
              flags={attempt.flags}
              isExam={isExam}
              onSelect={goToIndex}
            />

            <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5 border-t border-[var(--border)] pt-3 text-xs text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-[var(--accent)]" />
                {answeredCount}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs border border-[var(--border-strong)] bg-[var(--bg)]" />
                {unansweredCount}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs border border-[var(--warning-border)] bg-[var(--warning-soft)]" />
                {flaggedCount}
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-[var(--border)] pt-3 font-mono text-[11px] text-[var(--text-muted)]">
              <span>A–D / 1–4</span>
              <span aria-hidden="true">·</span>
              <span>← / →</span>
              <span aria-hidden="true">·</span>
              <span>F</span>
            </div>
          </div>
        </aside>
      </div>

      {/* Mobile sticky bottom control bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border)] bg-[var(--surface)]/95 px-3 py-2.5 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-2">
          <button
            type="button"
            disabled={attempt.currentIndex === 0}
            onClick={() => goToIndex(attempt.currentIndex - 1)}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] disabled:opacity-40"
            aria-label="Oldingi savol"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={handleToggleFlag}
            className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border transition-colors duration-150 ${
              isFlagged
                ? 'border-[var(--warning-border)] bg-[var(--warning-soft)] text-[var(--warning-fg)]'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)]'
            }`}
            aria-label={isFlagged ? 'Belgini olib tashlash' : 'Keyinga qoldirish'}
          >
            <Flag className="h-4 w-4" fill={isFlagged ? 'currentColor' : 'none'} />
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Savollar navigatorini ochish"
            className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3 font-mono text-xs font-medium tabular-nums text-[var(--text)]"
          >
            <LayoutGrid className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
            <span>
              {answeredCount}/{total}
            </span>
          </button>

          {attempt.currentIndex < total - 1 ? (
            <button
              type="button"
              onClick={() => goToIndex(attempt.currentIndex + 1)}
              className="inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--accent-on)]"
            >
              <span>Keyingi</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmOpen(true)}
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-lg bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--accent-on)]"
            >
              Yakunlash
            </button>
          )}
        </div>
      </div>

      {/* Mobile slide-up navigator drawer */}
      {drawerOpen ? (
        <div className="fixed inset-0 z-50 flex flex-col justify-end lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Savollar navigatori"
            className="overlay-shadow relative z-10 max-h-[75vh] overflow-y-auto overscroll-contain rounded-t-2xl border-t border-[var(--border)] bg-[var(--surface)] p-5"
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold text-[var(--text)]">Savollar navigatori</h2>
                <p className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                  Javob: {answeredCount} · Qolgan: {unansweredCount} · Belgi: {flaggedCount}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)]"
                aria-label="Yopish"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <QuestionNavigator
              questions={attempt.questions}
              currentIndex={attempt.currentIndex}
              answers={attempt.answers}
              flags={attempt.flags}
              isExam={isExam}
              onSelect={handleMobileNavSelect}
            />
          </div>
        </div>
      ) : null}

      {/* Practice mode only: study-guide slide-over / mobile bottom sheet */}
      {!isExam ? (
        <GuideDrawer
          open={guideOpen}
          catalog={catalog}
          topicCode={currentQ.topicCode}
          onClose={handleCloseGuide}
        />
      ) : null}

      {/* Finish confirmation dialog */}
      {confirmOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overscroll-contain bg-black/50 p-4 backdrop-blur-xs">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="finish-dialog-title"
            className="overlay-shadow w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--warning-soft)] text-[var(--warning-fg)]">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <h3
                  id="finish-dialog-title"
                  className="text-base font-semibold text-[var(--text)]"
                >
                  Testni yakunlaysizmi?
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Yakunlangach umumiy natija va har bir savol tahlili ochiladi.
                </p>
              </div>
            </div>

            <dl className="mt-5 grid grid-cols-3 divide-x divide-[var(--border)] border-y border-[var(--border)] py-3 text-center">
              <div>
                <dt className="text-xs text-[var(--text-muted)]">Javob</dt>
                <dd className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-[var(--success)]">
                  {answeredCount}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--text-muted)]">Qolgan</dt>
                <dd className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-[var(--text)]">
                  {unansweredCount}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--text-muted)]">Belgi</dt>
                <dd className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-[var(--warning)]">
                  {flaggedCount}
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="h-10 rounded-lg px-4 text-sm font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]"
              >
                Davom etish
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmOpen(false);
                  onFinish(attempt);
                }}
                className="h-10 rounded-lg bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--accent-on)] transition-colors duration-150 hover:bg-[var(--accent-hover)]"
              >
                Ha, yakunlash
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
