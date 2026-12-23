import { OPTION_KEYS, type Difficulty, type OptionKey, type PreparedQuestion } from '../types/test';

export function shuffleArray<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Shuffles A/B/C/D options while accurately remapping `correct` to the new key.
 */
export function shuffleQuestionOptions(question: PreparedQuestion): PreparedQuestion {
  const entries = OPTION_KEYS.map((key) => ({
    text: question.options[key],
    isCorrect: key === question.correct,
  }));

  const shuffled = shuffleArray(entries);
  const newOptions = {} as Record<OptionKey, string>;
  let newCorrect: OptionKey = question.correct;

  OPTION_KEYS.forEach((key, idx) => {
    newOptions[key] = shuffled[idx].text;
    if (shuffled[idx].isCorrect) {
      newCorrect = key;
    }
  });

  return {
    ...question,
    options: newOptions,
    correct: newCorrect,
  };
}

export function prepareQuestions(
  questions: PreparedQuestion[],
  opts: {
    shuffleQuestions: boolean;
    shuffleOptions: boolean;
    difficultyFilter: Difficulty | 'all';
  },
): PreparedQuestion[] {
  let result =
    opts.difficultyFilter === 'all'
      ? [...questions]
      : questions.filter((q) => q.difficulty === opts.difficultyFilter);

  if (opts.shuffleQuestions) {
    result = shuffleArray(result);
  }

  if (opts.shuffleOptions) {
    result = result.map(shuffleQuestionOptions);
  }

  return result;
}
