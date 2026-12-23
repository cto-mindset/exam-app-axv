import type { ActiveAttempt, CompletedResult, SavedTestStats, ThemeMode } from '../types/test';

const THEME_KEY = 'uiux_theme';
const RESULTS_KEY = 'uiux_results_v1';
const ACTIVE_ATTEMPT_KEY = 'uiux_active_attempt_v1';
const STUDENT_KEY = 'uiux_student_v1';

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
  return readJson<Record<string, SavedTestStats>>(RESULTS_KEY) ?? {};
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
  const attempt = readJson<ActiveAttempt>(ACTIVE_ATTEMPT_KEY);
  if (!attempt || !Array.isArray(attempt.questions) || attempt.questions.length === 0) {
    return null;
  }
  return attempt;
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
