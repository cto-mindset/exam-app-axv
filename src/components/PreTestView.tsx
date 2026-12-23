import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, BookOpen, BookOpenCheck, Clock, Play, Timer } from 'lucide-react';
import type {
  CatalogData,
  Difficulty,
  PreparedQuestion,
  TestMode,
  TestSessionConfig,
  TestTarget,
} from '../types/test';
import { loadTargetQuestions } from '../lib/testLoader';
import { loadStudentInfo } from '../lib/storage';
import { getDifficultyLabel } from '../lib/format';

interface PreTestViewProps {
  catalog: CatalogData;
  target: TestTarget;
  initialDifficulty: Difficulty | 'all';
  onCancel: () => void;
  onOpenGuide: (topicCode: string) => void;
  onStart: (questions: PreparedQuestion[], config: TestSessionConfig) => void;
}

function ToggleRow({
  checked,
  onChange,
  title,
  description,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div className="min-w-0">
        <p className="text-sm font-medium text-[var(--text)]">{title}</p>
        <p className="text-xs text-[var(--text-muted)]">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={title}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors duration-150 ${
          checked
            ? 'border-[var(--accent)] bg-[var(--accent)]'
            : 'border-[var(--border-strong)] bg-[var(--surface-subtle)]'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform duration-150 ${
            checked ? 'translate-x-5.5' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );
}

export function PreTestView({
  catalog,
  target,
  initialDifficulty,
  onCancel,
  onOpenGuide,
  onStart,
}: PreTestViewProps) {
  const guideTopicCode =
    target.kind === 'topic-variant'
      ? target.topicCode
      : target.kind === 'sample'
        ? '1.1'
        : null;
  const savedStudent = useMemo(() => loadStudentInfo(), []);

  const [questions, setQuestions] = useState<PreparedQuestion[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [reloadToken, setReloadToken] = useState(0);

  const [mode, setMode] = useState<TestMode>(
    target.kind === 'retry-wrong'
      ? 'practice'
      : target.kind === 'preset' && target.presetId.includes('mixed')
        ? 'practice'
        : 'exam',
  );
  const [shuffleQuestions, setShuffleQuestions] = useState<boolean>(
    target.kind === 'preset' ? target.defaultShuffleQuestions : true,
  );
  const [shuffleOptions, setShuffleOptions] = useState<boolean>(
    target.kind === 'preset' ? target.defaultShuffleOptions : true,
  );
  const [difficultyFilter, setDifficultyFilter] = useState<Difficulty | 'all'>(
    target.kind === 'retry-wrong' ? 'all' : initialDifficulty,
  );
  const [studentName, setStudentName] = useState(savedStudent.name);
  const [studentGroup, setStudentGroup] = useState(savedStudent.group);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    loadTargetQuestions(catalog, target, controller.signal)
      .then((loaded) => {
        if (controller.signal.aborted) return;
        setQuestions(loaded);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setError(err instanceof Error ? err.message : 'Savollarni yuklab bo‘lmadi.');
        setLoading(false);
      });
    return () => {
      controller.abort();
    };
  }, [catalog, target, reloadToken]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      const el = e.target as HTMLElement | null;
      if (
        el &&
        (el.tagName === 'INPUT' ||
          el.tagName === 'TEXTAREA' ||
          el.tagName === 'SELECT' ||
          el.isContentEditable)
      ) {
        return;
      }
      onCancel();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onCancel]);

  const diffCounts = useMemo(() => {
    const counts: Record<Difficulty, number> = { easy: 0, medium: 0, hard: 0 };
    (questions ?? []).forEach((q) => {
      counts[q.difficulty] += 1;
    });
    return counts;
  }, [questions]);

  const filteredQuestions = useMemo(() => {
    if (!questions) return [];
    if (difficultyFilter === 'all') return questions;
    return questions.filter((q) => q.difficulty === difficultyFilter);
  }, [questions, difficultyFilter]);

  const handleStart = () => {
    if (filteredQuestions.length === 0) return;
    onStart(filteredQuestions, {
      mode,
      shuffleQuestions,
      shuffleOptions,
      difficultyFilter,
      studentName: studentName.trim(),
      studentGroup: studentGroup.trim(),
    });
  };

  return (
    <div className="mx-auto max-w-xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] studio-shadow">
        {/* Header */}
        <div className="border-b border-[var(--border)] px-5 py-5 sm:px-6">
          <h1 className="text-xl font-semibold tracking-[-0.02em] text-[var(--text)]">
            {target.title}
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">{target.subtitle}</p>

          {!loading && !error && questions ? (
            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs tabular-nums text-[var(--text-muted)]">
                <span>{questions.length} savol</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {target.recommendedTimeMin} daq
                </span>
                {questions.length > 0 ? (
                  <span>
                    O:{diffCounts.easy} · O‘:{diffCounts.medium} · Q:{diffCounts.hard}
                  </span>
                ) : null}
              </div>

              {guideTopicCode ? (
                <button
                  type="button"
                  onClick={() => onOpenGuide(guideTopicCode)}
                  className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium text-[var(--accent-fg)] transition-colors duration-150 hover:bg-[var(--accent-soft)]"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Qo‘llanmani o‘qish</span>
                </button>
              ) : null}
            </div>
          ) : null}
        </div>

        <div className="divide-y divide-[var(--border)] px-5 sm:px-6">
          {loading ? (
            <div className="space-y-4 py-6" aria-busy="true" aria-label="Savollar yuklanmoqda">
              <div className="skeleton h-12 w-full rounded-xl" />
              <div className="skeleton h-12 w-full rounded-xl" />
              <div className="skeleton h-8 w-2/3 rounded-lg" />
              <div className="skeleton h-11 w-full rounded-xl" />
            </div>
          ) : error ? (
            <div className="py-6">
              <div className="flex items-start gap-3 rounded-xl border border-[var(--danger-border)] bg-[var(--danger-soft)] p-4 text-[var(--danger-fg)]">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                <div className="space-y-2.5">
                  <p className="text-sm font-medium">{error}</p>
                  <button
                    type="button"
                    onClick={() => setReloadToken((n) => n + 1)}
                    className="h-8 rounded-lg border border-[var(--danger-border)] bg-[var(--surface)] px-3 text-xs font-medium text-[var(--text)] hover:bg-[var(--surface-subtle)]"
                  >
                    Qayta urinish
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* Mode selector */}
              <div className="space-y-3 py-5">
                <h2 className="text-sm font-semibold text-[var(--text)]">Rejim</h2>
                <div
                  className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                  role="radiogroup"
                  aria-label="Test rejimi"
                >
                  <button
                    type="button"
                    role="radio"
                    aria-checked={mode === 'practice'}
                    onClick={() => setMode('practice')}
                    className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition-colors duration-150 ${
                      mode === 'practice'
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                        : 'border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface-subtle)]'
                    }`}
                  >
                    <BookOpenCheck
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        mode === 'practice' ? 'text-[var(--accent-fg)]' : 'text-[var(--text-muted)]'
                      }`}
                    />
                    <div>
                      <p className="text-sm font-semibold text-[var(--text)]">Mashq rejimi</p>
                      <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                        Javobdan so‘ng darhol izoh va manba.
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    role="radio"
                    aria-checked={mode === 'exam'}
                    onClick={() => setMode('exam')}
                    className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition-colors duration-150 ${
                      mode === 'exam'
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                        : 'border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface-subtle)]'
                    }`}
                  >
                    <Timer
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        mode === 'exam' ? 'text-[var(--accent-fg)]' : 'text-[var(--text-muted)]'
                      }`}
                    />
                    <div>
                      <p className="text-sm font-semibold text-[var(--text)]">Real imtihon</p>
                      <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                        Taymer va izohlarsiz nazorat muhiti.
                      </p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Difficulty filter */}
              <div className="space-y-3 py-5">
                <h2 className="text-sm font-semibold text-[var(--text)]">Qiyinlik darajasi</h2>
                <div className="flex flex-wrap gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-1">
                  {(['all', 'easy', 'medium', 'hard'] as const).map((level) => {
                    const count =
                      level === 'all' ? (questions?.length ?? 0) : diffCounts[level];
                    const selected = difficultyFilter === level;
                    const disabled = level !== 'all' && count === 0;
                    return (
                      <button
                        key={level}
                        type="button"
                        disabled={disabled}
                        onClick={() => setDifficultyFilter(level)}
                        className={`flex-1 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 sm:text-sm ${
                          selected
                            ? 'bg-[var(--surface)] text-[var(--text)] studio-shadow'
                            : disabled
                              ? 'cursor-not-allowed text-[var(--text-muted)] opacity-50'
                              : 'text-[var(--text-secondary)] hover:text-[var(--text)]'
                        }`}
                      >
                        {level === 'all' ? 'Barchasi' : getDifficultyLabel(level)}{' '}
                        <span className="font-mono text-[11px] tabular-nums opacity-75">
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Shuffle switches */}
              <div className="py-2">
                <div className="divide-y divide-[var(--border)]">
                  <ToggleRow
                    checked={shuffleQuestions}
                    onChange={setShuffleQuestions}
                    title="Savollar tartibini aralashtirish"
                    description="Har bir urinishda savollar tasodifiy ketma-ketlikda chiqadi"
                  />
                  <ToggleRow
                    checked={shuffleOptions}
                    onChange={setShuffleOptions}
                    title="A / B / C / D variantlarni aralashtirish"
                    description="To‘g‘ri javob harfi avtomatik ravishda mos ravishda yangilanadi"
                  />
                </div>
              </div>

              {/* Optional student info */}
              <div className="space-y-2.5 py-5">
                <h2 className="text-sm font-semibold text-[var(--text)]">
                  O‘quvchi ma’lumotlari{' '}
                  <span className="font-normal text-[var(--text-muted)]">(ixtiyoriy)</span>
                </h2>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="pretest-student-name" className="sr-only">
                      Ism-familiya
                    </label>
                    <input
                      id="pretest-student-name"
                      name="studentName"
                      type="text"
                      autoComplete="name"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Ism-familiya"
                      className="h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] transition-colors duration-150 focus:border-[var(--accent)] focus:bg-[var(--surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/35"
                    />
                  </div>
                  <div>
                    <label htmlFor="pretest-student-group" className="sr-only">
                      Guruh / sinf
                    </label>
                    <input
                      id="pretest-student-group"
                      name="studentGroup"
                      type="text"
                      autoComplete="organization"
                      value={studentGroup}
                      onChange={(e) => setStudentGroup(e.target.value)}
                      placeholder="Guruh / sinf"
                      className="h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] transition-colors duration-150 focus:border-[var(--accent)] focus:bg-[var(--surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/35"
                    />
                  </div>
                </div>
              </div>

              {filteredQuestions.length === 0 ? (
                <div className="py-4">
                  <p className="rounded-lg border border-[var(--warning-border)] bg-[var(--warning-soft)] px-3.5 py-2.5 text-sm text-[var(--warning-fg)]">
                    Tanlangan daraja bo‘yicha savollar yo‘q. Boshqa qiyinlikni tanlang.
                  </p>
                </div>
              ) : null}

              {/* Footer actions */}
              <div className="flex flex-col-reverse gap-2 py-5 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={onCancel}
                  className="inline-flex h-11 items-center justify-center rounded-lg px-4 text-sm font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]"
                >
                  Ortga qaytish
                </button>

                <button
                  type="button"
                  disabled={filteredQuestions.length === 0}
                  onClick={handleStart}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-6 text-sm font-semibold text-[var(--accent-on)] transition-colors duration-150 hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <Play className="h-4 w-4" />
                  <span>Testni boshlash</span>
                  <span className="font-mono text-xs tabular-nums opacity-85">
                    ({filteredQuestions.length})
                  </span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
