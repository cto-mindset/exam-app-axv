import { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  FileJson,
  FileSpreadsheet,
  Flag,
  Home,
  Printer,
  RotateCcw,
  User,
  XCircle,
} from 'lucide-react';
import { OPTION_KEYS, type CatalogData, type CompletedResult } from '../types/test';
import { GuideDrawer } from './GuideDrawer';
import { downloadResultCsv, downloadResultJson } from '../lib/export';
import {
  formatDateTime,
  formatDuration,
  getDifficultyLabel,
  getModeLabel,
  getResultStatus,
  getTypeLabel,
} from '../lib/format';

type ReviewFilter = 'all' | 'wrong' | 'flagged' | 'correct';

interface ResultViewProps {
  catalog: CatalogData;
  result: CompletedResult;
  onRetryWrong: () => void;
  onRetake: () => void;
  onGoHome: () => void;
}

function barColor(percent: number): string {
  if (percent >= 80) return 'var(--success-bar)';
  if (percent >= 60) return 'var(--warning-bar)';
  return 'var(--danger-bar)';
}

function statusPillStyle(tone: 'emerald' | 'blue' | 'amber' | 'rose'): string {
  switch (tone) {
    case 'emerald':
      return 'border-[var(--success-border)] bg-[var(--success-soft)] text-[var(--success-fg)]';
    case 'blue':
      return 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-fg)]';
    case 'amber':
      return 'border-[var(--warning-border)] bg-[var(--warning-soft)] text-[var(--warning-fg)]';
    case 'rose':
      return 'border-[var(--danger-border)] bg-[var(--danger-soft)] text-[var(--danger-fg)]';
  }
}

export function ResultView({
  catalog,
  result,
  onRetryWrong,
  onRetake,
  onGoHome,
}: ResultViewProps) {
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const [guideTopic, setGuideTopic] = useState<string | null>(null);
  const status = getResultStatus(result.percent);
  const missedCount = result.wrongCount + result.unansweredCount;
  const flaggedCount = useMemo(
    () => result.questions.filter((q) => Boolean(result.flags[q.id])).length,
    [result.questions, result.flags],
  );

  const reviewItems = useMemo(() => {
    return result.questions
      .map((q, index) => ({
        q,
        index,
        selected: result.answers[q.id] ?? null,
        flagged: Boolean(result.flags[q.id]),
        isCorrect: result.answers[q.id] === q.correct,
      }))
      .filter((item) => {
        if (filter === 'wrong') return !item.isCorrect;
        if (filter === 'flagged') return item.flagged;
        if (filter === 'correct') return item.isCorrect;
        return true;
      });
  }, [result, filter]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
      {/* Main Summary Panel */}
      <section className="print-card overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] studio-shadow">
        <div className="flex flex-col justify-between gap-5 px-5 py-6 sm:flex-row sm:items-center sm:px-6">
          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span
                className={`inline-flex items-center rounded-md border px-2 py-0.5 font-semibold ${statusPillStyle(
                  status.tone,
                )}`}
              >
                {status.label}
              </span>
              <span className="text-[var(--text-muted)]">{getModeLabel(result.mode)}</span>
              <span className="text-[var(--border-strong)]" aria-hidden="true">
                ·
              </span>
              <span className="font-mono tabular-nums text-[var(--text-muted)]">
                {formatDateTime(result.completedAt)}
              </span>
            </div>

            <h1 className="text-xl font-semibold tracking-[-0.02em] text-[var(--text)] sm:text-2xl">
              {result.title}
            </h1>

            {result.studentName || result.studentGroup ? (
              <p className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)]">
                <User className="h-4 w-4 text-[var(--text-muted)]" />
                <span>
                  {result.studentName || 'O‘quvchi'}
                  {result.studentGroup ? ` · ${result.studentGroup}` : ''}
                </span>
              </p>
            ) : null}
          </div>

          <div className="shrink-0 sm:text-right">
            <p className="font-mono text-4xl font-bold leading-none tracking-[-0.03em] tabular-nums text-[var(--text)] sm:text-5xl">
              {result.percent}%
            </p>
            <p className="mt-1.5 font-mono text-xs tabular-nums text-[var(--text-muted)]">
              {result.correctCount} / {result.total} ball
            </p>
          </div>
        </div>

        {/* Hairline 4-metric strip (no nested boxes) */}
        <dl className="grid grid-cols-2 divide-x divide-y divide-[var(--border)] border-y border-[var(--border)] bg-[var(--bg)] sm:grid-cols-4 sm:divide-y-0">
          <div className="px-5 py-3.5">
            <dt className="text-xs text-[var(--text-muted)]">To‘g‘ri</dt>
            <dd className="mt-0.5 font-mono text-xl font-semibold tabular-nums text-[var(--success)]">
              {result.correctCount}
            </dd>
          </div>
          <div className="px-5 py-3.5">
            <dt className="text-xs text-[var(--text-muted)]">Noto‘g‘ri</dt>
            <dd className="mt-0.5 font-mono text-xl font-semibold tabular-nums text-[var(--danger)]">
              {result.wrongCount}
            </dd>
          </div>
          <div className="px-5 py-3.5">
            <dt className="text-xs text-[var(--text-muted)]">Tashlab ketilgan</dt>
            <dd className="mt-0.5 font-mono text-xl font-semibold tabular-nums text-[var(--text)]">
              {result.unansweredCount}
            </dd>
          </div>
          <div className="px-5 py-3.5">
            <dt className="text-xs text-[var(--text-muted)]">Sarflangan vaqt</dt>
            <dd className="mt-0.5 font-mono text-xl font-semibold tabular-nums text-[var(--text)]">
              {formatDuration(result.spentSec)}
            </dd>
          </div>
        </dl>

        {/* Action bar — strict hierarchy: 1 primary, secondary outlines, ghost utilities */}
        <div className="no-print flex flex-wrap items-center gap-2 px-5 py-4 sm:px-6">
          {missedCount > 0 ? (
            <button
              type="button"
              onClick={onRetryWrong}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--accent-on)] transition-colors duration-150 hover:bg-[var(--accent-hover)]"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Faqat xatolarni qayta yechish</span>
              <span className="font-mono text-xs tabular-nums opacity-85">({missedCount})</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onRetake}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--accent-on)] transition-colors duration-150 hover:bg-[var(--accent-hover)]"
            >
              <RotateCcw className="h-4 w-4" />
              Qayta ishlash
            </button>
          )}

          {missedCount > 0 ? (
            <button
              type="button"
              onClick={onRetake}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 text-sm font-medium text-[var(--text)] transition-colors duration-150 hover:bg-[var(--surface-subtle)]"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[var(--text-muted)]" />
              Qayta ishlash
            </button>
          ) : null}

          <button
            type="button"
            onClick={() => downloadResultCsv(result)}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 text-sm font-medium text-[var(--text)] transition-colors duration-150 hover:bg-[var(--surface-subtle)]"
          >
            <FileSpreadsheet className="h-4 w-4 text-[var(--text-muted)]" />
            CSV
          </button>

          <button
            type="button"
            onClick={() => downloadResultJson(result)}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 text-sm font-medium text-[var(--text)] transition-colors duration-150 hover:bg-[var(--surface-subtle)]"
          >
            <FileJson className="h-4 w-4 text-[var(--text-muted)]" />
            JSON
          </button>

          <div className="flex items-center gap-1 sm:ml-auto">
            <button
              type="button"
              onClick={() => window.print()}
              aria-label="Natijani chop etish"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Chop etish</span>
            </button>

            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]"
            >
              <Home className="h-4 w-4" />
              Katalog
            </button>
          </div>
        </div>
      </section>

      {/* Topic breakdown — horizontal bar chart */}
      <section className="print-card overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
        <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4 sm:px-6">
          <h2 className="text-base font-semibold tracking-[-0.015em] text-[var(--text)]">
            Mavzular kesimida natija
          </h2>
          <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
            {result.topicBreakdown.length} mavzu
          </span>
        </div>

        <ul className="divide-y divide-[var(--border)]">
          {result.topicBreakdown.map((row) => (
            <li key={row.topicCode} className="px-5 py-3.5 sm:px-6">
              <div className="flex items-baseline justify-between gap-3">
                <p className="min-w-0 text-sm text-[var(--text)]">
                  <span className="mr-2 font-mono text-xs font-semibold tabular-nums text-[var(--text-secondary)]">
                    {row.topicCode}
                  </span>
                  <span className="font-medium">{row.topicTitle}</span>
                </p>
                <div className="flex shrink-0 items-baseline gap-2.5 font-mono text-xs tabular-nums">
                  <span className="text-[var(--text-muted)]">
                    {row.correct}/{row.total}
                  </span>
                  <span className="w-9 text-right font-semibold text-[var(--text)]">
                    {row.percent}%
                  </span>
                </div>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
                <div
                  className="h-full rounded-full transition-[width] duration-300"
                  style={{
                    width: `${row.percent}%`,
                    backgroundColor: barColor(row.percent),
                  }}
                />
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Question-by-question review */}
      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-semibold tracking-[-0.015em] text-[var(--text)]">
            Savollar tahlili
          </h2>

          <div
            className="no-scrollbar no-print flex items-center gap-1 overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-1"
            role="tablist"
            aria-label="Tahlil filtrlari"
          >
            {(
              [
                { id: 'all', label: 'Barchasi', count: result.total },
                { id: 'wrong', label: 'Xatolar', count: missedCount },
                { id: 'flagged', label: 'Belgilangan', count: flaggedCount },
                { id: 'correct', label: 'To‘g‘ri', count: result.correctCount },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`shrink-0 rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150 sm:text-sm ${
                    active
                      ? 'bg-[var(--surface)] text-[var(--text)] studio-shadow'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text)]'
                  }`}
                >
                  {tab.label}{' '}
                  <span className="font-mono text-[11px] tabular-nums opacity-70">
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {reviewItems.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--surface)] px-6 py-10 text-center text-sm text-[var(--text-muted)]">
            Ushbu filtr bo‘yicha savollar mavjud emas.
          </div>
        ) : (
          <div className="divide-y divide-[var(--border)] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
            {reviewItems.map(({ q, index, selected, flagged, isCorrect }) => (
              <article key={q.id} className="print-card space-y-4 p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono font-semibold tabular-nums text-[var(--text)]">
                      #{index + 1}
                    </span>
                    <span className="rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-1.5 py-0.5 font-mono tabular-nums text-[var(--text-secondary)]">
                      {q.topicCode}
                    </span>
                    <span className="text-[var(--text-muted)]">
                      {getTypeLabel(q.type)} · {getDifficultyLabel(q.difficulty)}
                    </span>
                    {flagged ? (
                      <span className="inline-flex items-center gap-1 rounded-md border border-[var(--warning-border)] bg-[var(--warning-soft)] px-1.5 py-0.5 font-medium text-[var(--warning-fg)]">
                        <Flag className="h-3 w-3" fill="currentColor" />
                        Belgilangan
                      </span>
                    ) : null}
                  </div>

                  {isCorrect ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-[var(--success)]">
                      <CheckCircle2 className="h-4 w-4" />
                      To‘g‘ri
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-semibold text-[var(--danger)]">
                      <XCircle className="h-4 w-4" />
                      {selected ? 'Noto‘g‘ri' : 'Tashlab ketilgan'}
                    </span>
                  )}
                </div>

                <h3 className="max-w-3xl text-base font-medium leading-relaxed text-[var(--text)]">
                  {q.question}
                </h3>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {OPTION_KEYS.map((key) => {
                    const isOptCorrect = key === q.correct;
                    const isOptChosen = key === selected;

                    let cls =
                      'border-[var(--border)] bg-[var(--bg)] text-[var(--text-secondary)]';
                    let badge = 'text-[var(--text-muted)]';

                    if (isOptCorrect) {
                      cls =
                        'border-[var(--success-border)] bg-[var(--success-soft)] text-[var(--text)] font-medium';
                      badge = 'text-[var(--success-fg)]';
                    } else if (isOptChosen && !isOptCorrect) {
                      cls =
                        'border-[var(--danger-border)] bg-[var(--danger-soft)] text-[var(--text)]';
                      badge = 'text-[var(--danger-fg)]';
                    }

                    return (
                      <div
                        key={key}
                        className={`flex items-start gap-2.5 rounded-lg border px-3 py-2.5 text-sm ${cls}`}
                      >
                        <span className={`shrink-0 font-mono text-xs font-semibold pt-0.5 ${badge}`}>
                          {key}
                        </span>
                        <span className="flex-1 leading-snug">{q.options[key]}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="rounded-lg bg-[var(--surface-subtle)] p-3.5 text-sm">
                  <p className="leading-relaxed text-[var(--text)]">
                    <span className="font-semibold">Izoh: </span>
                    {q.explanation}
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                    <p className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-xs text-[var(--text-secondary)]">
                      <BookOpen className="h-3.5 w-3.5" />
                      {q.source}
                    </p>
                    <button
                      type="button"
                      onClick={() => setGuideTopic(q.topicCode)}
                      className="no-print inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-[var(--accent-fg)] transition-colors duration-150 hover:bg-[var(--accent-soft)]"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>Qo‘llanmani ochish ({q.topicCode})</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <GuideDrawer
        open={guideTopic !== null}
        catalog={catalog}
        topicCode={guideTopic}
        onClose={() => setGuideTopic(null)}
      />
    </div>
  );
}
