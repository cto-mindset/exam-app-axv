import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Clock, Search, X } from 'lucide-react';
import type { CatalogData, GuideLoadResult, TopicGuide, TopicMeta } from '../types/test';
import { loadAllAvailableGuides, loadGuideForTopic } from '../lib/guideLoader';
import { normalizeUzbekSearch } from '../lib/format';
import { GuideContent } from './GuideContent';

type ChapterTab = 'all' | '1' | '2' | '3' | '4';

const ROMAN_NUMERALS: Record<number, string> = {
  1: 'I',
  2: 'II',
  3: 'III',
  4: 'IV',
};

interface GuidesViewProps {
  catalog: CatalogData;
  initialTopicCode: string | null;
  onSelectTopic: (topicCode: string | null) => void;
  onStartTopicTest: (topic: TopicMeta) => void;
}

export function GuidesView({
  catalog,
  initialTopicCode,
  onSelectTopic,
  onStartTopicTest,
}: GuidesViewProps) {
  const [chapterTab, setChapterTab] = useState<ChapterTab>('all');
  const [search, setSearch] = useState('');
  const [guidesMap, setGuidesMap] = useState<Record<string, TopicGuide>>({});

  // Single-topic reader state
  const [readerLoading, setReaderLoading] = useState(false);
  const [readerResult, setReaderResult] = useState<GuideLoadResult | null>(null);
  const [retryToken, setRetryToken] = useState(0);

  const readyCount = useMemo(
    () => catalog.topics.filter((t) => Boolean(t.guide_file)).length,
    [catalog.topics],
  );

  // Preload metadata of available guides only (for glossary/summary search)
  useEffect(() => {
    const controller = new AbortController();
    loadAllAvailableGuides(catalog, controller.signal)
      .then((map) => {
        if (!controller.signal.aborted) setGuidesMap(map);
      })
      .catch(() => {
        // Ignore aborted fetch on unmount
      });
    return () => {
      controller.abort();
    };
  }, [catalog]);

  // Lazy load active topic when reading
  useEffect(() => {
    if (!initialTopicCode) {
      setReaderResult(null);
      return;
    }
    const controller = new AbortController();
    setReaderLoading(true);
    loadGuideForTopic(catalog, initialTopicCode, controller.signal)
      .then((res) => {
        if (controller.signal.aborted) return;
        setReaderResult(res);
        setReaderLoading(false);
      })
      .catch(() => {
        // Ignore aborted fetch when switching topic rapidly
      });
    return () => {
      controller.abort();
    };
  }, [catalog, initialTopicCode, retryToken]);

  const query = normalizeUzbekSearch(search.trim());

  const filteredChapters = useMemo(() => {
    return catalog.chapters
      .filter((ch) => chapterTab === 'all' || String(ch.chapter) === chapterTab)
      .map((ch) => {
        const topics = catalog.topics.filter((t) => {
          if (t.chapter !== ch.chapter) return false;
          if (!query) return true;
          const loaded = guidesMap[t.topic];
          const haystack = normalizeUzbekSearch(
            [
              t.topic,
              t.title,
              ch.title,
              loaded?.summary ?? '',
              ...(loaded?.glossary.map((g) => `${g.term} ${g.definition}`) ?? []),
            ].join(' '),
          );
          return haystack.includes(query);
        });
        return { chapter: ch, topics };
      })
      .filter((g) => g.topics.length > 0);
  }, [catalog, chapterTab, query, guidesMap]);

  // Reader mode
  if (initialTopicCode) {
    const idx = catalog.topics.findIndex((t) => t.topic === initialTopicCode);
    const meta = idx >= 0 ? catalog.topics[idx] : undefined;
    const prevTopic = idx > 0 ? catalog.topics[idx - 1] : null;
    const nextTopic = idx >= 0 && idx < catalog.topics.length - 1 ? catalog.topics[idx + 1] : null;

    return (
      <div className="mx-auto max-w-4xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onSelectTopic(null)}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 text-sm font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]"
          >
            <ArrowLeft className="h-4 w-4" />
            Barcha qo‘llanmalar
          </button>

          {meta ? (
            <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
              {ROMAN_NUMERALS[meta.chapter] ?? meta.chapter} bob · {meta.topic}
            </span>
          ) : null}
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-6 studio-shadow sm:px-8 sm:py-8">
          <GuideContent
            loading={readerLoading}
            result={readerResult}
            topicMeta={meta}
            onRetry={() => setRetryToken((n) => n + 1)}
          />
        </div>

        {/* Bottom Prev / Test CTA / Next bar */}
        <div className="flex flex-col gap-3 border-t border-[var(--border)] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={!prevTopic}
              onClick={() => prevTopic && onSelectTopic(prevTopic.topic)}
              className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 text-sm font-medium text-[var(--text)] transition-colors duration-150 hover:bg-[var(--surface-subtle)] disabled:cursor-not-allowed disabled:opacity-40 sm:flex-none"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="font-mono text-xs">{prevTopic ? prevTopic.topic : '—'}</span>
            </button>

            <button
              type="button"
              disabled={!nextTopic}
              onClick={() => nextTopic && onSelectTopic(nextTopic.topic)}
              className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 text-sm font-medium text-[var(--text)] transition-colors duration-150 hover:bg-[var(--surface-subtle)] disabled:cursor-not-allowed disabled:opacity-40 sm:flex-none"
            >
              <span className="font-mono text-xs">{nextTopic ? nextTopic.topic : '—'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {meta && meta.question_count > 0 ? (
            <button
              type="button"
              onClick={() => onStartTopicTest(meta)}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--accent-on)] transition-colors duration-150 hover:bg-[var(--accent-hover)]"
            >
              <span>Shu mavzudan test yechish</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : null}
        </div>
      </div>
    );
  }

  // Index view
  const tabs: { id: ChapterTab; label: string }[] = [
    { id: 'all', label: 'Barchasi' },
    ...catalog.chapters.map((ch) => ({
      id: String(ch.chapter) as ChapterTab,
      label: `${ROMAN_NUMERALS[ch.chapter] ?? ch.chapter} bob`,
    })),
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
      {/* Header */}
      <section className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-6 md:flex-row md:items-end">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-[-0.025em] text-[var(--text)] sm:text-[28px]">
            Mavzular bo‘yicha qo‘llanmalar
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
            Qisqa konspekt, taqqoslashlar, amaliy misollar, mini-vazifa cheklisti va atamalar
            lug‘ati.
          </p>
        </div>

        <dl className="flex items-center gap-x-6 text-sm">
          <div>
            <dt className="text-xs text-[var(--text-muted)]">Tayyor qo‘llanma</dt>
            <dd className="font-mono text-base font-semibold tabular-nums text-[var(--text)]">
              {readyCount} / {catalog.topics.length}
            </dd>
          </div>
        </dl>
      </section>

      {/* Tabs + search */}
      <section className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="no-scrollbar flex w-full items-center gap-1 overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-1 lg:w-auto"
          role="tablist"
          aria-label="Boblar bo‘yicha qo‘llanmalar"
        >
          {tabs.map((tab) => {
            const active = chapterTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setChapterTab(tab.id)}
                className={`shrink-0 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 sm:px-3 sm:text-sm ${
                  active
                    ? 'bg-[var(--surface)] text-[var(--text)] studio-shadow'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Mavzu yoki atama qidirish…"
            aria-label="Mavzu yoki atama qidirish"
            className="h-9 w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] pl-9 pr-8 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] transition-colors duration-150 focus:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/35"
          />
          {search ? (
            <button
              type="button"
              onClick={() => setSearch('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-[var(--text-muted)] hover:text-[var(--text)]"
              aria-label="Qidiruvni tozalash"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>
      </section>

      {/* Topics list */}
      {filteredChapters.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--surface)] px-6 py-12 text-center">
          <p className="text-sm font-medium text-[var(--text)]">
            Qidiruv bo‘yicha qo‘llanma yoki atama topilmadi.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setChapterTab('all');
            }}
            className="mt-4 inline-flex h-9 items-center rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 text-sm font-medium text-[var(--text)] hover:bg-[var(--surface-subtle)]"
          >
            Barchasini ko‘rsatish
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {filteredChapters.map(({ chapter, topics }) => (
            <section key={chapter.id} className="space-y-3.5">
              <h2 className="border-b border-[var(--border)] pb-2 text-lg font-semibold tracking-[-0.02em] text-[var(--text)]">
                {chapter.title}
              </h2>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {topics.map((topic) => {
                  const isReady = Boolean(topic.guide_file);
                  const loaded = guidesMap[topic.topic];

                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => onSelectTopic(topic.topic)}
                      className={`group flex flex-col justify-between gap-3 rounded-xl border p-4 text-left transition-colors duration-150 ${
                        isReady
                          ? 'border-[var(--border)] bg-[var(--surface)] studio-shadow hover:border-[var(--accent)]'
                          : 'border-dashed border-[var(--border-strong)] bg-[var(--surface-subtle)]/50 opacity-80 hover:opacity-100'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-xs font-medium tabular-nums text-[var(--text)]">
                            {topic.topic}
                          </span>
                          {isReady ? (
                            <span className="inline-flex items-center gap-1 rounded-md border border-[var(--success-border)] bg-[var(--success-soft)] px-2 py-0.5 text-xs font-medium text-[var(--success-fg)]">
                              <BookOpen className="h-3 w-3" />
                              Tayyor
                            </span>
                          ) : (
                            <span className="text-xs font-medium text-[var(--text-muted)]">
                              Tez orada
                            </span>
                          )}
                        </div>

                        <h3 className="text-[15px] font-semibold leading-snug text-[var(--text)] group-hover:text-[var(--accent-fg)]">
                          {topic.title}
                        </h3>

                        {loaded ? (
                          <p className="line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                            {loaded.summary}
                          </p>
                        ) : null}
                      </div>

                      <div className="flex items-center justify-between border-t border-[var(--border)] pt-2.5 text-xs text-[var(--text-muted)]">
                        <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                          {loaded ? (
                            <>
                              <Clock className="h-3.5 w-3.5" />~{loaded.read_time_min} daq ·{' '}
                              {loaded.glossary.length} atama
                            </>
                          ) : (
                            'Tayyorlanmoqda'
                          )}
                        </span>
                        <span className="inline-flex items-center gap-1 font-medium text-[var(--accent-fg)]">
                          O‘qish
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
