import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Clock,
  Play,
  RotateCcw,
  Search,
  Shuffle,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import type {
  ActiveAttempt,
  CatalogData,
  Difficulty,
  PresetMeta,
  SavedTestStats,
  TestTarget,
  TopicMeta,
} from '../types/test';
import { getPresetAvailableCount } from '../lib/testLoader';
import { getDifficultyLabel, normalizeUzbekSearch } from '../lib/format';

type ChapterTab = 'all' | '1' | '2' | '3' | '4' | 'mock';
type KindFilter = 'all' | 'topics' | 'chapter_control' | 'ready';

const ROMAN_NUMERALS: Record<number, string> = {
  1: 'I',
  2: 'II',
  3: 'III',
  4: 'IV',
};

interface CatalogViewProps {
  catalog: CatalogData;
  savedStats: Record<string, SavedTestStats>;
  activeAttempt: ActiveAttempt | null;
  onSelectTarget: (target: TestTarget, initialDifficulty: Difficulty | 'all') => void;
  onOpenGuide: (topicCode: string) => void;
  onResumeAttempt: () => void;
  onDiscardAttempt: () => void;
}

function scoreColorVar(percent: number): string {
  if (percent >= 80) return 'var(--success)';
  if (percent >= 60) return 'var(--warning)';
  return 'var(--danger)';
}

function scoreBarVar(percent: number): string {
  if (percent >= 80) return 'var(--success-bar)';
  if (percent >= 60) return 'var(--warning-bar)';
  return 'var(--danger-bar)';
}

export function CatalogView({
  catalog,
  savedStats,
  activeAttempt,
  onSelectTarget,
  onOpenGuide,
  onResumeAttempt,
  onDiscardAttempt,
}: CatalogViewProps) {
  const [chapterTab, setChapterTab] = useState<ChapterTab>('all');
  const [search, setSearch] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<Difficulty | 'all'>('all');
  const [kindFilter, setKindFilter] = useState<KindFilter>('all');

  const totalQuestions = useMemo(
    () => catalog.topics.reduce((sum, t) => sum + t.question_count, 0),
    [catalog.topics],
  );

  // Personal progress summary (excluding sample from main count only if desired; show real completed)
  const progressSummary = useMemo(() => {
    const entries = Object.values(savedStats);
    const completedCount = entries.length;
    const avgPercent =
      completedCount > 0
        ? Math.round(entries.reduce((sum, s) => sum + s.bestPercent, 0) / completedCount)
        : null;
    return { completedCount, avgPercent };
  }, [savedStats]);

  const query = normalizeUzbekSearch(search.trim());
  const matchesSearch = (text: string) => !query || normalizeUzbekSearch(text).includes(query);

  const finalMock = useMemo(
    () => catalog.presets.find((p) => p.kind === 'final_mock') ?? null,
    [catalog.presets],
  );
  const finalMockCount = finalMock ? getPresetAvailableCount(catalog, finalMock) : 0;
  const finalMockStats = finalMock ? savedStats[finalMock.id] : undefined;

  const hasFilters = query !== '' || difficultyFilter !== 'all' || kindFilter !== 'all';

  const resetAll = () => {
    setSearch('');
    setDifficultyFilter('all');
    setKindFilter('all');
    setChapterTab('all');
  };

  const showMockSection = useMemo(() => {
    if (!finalMock) return false;
    if (chapterTab !== 'all' && chapterTab !== 'mock') return false;
    if (kindFilter === 'topics' || kindFilter === 'chapter_control') return false;
    if (kindFilter === 'ready' && finalMockCount === 0) return false;
    return matchesSearch(`${finalMock.title} final mock yakuniy sinov to‘liq kurs`);
  }, [finalMock, chapterTab, kindFilter, finalMockCount, query]);

  const filteredChapters = useMemo(() => {
    if (chapterTab === 'mock') return [];
    return catalog.chapters
      .filter((ch) => chapterTab === 'all' || String(ch.chapter) === chapterTab)
      .map((ch) => {
        const chPresets = catalog.presets.filter((p) => {
          if (p.chapter !== ch.chapter || p.kind === 'final_mock') return false;
          if (kindFilter === 'topics') return false;
          if (kindFilter === 'chapter_control' && p.kind !== 'chapter_control') return false;
          const cnt = getPresetAvailableCount(catalog, p);
          if (kindFilter === 'ready' && cnt === 0) return false;
          return matchesSearch(`${ch.title} ${p.title} ${p.id}`);
        });

        const chTopics = catalog.topics.filter((t) => {
          if (t.chapter !== ch.chapter) return false;
          if (kindFilter === 'chapter_control') return false;
          if (kindFilter === 'ready' && t.question_count === 0) return false;
          return matchesSearch(`${ch.title} ${t.topic} ${t.title}`);
        });

        return { chapter: ch, presets: chPresets, topics: chTopics };
      })
      .filter((g) => g.presets.length > 0 || g.topics.length > 0);
  }, [catalog, chapterTab, kindFilter, query]);

  const openPreset = (preset: PresetMeta) => {
    onSelectTarget(
      {
        kind: 'preset',
        testId: preset.id,
        presetId: preset.id,
        title: preset.title,
        subtitle:
          preset.kind === 'final_mock'
            ? '16 ta mavzudan teng ulushda yig‘ilgan yakuniy sinov'
            : `${preset.topics.join(', ')} mavzular asosida shakllantirilgan test`,
        recommendedTimeMin: preset.recommended_time_min,
        defaultShuffleQuestions: Boolean(preset.selection.shuffle_questions ?? true),
        defaultShuffleOptions: Boolean(preset.selection.shuffle_options ?? false),
      },
      difficultyFilter,
    );
  };

  const openTopicVariant = (topic: TopicMeta, variant: number | 'all') => {
    const testId = variant === 'all' ? `${topic.id}-all` : `${topic.id}-v${variant}`;
    const variantLabel = variant === 'all' ? 'Barcha variantlar' : `${variant}-variant`;
    onSelectTarget(
      {
        kind: 'topic-variant',
        testId,
        topicCode: topic.topic,
        variant,
        title: `${topic.topic}. ${topic.title}`,
        subtitle: `${topic.chapter}-bob · ${variantLabel}`,
        recommendedTimeMin: topic.recommended_time_min,
      },
      difficultyFilter,
    );
  };

  const getTopicBestPercent = (topic: TopicMeta): number | null => {
    const ids = [...topic.variants.map((v) => `${topic.id}-v${v}`), `${topic.id}-all`];
    let best: number | null = null;
    for (const id of ids) {
      const s = savedStats[id];
      if (s && (best === null || s.bestPercent > best)) {
        best = s.bestPercent;
      }
    }
    return best;
  };

  const tabs: { id: ChapterTab; label: string }[] = [
    { id: 'all', label: 'Barchasi' },
    ...catalog.chapters.map((ch) => ({
      id: String(ch.chapter) as ChapterTab,
      label: `${ROMAN_NUMERALS[ch.chapter] ?? ch.chapter} bob`,
    })),
    { id: 'mock', label: 'Mock' },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
      {/* Compact studio header with subtle inline stats */}
      <section className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-6 md:flex-row md:items-end">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-[-0.025em] text-[var(--text)] sm:text-[28px]">
            UI/UX Dizayn — Testlar
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
            I–IV boblar bo‘yicha mavzu testlari, bob nazorati va to‘liq kurs yakuniy sinovi.
          </p>
        </div>

        <dl className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <div>
            <dt className="text-xs text-[var(--text-muted)]">Savollar bazasi</dt>
            <dd className="font-mono text-base font-semibold tabular-nums text-[var(--text)]">
              {totalQuestions}
            </dd>
          </div>
          <div className="h-8 w-px bg-[var(--border)]" aria-hidden="true" />
          <div>
            <dt className="text-xs text-[var(--text-muted)]">Yechilgan</dt>
            <dd className="font-mono text-base font-semibold tabular-nums text-[var(--text)]">
              {progressSummary.completedCount}
            </dd>
          </div>
          <div className="h-8 w-px bg-[var(--border)]" aria-hidden="true" />
          <div>
            <dt className="text-xs text-[var(--text-muted)]">O‘rtacha ball</dt>
            <dd
              className="font-mono text-base font-semibold tabular-nums"
              style={{
                color:
                  progressSummary.avgPercent !== null
                    ? scoreColorVar(progressSummary.avgPercent)
                    : 'var(--text-muted)',
              }}
            >
              {progressSummary.avgPercent !== null ? `${progressSummary.avgPercent}%` : '—'}
            </dd>
          </div>
        </dl>
      </section>

      {/* Unfinished attempt recovery banner */}
      {activeAttempt ? (
        <div className="flex flex-col justify-between gap-3 rounded-xl border border-[var(--warning-border)] bg-[var(--warning-soft)] px-4 py-3.5 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[var(--warning-fg)]">
              Tugallanmagan urinish mavjud
            </p>
            <p className="truncate text-sm text-[var(--text-secondary)]">
              {activeAttempt.title} ·{' '}
              <span className="font-mono tabular-nums">
                {Object.keys(activeAttempt.answers).length}/{activeAttempt.questions.length}
              </span>{' '}
              javob berilgan
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onResumeAttempt}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--text)] px-3.5 text-sm font-medium text-[var(--surface)] transition-opacity duration-150 hover:opacity-90"
            >
              <Play className="h-3.5 w-3.5" />
              Davom ettirish
            </button>
            <button
              type="button"
              onClick={onDiscardAttempt}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-[var(--warning-fg)] transition-colors duration-150 hover:bg-black/5 dark:hover:bg-white/5"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Bekor
            </button>
          </div>
        </div>
      ) : null}

      {/* Segmented chapter tabs + compact filter controls */}
      <section className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="no-scrollbar flex w-full items-center gap-1 overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-1 lg:w-auto"
          role="tablist"
          aria-label="Boblar bo‘yicha bo‘limlar"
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
                className={`shrink-0 rounded-md px-2 py-1.5 text-xs font-medium transition-colors duration-150 sm:px-3 sm:text-sm ${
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

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative basis-full sm:w-56 sm:basis-auto">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Mavzu qidirish…"
              aria-label="Mavzu yoki test qidirish"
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

          <div className="relative flex flex-1 items-center sm:flex-none">
            <SlidersHorizontal className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-[var(--text-muted)]" />
            <select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value as Difficulty | 'all')}
              aria-label="Qiyinlik darajasi"
              className="h-9 w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] pl-8 pr-3 text-sm text-[var(--text)] transition-colors duration-150 focus:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/35 sm:w-auto"
            >
              <option value="all">Barcha daraja</option>
              <option value="easy">{getDifficultyLabel('easy')}</option>
              <option value="medium">{getDifficultyLabel('medium')}</option>
              <option value="hard">{getDifficultyLabel('hard')}</option>
            </select>
          </div>

          <select
            value={kindFilter}
            onChange={(e) => setKindFilter(e.target.value as KindFilter)}
            aria-label="Test turi"
            className="h-9 flex-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 text-sm text-[var(--text)] transition-colors duration-150 focus:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/35 sm:w-auto sm:flex-none"
          >
            <option value="all">Barcha tur</option>
            <option value="topics">Mavzular</option>
            <option value="chapter_control">Nazorat</option>
            <option value="ready">Tayyorlari</option>
          </select>

          {hasFilters ? (
            <button
              type="button"
              onClick={resetAll}
              className="h-9 rounded-lg px-2.5 text-sm font-medium text-[var(--accent-fg)] transition-colors duration-150 hover:bg-[var(--accent-soft)]"
            >
              Tozalash
            </button>
          ) : null}
        </div>
      </section>

      {/* Full-Course Mock Exam Card */}
      {showMockSection && finalMock ? (
        <section>
          <button
            type="button"
            disabled={finalMockCount === 0}
            onClick={() => openPreset(finalMock)}
            className={`group flex w-full flex-col justify-between gap-4 rounded-xl border p-5 text-left transition-colors duration-150 sm:flex-row sm:items-center ${
              finalMockCount === 0
                ? 'cursor-not-allowed border-dashed border-[var(--border-strong)] bg-[var(--surface-subtle)]/60 opacity-75'
                : 'border-[var(--accent-border)] bg-[var(--surface)] studio-shadow hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]/40'
            }`}
          >
            <div className="flex items-start gap-3.5">
              <div
                className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                  finalMockCount === 0
                    ? 'bg-[var(--surface-subtle)] text-[var(--text-muted)]'
                    : 'bg-[var(--accent-soft)] text-[var(--accent-fg)]'
                }`}
              >
                <Award className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-base font-semibold tracking-[-0.015em] text-[var(--text)]">
                    {finalMock.title}
                  </h2>
                  {finalMockCount === 0 ? (
                    <span className="rounded-md bg-[var(--surface-subtle)] px-2 py-0.5 text-xs font-medium text-[var(--text-muted)]">
                      Tez orada
                    </span>
                  ) : finalMockStats ? (
                    <span
                      className="font-mono text-xs font-semibold tabular-nums"
                      style={{ color: scoreColorVar(finalMockStats.bestPercent) }}
                    >
                      Eng yaxshi: {finalMockStats.bestPercent}%
                    </span>
                  ) : null}
                </div>
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--text-secondary)]">
                  <span className="font-mono text-xs tabular-nums">
                    {finalMock.selection.total_questions ?? 32} savol · 16 mavzu
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs tabular-nums">
                    <Clock className="h-3.5 w-3.5" />
                    {finalMock.recommended_time_min} daq
                  </span>
                </p>
              </div>
            </div>

            <span
              className={`inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg px-4 text-sm font-medium transition-colors duration-150 ${
                finalMockCount === 0
                  ? 'border border-[var(--border)] text-[var(--text-muted)]'
                  : 'bg-[var(--accent)] text-[var(--accent-on)] group-hover:bg-[var(--accent-hover)]'
              }`}
            >
              {finalMockCount === 0 ? (
                'Tez orada'
              ) : (
                <>
                  Sinovni ochish
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </>
              )}
            </span>
          </button>
        </section>
      ) : null}

      {/* Chapter sections */}
      {filteredChapters.length === 0 && !showMockSection ? (
        <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--surface)] px-6 py-12 text-center">
          <p className="text-sm font-medium text-[var(--text)]">
            Tanlangan filtrlar bo‘yicha test topilmadi.
          </p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Qidiruv so‘zini o‘zgartiring yoki barcha bo‘limlarga qayting.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="mt-4 inline-flex h-9 items-center rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 text-sm font-medium text-[var(--text)] transition-colors duration-150 hover:bg-[var(--surface-subtle)]"
          >
            Filtrlarni tozalash
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {filteredChapters.map(({ chapter, presets, topics }) => {
            const chapterQCount = catalog.topics
              .filter((t) => t.chapter === chapter.chapter)
              .reduce((sum, t) => sum + t.question_count, 0);

            return (
              <section key={chapter.id} className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border)] pb-2.5">
                  <h2 className="text-lg font-semibold tracking-[-0.02em] text-[var(--text)]">
                    {chapter.title}
                  </h2>
                  <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                    {chapterQCount > 0 ? `${chapterQCount} savol` : 'Tayyorlanmoqda'}
                  </span>
                </div>

                {/* Topic cards grid */}
                {topics.length > 0 ? (
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {topics.map((topic) => {
                      const readyVariants = topic.variants.filter(
                        (v) => (topic.variant_counts?.[String(v)] ?? 0) > 0,
                      );
                      const isEmpty = topic.question_count === 0;
                      const bestPct = getTopicBestPercent(topic);

                      return (
                        <article
                          key={topic.id}
                          className={`flex flex-col justify-between gap-4 rounded-xl border p-4 transition-colors duration-150 ${
                            isEmpty
                              ? 'border-dashed border-[var(--border-strong)] bg-[var(--surface-subtle)]/50 opacity-75'
                              : 'border-[var(--border)] bg-[var(--surface)] studio-shadow hover:border-[var(--border-strong)]'
                          }`}
                        >
                          <div className="space-y-2.5">
                            <div className="flex items-center justify-between gap-2">
                              <span className="inline-flex items-center rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-xs font-medium tabular-nums text-[var(--text)]">
                                {topic.topic}
                              </span>

                              <div className="flex items-center gap-3 font-mono text-xs tabular-nums text-[var(--text-muted)]">
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="h-3.5 w-3.5" />
                                  {topic.recommended_time_min} daq
                                </span>
                                {isEmpty ? (
                                  <span className="font-sans text-xs font-medium">Tez orada</span>
                                ) : (
                                  <span className="text-[var(--text-secondary)]">
                                    {topic.question_count} savol
                                  </span>
                                )}
                              </div>
                            </div>

                            <h3 className="text-[15px] font-semibold leading-snug tracking-[-0.01em] text-[var(--text)]">
                              {topic.title}
                            </h3>

                            {bestPct !== null ? (
                              <div className="flex items-center gap-2.5 pt-0.5">
                                <div className="h-1 flex-1 overflow-hidden rounded-full bg-[var(--surface-subtle)]">
                                  <div
                                    className="h-full rounded-full transition-[width] duration-300"
                                    style={{
                                      width: `${bestPct}%`,
                                      backgroundColor: scoreBarVar(bestPct),
                                    }}
                                  />
                                </div>
                                <span
                                  className="font-mono text-xs font-semibold tabular-nums"
                                  style={{ color: scoreColorVar(bestPct) }}
                                >
                                  {bestPct}%
                                </span>
                              </div>
                            ) : null}
                          </div>

                          <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-3">
                            {topic.variants.map((variant) => {
                              const count = topic.variant_counts?.[String(variant)] ?? 0;
                              const vStats = savedStats[`${topic.id}-v${variant}`];
                              const disabled = count === 0;
                              return (
                                <button
                                  key={variant}
                                  type="button"
                                  disabled={disabled}
                                  onClick={() => openTopicVariant(topic, variant)}
                                  className={`inline-flex h-8 items-center gap-2 rounded-lg border px-2.5 text-xs font-medium transition-colors duration-150 ${
                                    disabled
                                      ? 'cursor-not-allowed border-dashed border-[var(--border)] text-[var(--text-muted)]'
                                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent-fg)]'
                                  }`}
                                >
                                  <span>{variant}-variant</span>
                                  {disabled ? (
                                    <span className="text-[11px] opacity-80">Tez orada</span>
                                  ) : vStats ? (
                                    <span
                                      className="font-mono text-[11px] font-semibold tabular-nums"
                                      style={{ color: scoreColorVar(vStats.bestPercent) }}
                                    >
                                      {vStats.bestPercent}%
                                    </span>
                                  ) : (
                                    <span className="font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                                      {count}
                                    </span>
                                  )}
                                </button>
                              );
                            })}

                            {readyVariants.length > 1 ? (
                              <button
                                type="button"
                                onClick={() => openTopicVariant(topic, 'all')}
                                className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-[var(--accent-fg)] transition-colors duration-150 hover:bg-[var(--accent-soft)]"
                              >
                                <span>Barchasi</span>
                                <span className="font-mono text-[11px] tabular-nums opacity-80">
                                  {topic.question_count}
                                </span>
                              </button>
                            ) : null}

                            <button
                              type="button"
                              onClick={() => onOpenGuide(topic.topic)}
                              className="ml-auto inline-flex h-8 items-center gap-1 rounded-lg px-2 text-xs font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]"
                              title={`${topic.topic} qo‘llanmasini o‘qish`}
                            >
                              <BookOpen className="h-3.5 w-3.5" />
                              <span>Qo‘llanma</span>
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                ) : null}

                {/* Chapter final control & mixed practice strip — visually distinct from topic cards */}
                {presets.length > 0 ? (
                  <div className="divide-y divide-[var(--border)] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
                    {presets.map((preset) => {
                      const avail = getPresetAvailableCount(catalog, preset);
                      const stats = savedStats[preset.id];
                      const isMixed = preset.kind === 'chapter_practice';
                      const disabled = avail === 0;

                      return (
                        <button
                          key={preset.id}
                          type="button"
                          disabled={disabled}
                          onClick={() => openPreset(preset)}
                          className={`group flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors duration-150 ${
                            disabled
                              ? 'cursor-not-allowed bg-[var(--surface-subtle)]/50 opacity-70'
                              : 'hover:bg-[var(--surface-subtle)]'
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span
                              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                                disabled
                                  ? 'bg-[var(--surface-subtle)] text-[var(--text-muted)]'
                                  : isMixed
                                    ? 'bg-[var(--surface-subtle)] text-[var(--text-secondary)]'
                                    : 'bg-[var(--accent-soft)] text-[var(--accent-fg)]'
                              }`}
                            >
                              {isMixed ? (
                                <Shuffle className="h-4 w-4" />
                              ) : (
                                <Award className="h-4 w-4" />
                              )}
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-sm font-medium text-[var(--text)]">
                                {preset.title}
                              </p>
                              <p className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                                {avail > 0 ? `${avail} savol` : 'Tez orada'} ·{' '}
                                {preset.recommended_time_min} daq
                              </p>
                            </div>
                          </div>

                          <div className="flex shrink-0 items-center gap-3">
                            {stats ? (
                              <span
                                className="font-mono text-xs font-semibold tabular-nums"
                                style={{ color: scoreColorVar(stats.bestPercent) }}
                              >
                                {stats.bestPercent}%
                              </span>
                            ) : null}
                            {!disabled ? (
                              <ArrowRight className="h-4 w-4 text-[var(--text-muted)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--text)]" />
                            ) : null}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ) : null}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
