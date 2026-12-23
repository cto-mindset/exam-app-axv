import type { CompletedResult } from '../types/test';
import { formatDuration, getDifficultyLabel, getModeLabel, getTypeLabel } from './format';

function sanitizeFilePart(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9._-]+/g, '-').replace(/^-|-$/g, '') || 'test';
}

function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function csvCell(value: string | number | null | undefined): string {
  const str = String(value ?? '');
  if (/[",\r\n;]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function downloadResultJson(result: CompletedResult): void {
  const datePart = result.completedAt.slice(0, 10);
  const filename = `natija-${sanitizeFilePart(result.testId)}-${datePart}.json`;

  const payload = {
    test_id: result.testId,
    title: result.title,
    mode: result.mode,
    mode_label: getModeLabel(result.mode),
    student_name: result.studentName || null,
    student_group: result.studentGroup || null,
    completed_at: result.completedAt,
    spent_seconds: result.spentSec,
    spent_formatted: formatDuration(result.spentSec),
    score: {
      correct: result.correctCount,
      wrong: result.wrongCount,
      unanswered: result.unansweredCount,
      total: result.total,
      percent: result.percent,
    },
    topic_breakdown: result.topicBreakdown,
    answers: result.questions.map((q, index) => {
      const selected = result.answers[q.id] ?? null;
      const status =
        selected === null ? 'unanswered' : selected === q.correct ? 'correct' : 'wrong';
      return {
        number: index + 1,
        id: q.id,
        topic: q.topicCode,
        variant: q.variant,
        type: q.type,
        difficulty: q.difficulty,
        question: q.question,
        selected,
        correct: q.correct,
        status,
        flagged: Boolean(result.flags[q.id]),
        source: q.source,
      };
    }),
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  triggerDownload(blob, filename);
}

export function downloadResultCsv(result: CompletedResult): void {
  const datePart = result.completedAt.slice(0, 10);
  const filename = `natija-${sanitizeFilePart(result.testId)}-${datePart}.csv`;

  const metaLines = [
    ['Test', result.title],
    ['Rejim', getModeLabel(result.mode)],
    ['O‘quvchi', result.studentName || '—'],
    ['Guruh', result.studentGroup || '—'],
    ['Sana', result.completedAt],
    ['Ball', `${result.correctCount}/${result.total} (${result.percent}%)`],
    ['Sarflangan vaqt', formatDuration(result.spentSec)],
    [],
  ];

  const header = [
    '№',
    'ID',
    'Mavzu',
    'Turi',
    'Qiyinlik',
    'Savol',
    'Tanlangan javob',
    'To‘g‘ri javob',
    'Holat',
    'Manba',
  ];

  const rows = result.questions.map((q, idx) => {
    const selected = result.answers[q.id] ?? null;
    const statusLabel =
      selected === null ? 'Javobsiz' : selected === q.correct ? 'To‘g‘ri' : 'Noto‘g‘ri';
    const selectedText = selected ? `${selected}) ${q.options[selected]}` : '—';
    const correctText = `${q.correct}) ${q.options[q.correct]}`;
    return [
      idx + 1,
      q.id,
      q.topicCode,
      getTypeLabel(q.type),
      getDifficultyLabel(q.difficulty),
      q.question,
      selectedText,
      correctText,
      statusLabel,
      q.source,
    ];
  });

  const csvContent = [...metaLines, header, ...rows]
    .map((line) => line.map(csvCell).join(','))
    .join('\r\n');

  // Prefix UTF-8 BOM so Uzbek characters open cleanly in Microsoft Excel
  const blob = new Blob(['\uFEFF' + csvContent], {
    type: 'text/csv;charset=utf-8',
  });
  triggerDownload(blob, filename);
}
