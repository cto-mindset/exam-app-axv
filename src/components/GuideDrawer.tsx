import { memo, useEffect, useState } from 'react';
import { BookOpen, X } from 'lucide-react';
import type { CatalogData, GuideLoadResult } from '../types/test';
import { loadGuideForTopic } from '../lib/guideLoader';
import { GuideContent } from './GuideContent';

interface GuideDrawerProps {
  open: boolean;
  catalog: CatalogData;
  topicCode: string | null;
  onClose: () => void;
}

/**
 * Responsive study-guide overlay:
 * - Desktop (>= lg): right-hand slide-over panel
 * - Mobile (< lg): bottom sheet (max 86vh)
 */
export const GuideDrawer = memo(function GuideDrawer({
  open,
  catalog,
  topicCode,
  onClose,
}: GuideDrawerProps) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GuideLoadResult | null>(null);
  const [retryToken, setRetryToken] = useState(0);

  const topicMeta = topicCode ? catalog.topics.find((t) => t.topic === topicCode) : undefined;

  useEffect(() => {
    if (!open || !topicCode) return;
    const controller = new AbortController();
    setLoading(true);
    loadGuideForTopic(catalog, topicCode, controller.signal)
      .then((res) => {
        if (controller.signal.aborted) return;
        setResult(res);
        setLoading(false);
      })
      .catch(() => {
        // Ignore aborted fetch when switching topics or closing drawer
      });
    return () => {
      controller.abort();
    };
  }, [open, catalog, topicCode, retryToken]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open || !topicCode) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-end lg:flex-row lg:justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer / Bottom Sheet */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Qo‘llanma: ${topicCode}`}
        className="overlay-shadow relative z-10 flex max-h-[86vh] w-full flex-col rounded-t-2xl border-t border-[var(--border)] bg-[var(--surface)] lg:h-full lg:max-h-none lg:max-w-xl lg:rounded-none lg:border-l lg:border-t-0"
      >
        {/* Mobile drag affordance */}
        <div className="flex justify-center pt-2 lg:hidden" aria-hidden="true">
          <div className="h-1 w-10 rounded-full bg-[var(--border-strong)]" />
        </div>

        {/* Sticky drawer header */}
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-2">
            <BookOpen className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
            <span className="truncate text-sm font-semibold text-[var(--text)]">
              Qo‘llanma · <span className="font-mono">{topicCode}</span>
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors duration-150 hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]"
            aria-label="Qo‘llanmani yopish"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-5 sm:px-6">
          <GuideContent
            loading={loading}
            result={result}
            topicMeta={topicMeta}
            compact
            onRetry={() => setRetryToken((n) => n + 1)}
          />
        </div>
      </div>
    </div>
  );
});
