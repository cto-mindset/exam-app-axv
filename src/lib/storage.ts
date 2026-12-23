import type { ActiveAttempt, CompletedResult, SavedTestStats, ThemeMode } from '../types/test';

const THEME_KEY = 'uiux_theme';
const RESULTS_KEY = 'uiux_results_v1';
const ACTIVE_ATTEMPT_KEY = 'uiux_active_attempt_v1';
const STUDENT_KEY = 'uiux_student_v1';
const GUIDE_TASKS_KEY = 'uiux_guide_tasks_v1';

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function readJson<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private browsing errors gracefully
  }
}

export function loadTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
  } catch {
    // Fallback to light
  }
  return 'light';
}

export function saveTheme(theme: ThemeMode): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore
  }
}

export function getSavedStats(): Record<string, SavedTestStats> {
  const raw = readJson<unknown>(RESULTS_KEY);
  if (!isPlainObject(raw)) return {};

  const safe: Record<string, SavedTestStats> = {};
  for (const [key, val] of Object.entries(raw)) {
    if (!isPlainObject(val)) continue;
    if (
      typeof val.bestPercent === 'number' &&
      Number.isFinite(val.bestPercent) &&
      typeof val.bestScore === 'number' &&
      Number.isFinite(val.bestScore) &&
      typeof val.total === 'number' &&
      Number.isFinite(val.total)
    ) {
      safe[key] = {
        bestPercent: val.bestPercent,
        bestScore: val.bestScore,
        total: val.total,
        lastPercent:
          typeof val.lastPercent === 'number' && Number.isFinite(val.lastPercent)
            ? val.lastPercent
            : val.bestPercent,
        attempts:
          typeof val.attempts === 'number' && Number.isFinite(val.attempts) && val.attempts > 0
            ? val.attempts
            : 1,
        lastCompletedAt:
          typeof val.lastCompletedAt === 'string' ? val.lastCompletedAt : new Date(0).toISOString(),
      };
    }
  }
  return safe;
}

export function recordTestResult(result: CompletedResult): Record<string, SavedTestStats> {
  const all = getSavedStats();
  if (result.target.kind === 'retry-wrong') {
    return all;
  }
  const prev = all[result.testId];
  const isNewBest = !prev || result.percent >= prev.bestPercent;

  all[result.testId] = {
    bestPercent: isNewBest ? result.percent : prev.bestPercent,
    bestScore: isNewBest ? result.correctCount : prev.bestScore,
    total: isNewBest ? result.total : prev.total,
    lastPercent: result.percent,
    attempts: (prev?.attempts ?? 0) + 1,
    lastCompletedAt: result.completedAt,
  };

  writeJson(RESULTS_KEY, all);
  return all;
}

export function loadActiveAttempt(): ActiveAttempt | null {
  const raw = readJson<unknown>(ACTIVE_ATTEMPT_KEY);
  if (!isPlainObject(raw)) return null;
  if (raw.mode !== 'exam' && raw.mode !== 'practice') return null;
  if (!Array.isArray(raw.questions) || raw.questions.length === 0) return null;

  const validQuestions = raw.questions.every(
    (q) =>
      isPlainObject(q) &&
      typeof q.id === 'string' &&
      typeof q.correct === 'string' &&
      isPlainObject(q.options),
  );
  if (!validQuestions) return null;

  const attempt = raw as unknown as ActiveAttempt;
  const maxIndex = attempt.questions.length - 1;
  const safeIndex =
    typeof attempt.currentIndex === 'number' && Number.isFinite(attempt.currentIndex)
      ? Math.max(0, Math.min(maxIndex, Math.floor(attempt.currentIndex)))
      : 0;

  return {
    ...attempt,
    currentIndex: safeIndex,
    answers: isPlainObject(raw.answers) ? (raw.answers as ActiveAttempt['answers']) : {},
    flags: isPlainObject(raw.flags) ? (raw.flags as ActiveAttempt['flags']) : {},
  };
}

export function saveActiveAttempt(attempt: ActiveAttempt): void {
  writeJson(ACTIVE_ATTEMPT_KEY, attempt);
}

export function clearActiveAttempt(): void {
  try {
    localStorage.removeItem(ACTIVE_ATTEMPT_KEY);
  } catch {
    // Ignore
  }
}

export function loadStudentInfo(): { name: string; group: string } {
  const saved = readJson<{ name?: string; group?: string }>(STUDENT_KEY);
  return {
    name: typeof saved?.name === 'string' ? saved.name : '',
    group: typeof saved?.group === 'string' ? saved.group : '',
  };
}

export function saveStudentInfo(name: string, group: string): void {
  writeJson(STUDENT_KEY, { name: name.trim(), group: group.trim() });
}

export function getGuideChecklist(topicCode: string): Record<number, boolean> {
  const all = readJson<unknown>(GUIDE_TASKS_KEY);
  if (!isPlainObject(all)) return {};
  const topicMap = all[topicCode];
  if (!isPlainObject(topicMap)) return {};
  const normalized: Record<number, boolean> = {};
  for (const [key, val] of Object.entries(topicMap)) {
    const idx = Number(key);
    if (Number.isInteger(idx) && idx >= 0 && val === true) {
      normalized[idx] = true;
    }
  }
  return normalized;
}

export function toggleGuideChecklistStep(
  topicCode: string,
  stepIndex: number,
): Record<number, boolean> {
  const rawAll = readJson<unknown>(GUIDE_TASKS_KEY);
  const all: Record<string, Record<string, boolean>> = {};
  if (isPlainObject(rawAll)) {
    for (const [k, v] of Object.entries(rawAll)) {
      if (isPlainObject(v)) {
        all[k] = v as Record<string, boolean>;
      }
    }
  }
  const current = { ...(all[topicCode] ?? {}) };
  const key = String(stepIndex);
  if (current[key]) {
    delete current[key];
  } else {
    current[key] = true;
  }
  all[topicCode] = current;
  writeJson(GUIDE_TASKS_KEY, all);
  return getGuideChecklist(topicCode);
}
