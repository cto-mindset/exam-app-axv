import type {
  CompletedResult,
  Difficulty,
  OptionKey,
  PreparedQuestion,
  QuestionType,
  TestMode,
  TestTarget,
  TopicBreakdownRow,
} from '../types/test';

export function normalizeUzbekSearch(value: string): string {
  return value.toLowerCase().replace(/['‘’ʻʼ`´]/g, "'");
}

export function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  const mm = String(mins).padStart(2, '0');
  const ss = String(secs).padStart(2, '0');
  if (hours > 0) {
    return `${hours}:${mm}:${ss}`;
  }
  return `${mm}:${ss}`;
}

export function formatDateTime(iso: string): string {
  try {
    const d = new Date(iso);
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const yyyy = d.getFullYear();
    const hh = String(d.getHours()).padStart(2, '0');
    const min = String(d.getMinutes()).padStart(2, '0');
    return `${dd}.${mm}.${yyyy} ${hh}:${min}`;
  } catch {
    return iso;
  }
}

export function getDifficultyLabel(difficulty: Difficulty): string {
  switch (difficulty) {
    case 'easy':
      return 'Oson';
    case 'medium':
      return 'O‘rta';
    case 'hard':
      return 'Qiyin';
  }
}

export function getTypeLabel(type: QuestionType): string {
  switch (type) {
    case 'theory':
      return 'Nazariya';
    case 'comparison':
      return 'Taqqoslash';
    case 'case':
      return 'Keys';
  }
}

export function getModeLabel(mode: TestMode): string {
  return mode === 'practice' ? 'Mashq rejimi' : 'Real imtihon';
}

export function getResultStatus(percent: number): {
  label: string;
  tone: 'emerald' | 'blue' | 'amber' | 'rose';
} {
  if (percent >= 86) return { label: 'A’lo natija', tone: 'emerald' };
  if (percent >= 71) return { label: 'Yaxshi natija', tone: 'blue' };
  if (percent >= 56) return { label: 'Qoniqarli', tone: 'amber' };
  return { label: 'Qayta ko‘rib chiqish kerak', tone: 'rose' };
}

export function buildCompletedResult(params: {
  testId: string;
  title: string;
  subtitle: string;
  mode: TestMode;
  spentSec: number;
  studentName: string;
  studentGroup: string;
  questions: PreparedQuestion[];
  answers: Record<string, OptionKey>;
  flags: Record<string, boolean>;
  target: TestTarget;
}): CompletedResult {
  const { questions, answers } = params;
  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;

  const byTopic = new Map<
    string,
    { topicTitle: string; total: number; correct: number; wrong: number; unanswered: number }
  >();

  for (const q of questions) {
    const selected = answers[q.id];
    const bucket = byTopic.get(q.topicCode) ?? {
      topicTitle: q.topicTitle,
      total: 0,
      correct: 0,
      wrong: 0,
      unanswered: 0,
    };
    bucket.total += 1;

    if (!selected) {
      unansweredCount += 1;
      bucket.unanswered += 1;
    } else if (selected === q.correct) {
      correctCount += 1;
      bucket.correct += 1;
    } else {
      wrongCount += 1;
      bucket.wrong += 1;
    }
    byTopic.set(q.topicCode, bucket);
  }

  const total = questions.length;
  const percent = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  const topicBreakdown: TopicBreakdownRow[] = Array.from(byTopic.entries())
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([topicCode, b]) => ({
      topicCode,
      topicTitle: b.topicTitle,
      total: b.total,
      correct: b.correct,
      wrong: b.wrong,
      unanswered: b.unanswered,
      percent: b.total > 0 ? Math.round((b.correct / b.total) * 100) : 0,
    }));

  return {
    testId: params.testId,
    title: params.title,
    subtitle: params.subtitle,
    mode: params.mode,
    completedAt: new Date().toISOString(),
    spentSec: Math.max(0, Math.round(params.spentSec)),
    total,
    correctCount,
    wrongCount,
    unansweredCount,
    percent,
    studentName: params.studentName.trim(),
    studentGroup: params.studentGroup.trim(),
    topicBreakdown,
    questions,
    answers,
    flags: params.flags,
    target: params.target,
  };
}
