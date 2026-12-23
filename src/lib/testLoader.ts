import type {
  CatalogData,
  PreparedQuestion,
  PresetMeta,
  TestTarget,
  TopicMeta,
  TopicTestFile,
} from '../types/test';
import { shuffleArray } from './shuffle';

/**
 * Isolated data-loading interface.
 * To migrate to a backend API in the future, implement `TestDataProvider`
 * against REST/GraphQL endpoints and replace `testDataProvider`.
 */
export interface TestDataProvider {
  fetchCatalog(signal?: AbortSignal): Promise<CatalogData>;
  fetchTopicFile(relativeFile: string, signal?: AbortSignal): Promise<TopicTestFile>;
  fetchSampleFile(signal?: AbortSignal): Promise<TopicTestFile>;
  clearCache(): void;
}

function isAbortError(err: unknown): boolean {
  return err instanceof DOMException && err.name === 'AbortError';
}

function isCatalogShape(value: unknown): value is CatalogData {
  if (!value || typeof value !== 'object') return false;
  const v = value as Record<string, unknown>;
  return Array.isArray(v.chapters) && Array.isArray(v.topics) && Array.isArray(v.presets);
}

function isTopicTestShape(value: unknown): value is TopicTestFile {
  if (!value || typeof value !== 'object') return false;
  const v = value as Record<string, unknown>;
  return Array.isArray(v.questions) && typeof v.topic === 'string';
}

class StaticJsonTestProvider implements TestDataProvider {
  private readonly baseUrl: string;
  private catalogCache: CatalogData | null = null;
  private topicCache = new Map<string, TopicTestFile>();
  private sampleCache: TopicTestFile | null = null;
  private inFlight = new Map<string, Promise<unknown>>();

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  }

  private async getJson<T>(
    path: string,
    errorLabel: string,
    signal?: AbortSignal,
    validate?: (data: unknown) => data is T,
  ): Promise<T> {
    const cleanPath = path.replace(/^\/+/, '');
    const url = `${this.baseUrl}data/${cleanPath}`;

    const canDedupe = !signal;
    if (canDedupe) {
      const pending = this.inFlight.get(cleanPath);
      if (pending) return pending as Promise<T>;
    }

    const request = (async () => {
      let res: Response;
      try {
        res = await fetch(url, { cache: 'no-cache', signal });
      } catch (err) {
        if (isAbortError(err)) throw err;
        throw new Error(`${errorLabel} yuklanmadi: tarmoq ulanishini tekshiring.`);
      }
      if (!res.ok) {
        throw new Error(`${errorLabel} topilmadi (HTTP ${res.status}).`);
      }
      let parsed: unknown;
      try {
        parsed = await res.json();
      } catch (err) {
        if (isAbortError(err)) throw err;
        throw new Error(`${errorLabel} JSON formatida xatolik mavjud.`);
      }
      if (validate && !validate(parsed)) {
        throw new Error(`${errorLabel} tuzilishi kutilgan sxemaga mos emas.`);
      }
      return parsed as T;
    })();

    if (canDedupe) {
      this.inFlight.set(cleanPath, request);
      try {
        return await request;
      } finally {
        this.inFlight.delete(cleanPath);
      }
    }
    return request;
  }

  async fetchCatalog(signal?: AbortSignal): Promise<CatalogData> {
    if (this.catalogCache) return this.catalogCache;
    const data = await this.getJson<CatalogData>(
      'catalog.json',
      'Katalog fayli',
      signal,
      isCatalogShape,
    );
    this.catalogCache = data;
    return data;
  }

  async fetchTopicFile(relativeFile: string, signal?: AbortSignal): Promise<TopicTestFile> {
    const cached = this.topicCache.get(relativeFile);
    if (cached) return cached;
    const data = await this.getJson<TopicTestFile>(
      relativeFile,
      `Mavzu test fayli (${relativeFile})`,
      signal,
      isTopicTestShape,
    );
    this.topicCache.set(relativeFile, data);
    return data;
  }

  async fetchSampleFile(signal?: AbortSignal): Promise<TopicTestFile> {
    if (this.sampleCache) return this.sampleCache;
    const data = await this.getJson<TopicTestFile>(
      'sample/1.1.sample.json',
      'Namuna test fayli',
      signal,
      isTopicTestShape,
    );
    this.sampleCache = data;
    return data;
  }

  clearCache(): void {
    this.catalogCache = null;
    this.topicCache.clear();
    this.sampleCache = null;
    this.inFlight.clear();
  }
}

export const testDataProvider: TestDataProvider = new StaticJsonTestProvider(
  import.meta.env.BASE_URL || '/',
);

export function loadCatalog(signal?: AbortSignal): Promise<CatalogData> {
  return testDataProvider.fetchCatalog(signal);
}

export function loadTopicFile(relativeFile: string, signal?: AbortSignal): Promise<TopicTestFile> {
  return testDataProvider.fetchTopicFile(relativeFile, signal);
}

export function loadSampleFile(signal?: AbortSignal): Promise<TopicTestFile> {
  return testDataProvider.fetchSampleFile(signal);
}

export function getPresetAvailableCount(catalog: CatalogData, preset: PresetMeta): number {
  const topicMap = new Map<string, TopicMeta>(catalog.topics.map((t) => [t.topic, t]));
  const { mode, variant, per_topic, total_questions } = preset.selection;

  if (mode === 'by_variant' && typeof variant === 'number') {
    return preset.topics.reduce((sum, code) => {
      const meta = topicMap.get(code);
      return sum + (meta?.variant_counts?.[String(variant)] ?? 0);
    }, 0);
  }

  if (mode === 'random_balanced') {
    const cap = typeof per_topic === 'number' ? per_topic : Infinity;
    const sum = preset.topics.reduce((acc, code) => {
      const meta = topicMap.get(code);
      return acc + Math.min(meta?.question_count ?? 0, cap);
    }, 0);
    return typeof total_questions === 'number' ? Math.min(sum, total_questions) : sum;
  }

  return 0;
}

export function resolveTestQuestionCount(catalog: CatalogData, target: TestTarget): number {
  if (target.kind === 'sample') return 2;
  if (target.kind === 'retry-wrong') return target.questions.length;
  if (target.kind === 'topic-variant') {
    const meta = catalog.topics.find((t) => t.topic === target.topicCode);
    if (!meta) return 0;
    if (target.variant === 'all') return meta.question_count;
    return meta.variant_counts?.[String(target.variant)] ?? 0;
  }
  const preset = catalog.presets.find((p) => p.id === target.presetId);
  return preset ? getPresetAvailableCount(catalog, preset) : 0;
}

function attachTopicMeta(
  file: TopicTestFile,
  topicTitleOverride?: string,
): PreparedQuestion[] {
  const title = topicTitleOverride || file.title;
  return file.questions.map((q) => ({
    ...q,
    options: { ...q.options },
    topicCode: file.topic,
    topicTitle: title,
    originalCorrect: q.correct,
  }));
}

export async function loadTargetQuestions(
  catalog: CatalogData,
  target: TestTarget,
  signal?: AbortSignal,
): Promise<PreparedQuestion[]> {
  if (target.kind === 'retry-wrong') {
    return target.questions.map((q) => ({ ...q, options: { ...q.options } }));
  }

  if (target.kind === 'sample') {
    const sample = await loadSampleFile(signal);
    return attachTopicMeta(sample);
  }

  const topicMap = new Map<string, TopicMeta>(catalog.topics.map((t) => [t.topic, t]));

  if (target.kind === 'topic-variant') {
    const meta = topicMap.get(target.topicCode);
    if (!meta) {
      throw new Error(`Mavzu katalogda topilmadi: ${target.topicCode}`);
    }
    const file = await loadTopicFile(meta.file, signal);
    const wrapped = attachTopicMeta(file, meta.title);
    if (target.variant === 'all') return wrapped;
    return wrapped.filter((q) => q.variant === target.variant);
  }

  const preset = catalog.presets.find((p) => p.id === target.presetId);
  if (!preset) {
    throw new Error(`Preset katalogda topilmadi: ${target.presetId}`);
  }

  const targetMetas = preset.topics
    .map((code) => topicMap.get(code))
    .filter((m): m is TopicMeta => Boolean(m));

  const files = await Promise.all(targetMetas.map((m) => loadTopicFile(m.file, signal)));
  const { mode, variant, variants, per_topic, total_questions } = preset.selection;

  if (mode === 'by_variant' && typeof variant === 'number') {
    return files.flatMap((file, i) =>
      attachTopicMeta(file, targetMetas[i].title).filter((q) => q.variant === variant),
    );
  }

  const allowedVariants = Array.isArray(variants) ? new Set(variants) : null;
  const collected: PreparedQuestion[] = [];
  const leftovers: PreparedQuestion[] = [];
  const perTopicLimit = typeof per_topic === 'number' ? per_topic : Infinity;

  files.forEach((file, i) => {
    const pool = attachTopicMeta(file, targetMetas[i].title).filter((q) =>
      allowedVariants ? allowedVariants.has(q.variant) : true,
    );
    const shuffled = shuffleArray(pool);
    collected.push(...shuffled.slice(0, perTopicLimit));
    leftovers.push(...shuffled.slice(perTopicLimit));
  });

  if (typeof total_questions === 'number') {
    if (collected.length < total_questions && leftovers.length > 0) {
      const needed = total_questions - collected.length;
      collected.push(...shuffleArray(leftovers).slice(0, needed));
    }
    if (collected.length > total_questions) {
      return shuffleArray(collected).slice(0, total_questions);
    }
  }

  return collected;
}
