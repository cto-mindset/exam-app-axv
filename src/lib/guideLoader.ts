import type { CatalogData, GuideLoadResult, TopicGuide } from '../types/test';

/**
 * Isolated lazy data-loading layer for topic study guides.
 * Keeps guide payloads out of test JSONs and caches fetched guides in memory.
 */
export interface GuideDataProvider {
  fetchGuide(relativeFile: string, signal?: AbortSignal): Promise<GuideLoadResult>;
  clearCache(): void;
}

function isAbortError(err: unknown): boolean {
  return err instanceof DOMException && err.name === 'AbortError';
}

function isTopicGuideShape(value: unknown): value is TopicGuide {
  if (!value || typeof value !== 'object') return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.topic === 'string' &&
    typeof v.title === 'string' &&
    typeof v.summary === 'string' &&
    Array.isArray(v.key_points) &&
    Array.isArray(v.glossary) &&
    v.practice_task !== null &&
    typeof v.practice_task === 'object' &&
    Array.isArray((v.practice_task as Record<string, unknown>).steps)
  );
}

class StaticJsonGuideProvider implements GuideDataProvider {
  private readonly baseUrl: string;
  private cache = new Map<string, GuideLoadResult>();
  private inFlight = new Map<string, Promise<GuideLoadResult>>();

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  }

  async fetchGuide(relativeFile: string, signal?: AbortSignal): Promise<GuideLoadResult> {
    const cleanPath = relativeFile.replace(/^\/+/, '');
    const cached = this.cache.get(cleanPath);
    if (cached && cached.status !== 'error') {
      return cached;
    }

    const canDedupe = !signal;
    if (canDedupe) {
      const pending = this.inFlight.get(cleanPath);
      if (pending) return pending;
    }

    const request = (async (): Promise<GuideLoadResult> => {
      const url = `${this.baseUrl}data/${cleanPath}`;
      let res: Response;
      try {
        res = await fetch(url, { cache: 'no-cache', signal });
      } catch (err) {
        if (isAbortError(err)) throw err;
        return {
          status: 'error',
          message: 'Qo‘llanma yuklanmadi: tarmoq ulanishini tekshiring.',
        };
      }

      if (res.status === 404) {
        const notReady: GuideLoadResult = { status: 'not-ready' };
        this.cache.set(cleanPath, notReady);
        return notReady;
      }

      if (!res.ok) {
        return {
          status: 'error',
          message: `Qo‘llanmani yuklashda xatolik (HTTP ${res.status}).`,
        };
      }

      try {
        const parsed: unknown = await res.json();
        if (!isTopicGuideShape(parsed)) {
          return {
            status: 'error',
            message: 'Qo‘llanma fayli tuzilishi kutilgan sxemaga mos emas.',
          };
        }
        const result: GuideLoadResult = { status: 'ready', guide: parsed };
        this.cache.set(cleanPath, result);
        return result;
      } catch (err) {
        if (isAbortError(err)) throw err;
        return {
          status: 'error',
          message: 'Qo‘llanma fayli JSON formatida xatolik mavjud.',
        };
      }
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

  clearCache(): void {
    this.cache.clear();
    this.inFlight.clear();
  }
}

export const guideDataProvider: GuideDataProvider = new StaticJsonGuideProvider(
  import.meta.env.BASE_URL || '/',
);

export async function loadGuideForTopic(
  catalog: CatalogData,
  topicCode: string,
  signal?: AbortSignal,
): Promise<GuideLoadResult> {
  const meta = catalog.topics.find((t) => t.topic === topicCode);
  if (!meta?.guide_file) {
    return { status: 'not-ready' };
  }
  return guideDataProvider.fetchGuide(meta.guide_file, signal);
}

export async function loadAllAvailableGuides(
  catalog: CatalogData,
  signal?: AbortSignal,
): Promise<Record<string, TopicGuide>> {
  const available = catalog.topics.filter((t) => Boolean(t.guide_file));
  const entries = await Promise.all(
    available.map(async (t) => {
      const res = await guideDataProvider.fetchGuide(t.guide_file!, signal);
      return res.status === 'ready' ? ([t.topic, res.guide] as const) : null;
    }),
  );

  const map: Record<string, TopicGuide> = {};
  for (const item of entries) {
    if (item) {
      map[item[0]] = item[1];
    }
  }
  return map;
}
