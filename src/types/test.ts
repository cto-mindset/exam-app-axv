export type OptionKey = 'A' | 'B' | 'C' | 'D';

export const OPTION_KEYS: readonly OptionKey[] = ['A', 'B', 'C', 'D'] as const;

export type QuestionType = 'theory' | 'comparison' | 'case';

export type Difficulty = 'easy' | 'medium' | 'hard';

export type TestMode = 'practice' | 'exam';

export type ThemeMode = 'light' | 'dark';

export interface Question {
  id: string;
  variant: number;
  type: QuestionType;
  difficulty: Difficulty;
  question: string;
  options: Record<OptionKey, string>;
  correct: OptionKey;
  explanation: string;
  source: string;
}

export interface TopicTestFile {
  schema_version: string;
  chapter: number;
  topic: string;
  title: string;
  source_md: string;
  questions: Question[];
}

export interface ChapterMeta {
  id: string;
  chapter: number;
  title: string;
  topics: string[];
}

export interface TopicMeta {
  id: string;
  chapter: number;
  topic: string;
  title: string;
  file: string;
  source_md: string;
  guide_file?: string;
  variants: number[];
  recommended_time_min: number;
  question_count: number;
  variant_counts: Record<string, number>;
}

export interface GuideComparison {
  title: string;
  left_label: string;
  left_text: string;
  right_label: string;
  right_text: string;
}

export interface GuideExample {
  title: string;
  description: string;
}

export interface GuideMistake {
  mistake: string;
  fix: string;
}

export interface GuidePracticeTask {
  title: string;
  steps: string[];
}

export interface GuideGlossaryItem {
  term: string;
  definition: string;
}

export interface TopicGuide {
  schema_version: string;
  chapter: number;
  topic: string;
  title: string;
  read_time_min: number;
  source_pages: string;
  summary: string;
  key_points: string[];
  comparisons: GuideComparison[];
  examples: GuideExample[];
  common_mistakes: GuideMistake[];
  practice_task: GuidePracticeTask;
  glossary: GuideGlossaryItem[];
}

export type GuideLoadResult =
  | { status: 'ready'; guide: TopicGuide }
  | { status: 'not-ready' }
  | { status: 'error'; message: string };

export interface PresetSelection {
  mode: 'by_variant' | 'random_balanced';
  variant?: number;
  variants?: 'all' | number[];
  per_topic?: number;
  total_questions?: number;
  shuffle_questions?: boolean;
  shuffle_options?: boolean;
}

export interface PresetMeta {
  id: string;
  title: string;
  kind: 'chapter_control' | 'chapter_practice' | 'final_mock';
  chapter: number | null;
  topics: string[];
  selection: PresetSelection;
  recommended_time_min: number;
}

export interface CatalogData {
  schema_version: string;
  course: string;
  schema_file: string;
  chapters: ChapterMeta[];
  topics: TopicMeta[];
  presets: PresetMeta[];
}

export interface PreparedQuestion extends Question {
  topicCode: string;
  topicTitle: string;
  originalCorrect: OptionKey;
}

export type TestTarget =
  | {
      kind: 'topic-variant';
      testId: string;
      topicCode: string;
      variant: number | 'all';
      title: string;
      subtitle: string;
      recommendedTimeMin: number;
    }
  | {
      kind: 'preset';
      testId: string;
      presetId: string;
      title: string;
      subtitle: string;
      recommendedTimeMin: number;
      defaultShuffleQuestions: boolean;
      defaultShuffleOptions: boolean;
    }
  | {
      kind: 'sample';
      testId: 'sample-1.1';
      title: string;
      subtitle: string;
      recommendedTimeMin: number;
    }
  | {
      kind: 'retry-wrong';
      testId: string;
      title: string;
      subtitle: string;
      recommendedTimeMin: number;
      questions: PreparedQuestion[];
    };

export interface TestSessionConfig {
  mode: TestMode;
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
  difficultyFilter: Difficulty | 'all';
  studentName: string;
  studentGroup: string;
}

export interface ActiveAttempt {
  testId: string;
  title: string;
  subtitle: string;
  mode: TestMode;
  timeLimitSec: number;
  startedAt: string;
  endsAt: string | null;
  currentIndex: number;
  questions: PreparedQuestion[];
  answers: Record<string, OptionKey>;
  flags: Record<string, boolean>;
  studentName: string;
  studentGroup: string;
  target: TestTarget;
}

export interface TopicBreakdownRow {
  topicCode: string;
  topicTitle: string;
  total: number;
  correct: number;
  wrong: number;
  unanswered: number;
  percent: number;
}

export interface CompletedResult {
  testId: string;
  title: string;
  subtitle: string;
  mode: TestMode;
  completedAt: string;
  spentSec: number;
  total: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  percent: number;
  studentName: string;
  studentGroup: string;
  topicBreakdown: TopicBreakdownRow[];
  questions: PreparedQuestion[];
  answers: Record<string, OptionKey>;
  flags: Record<string, boolean>;
  target: TestTarget;
}

export interface SavedTestStats {
  bestPercent: number;
  bestScore: number;
  total: number;
  lastPercent: number;
  attempts: number;
  lastCompletedAt: string;
}
