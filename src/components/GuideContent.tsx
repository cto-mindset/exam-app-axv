import { useEffect, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Check,
  Clock,
  FileText,
  Lightbulb,
  Wrench,
} from 'lucide-react';
import type { GuideLoadResult, TopicGuide, TopicMeta } from '../types/test';
import { getGuideChecklist, toggleGuideChecklistStep } from '../lib/storage';
import { TopicDiagram } from './diagrams/TopicDiagram';

interface GuideContentProps {
  loading: boolean;
  result: GuideLoadResult | null;
  topicMeta?: TopicMeta;
  onRetry?: () => void;
  compact?: boolean;
}

function GuideSkeleton() {
  return (
    <div className="space-y-5" aria-busy="true" aria-label="Qo‘llanma yuklanmoqda">
      <div className="space-y-2">
        <div className="skeleton h-4 w-32 rounded" />
        <div className="skeleton h-7 w-4/5 rounded-lg" />
      </div>
      <div className="skeleton h-24 w-full rounded-xl" />
      <div className="space-y-2">
        <div className="skeleton h-4 w-full rounded" />
        <div className="skeleton h-4 w-11/12 rounded" />
        <div className="skeleton h-4 w-4/5 rounded" />
      </div>
      <div className="skeleton h-32 w-full rounded-xl" />
    </div>
  );
}

function GuideArticle({ guide, compact }: { guide: TopicGuide; compact: boolean }) {
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>(() =>
    getGuideChecklist(guide.topic),
  );

  useEffect(() => {
    setCheckedSteps(getGuideChecklist(guide.topic));
  }, [guide.topic]);

  const handleToggle = (index: number) => {
    setCheckedSteps(toggleGuideChecklistStep(guide.topic, index));
  };

  const completedCount = guide.practice_task.steps.filter((_, i) => checkedSteps[i]).length;
  const totalSteps = guide.practice_task.steps.length;

  return (
    <article className={`mx-auto w-full max-w-3xl ${compact ? 'space-y-6' : 'space-y-8'}`}>
      {/* Meta & Title */}
      <header className="space-y-3 border-b border-[var(--border)] pb-5">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs tabular-nums text-[var(--text-muted)]">
          <span className="rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-2 py-0.5 font-semibold text-[var(--text)]">
            {guide.topic}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            ~{guide.read_time_min} daq o‘qish
          </span>
          <span className="text-[var(--border-strong)]" aria-hidden="true">
            ·
          </span>
          <span className="inline-flex items-center gap-1">
            <FileText className="h-3.5 w-3.5" />
            {guide.source_pages}
          </span>
        </div>

        <h2
          className={`font-semibold tracking-[-0.02em] text-[var(--text)] ${
            compact ? 'text-lg leading-snug sm:text-xl' : 'text-xl leading-snug sm:text-2xl'
          }`}
        >
          {guide.title}
        </h2>
      </header>

      {/* Summary callout */}
      <section className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4 sm:p-5">
        <p className="text-sm font-semibold text-[var(--accent-fg)]">Qisqa xulosa</p>
        <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--text)]">{guide.summary}</p>
      </section>

      {/* Topic SVG diagram */}
      <TopicDiagram topic={guide.topic} />

      {/* Key points */}
      <section className="space-y-3">
        <h3 className="text-base font-semibold tracking-[-0.01em] text-[var(--text)]">
          Asosiy nuqtalar
        </h3>
        <ul className="space-y-2.5">
          {guide.key_points.map((point, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 text-[15px] leading-relaxed text-[var(--text)]"
            >
              <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[var(--surface-subtle)] font-mono text-[11px] font-semibold tabular-nums text-[var(--text-secondary)]">
                {idx + 1}
              </span>
              <span className="flex-1">{point}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Comparisons */}
      <section className="space-y-3">
        <h3 className="text-base font-semibold tracking-[-0.01em] text-[var(--text)]">
          Taqqoslashlar
        </h3>
        <div className="space-y-3">
          {guide.comparisons.map((comp, idx) => (
            <div
              key={idx}
              className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]"
            >
              <p className="border-b border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-2 text-xs font-semibold text-[var(--text-secondary)]">
                {comp.title}
              </p>
              <div className="grid grid-cols-1 divide-y divide-[var(--border)] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                <div className="p-4">
                  <p className="text-xs font-semibold text-[var(--success-fg)]">
                    {comp.left_label}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--text)]">{comp.left_text}</p>
                </div>
                <div className="p-4">
                  <p className="text-xs font-semibold text-[var(--text-secondary)]">
                    {comp.right_label}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--text)]">
                    {comp.right_text}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Practical examples */}
      <section className="space-y-3">
        <h3 className="flex items-center gap-2 text-base font-semibold tracking-[-0.01em] text-[var(--text)]">
          <Lightbulb className="h-4 w-4 text-[var(--accent)]" />
          Amaliy misollar
        </h3>
        <div className="divide-y divide-[var(--border)] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
          {guide.examples.map((ex, idx) => (
            <div key={idx} className="p-4">
              <p className="text-sm font-semibold text-[var(--text)]">{ex.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                {ex.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Common mistakes */}
      <section className="space-y-3">
        <h3 className="text-base font-semibold tracking-[-0.01em] text-[var(--text)]">
          Ko‘p uchraydigan xatolar
        </h3>
        <div className="divide-y divide-[var(--border)] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
          {guide.common_mistakes.map((item, idx) => (
            <div key={idx} className="space-y-1.5 p-4 text-sm">
              <p className="font-medium text-[var(--danger-fg)]">Xato: {item.mistake}</p>
              <p className="leading-relaxed text-[var(--text)]">
                <span className="font-semibold text-[var(--success-fg)]">Yechim: </span>
                {item.fix}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive practice task checklist */}
      <section className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-3">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
            <Wrench className="h-4 w-4 text-[var(--accent)]" />
            Mini-vazifa: {guide.practice_task.title}
          </h3>
          <span className="font-mono text-xs font-medium tabular-nums text-[var(--text-secondary)]">
            {completedCount}/{totalSteps}
          </span>
        </div>

        <ul className="divide-y divide-[var(--border)]">
          {guide.practice_task.steps.map((step, idx) => {
            const done = Boolean(checkedSteps[idx]);
            return (
              <li key={idx}>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={done}
                  onClick={() => handleToggle(idx)}
                  className="flex min-h-[48px] w-full items-start gap-3 px-4 py-3 text-left transition-colors duration-150 hover:bg-[var(--surface-subtle)]"
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors duration-150 ${
                      done
                        ? 'border-[var(--success)] bg-[var(--success)] text-white'
                        : 'border-[var(--border-strong)] bg-[var(--bg)]'
                    }`}
                  >
                    {done ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : null}
                  </span>
                  <span
                    className={`flex-1 text-sm leading-relaxed ${
                      done ? 'text-[var(--text-muted)] line-through' : 'text-[var(--text)]'
                    }`}
                  >
                    {step}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Glossary */}
      <section className="space-y-3">
        <h3 className="text-base font-semibold tracking-[-0.01em] text-[var(--text)]">
          Atamalar lug‘ati
        </h3>
        <dl className="divide-y divide-[var(--border)] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
          {guide.glossary.map((g, idx) => (
            <div key={idx} className="grid grid-cols-1 gap-1 p-4 sm:grid-cols-[200px_1fr] sm:gap-4">
              <dt className="text-sm font-semibold text-[var(--text)]">{g.term}</dt>
              <dd className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {g.definition}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </article>
  );
}

export function GuideContent({
  loading,
  result,
  topicMeta,
  onRetry,
  compact = false,
}: GuideContentProps) {
  if (loading) {
    return <GuideSkeleton />;
  }

  if (!result || result.status === 'not-ready') {
    return (
      <div className="mx-auto max-w-2xl rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--surface-subtle)]/60 px-6 py-12 text-center">
        <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]">
          <BookOpen className="h-5 w-5" />
        </div>
        <h3 className="mt-3 text-base font-semibold text-[var(--text)]">
          {topicMeta ? `${topicMeta.topic}. ` : ''}Qo‘llanma tayyorlanmoqda
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
          Ushbu mavzu bo‘yicha qisqa konspekt, taqqoslashlar va lug‘at tez orada qo‘shiladi.
          Hozircha test savollarini yechishda davom etishingiz mumkin.
        </p>
      </div>
    );
  }

  if (result.status === 'error') {
    return (
      <div className="mx-auto max-w-2xl rounded-xl border border-[var(--danger-border)] bg-[var(--danger-soft)] p-5 text-[var(--danger-fg)]">
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
          <div className="space-y-2">
            <p className="text-sm font-medium">{result.message}</p>
            {onRetry ? (
              <button
                type="button"
                onClick={onRetry}
                className="h-8 rounded-lg border border-[var(--danger-border)] bg-[var(--surface)] px-3 text-xs font-medium text-[var(--text)] hover:bg-[var(--surface-subtle)]"
              >
                Qayta urinish
              </button>
            ) : null}
          </div>
        </div>
      </div>
    );
  }

  return <GuideArticle guide={result.guide} compact={compact} />;
}
