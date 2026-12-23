import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { AlertCircle } from 'lucide-react';
import type {
  ActiveAttempt,
  CatalogData,
  CompletedResult,
  Difficulty,
  PreparedQuestion,
  SavedTestStats,
  TestSessionConfig,
  TestTarget,
  ThemeMode,
  TopicMeta,
} from './types/test';
import { loadCatalog } from './lib/testLoader';
import { prepareQuestions } from './lib/shuffle';
import {
  clearActiveAttempt,
  getSavedStats,
  loadActiveAttempt,
  loadTheme,
  recordTestResult,
  saveActiveAttempt,
  saveStudentInfo,
  saveTheme,
} from './lib/storage';
import { buildCompletedResult } from './lib/format';
import { Header, type NavSection } from './components/Header';
import { CatalogView } from './components/CatalogView';

const PreTestView = lazy(() =>
  import('./components/PreTestView').then((m) => ({ default: m.PreTestView })),
);
const ExamView = lazy(() =>
  import('./components/ExamView').then((m) => ({ default: m.ExamView })),
);
const ResultView = lazy(() =>
  import('./components/ResultView').then((m) => ({ default: m.ResultView })),
);
const GuidesView = lazy(() =>
  import('./components/GuidesView').then((m) => ({ default: m.GuidesView })),
);

type Screen = 'catalog' | 'pretest' | 'exam' | 'result' | 'guides';

function CatalogSkeleton() {
  return (
    <div
      className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8"
      aria-busy="true"
      aria-label="Test katalogi yuklanmoqda"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-6 md:flex-row md:items-end">
        <div className="space-y-2">
          <div className="skeleton h-8 w-64 rounded-lg" />
          <div className="skeleton h-4 w-80 max-w-full rounded-md" />
        </div>
        <div className="flex gap-5">
          <div className="skeleton h-10 w-20 rounded-md" />
          <div className="skeleton h-10 w-20 rounded-md" />
          <div className="skeleton h-10 w-20 rounded-md" />
        </div>
      </div>
      <div className="skeleton h-10 w-full max-w-md rounded-lg" />
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div className="skeleton h-36 rounded-xl" />
        <div className="skeleton h-36 rounded-xl" />
        <div className="skeleton h-36 rounded-xl" />
        <div className="skeleton h-36 rounded-xl" />
      </div>
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => loadTheme());
  const [catalog, setCatalog] = useState<CatalogData | null>(null);
  const [catalogError, setCatalogError] = useState<string | null>(null);
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [reloadCount, setReloadCount] = useState(0);

  const [savedStats, setSavedStats] = useState<Record<string, SavedTestStats>>(() =>
    getSavedStats(),
  );
  const [screen, setScreen] = useState<Screen>('catalog');
  const [activeGuideTopic, setActiveGuideTopic] = useState<string | null>(null);
  const [selectedTarget, setSelectedTarget] = useState<TestTarget | null>(null);
  const [initialDifficulty, setInitialDifficulty] = useState<Difficulty | 'all'>('all');
  const [activeAttempt, setActiveAttempt] = useState<ActiveAttempt | null>(null);
  const [completedResult, setCompletedResult] = useState<CompletedResult | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    saveTheme(theme);
  }, [theme]);

  const finishAttempt = useCallback((attempt: ActiveAttempt) => {
    const startMs = new Date(attempt.startedAt).getTime();
    let spentSec = Math.max(0, Math.floor((Date.now() - startMs) / 1000));
    if (attempt.mode === 'exam' && attempt.timeLimitSec > 0 && spentSec > attempt.timeLimitSec) {
      spentSec = attempt.timeLimitSec;
    }

    const result = buildCompletedResult({
      testId: attempt.testId,
      title: attempt.title,
      subtitle: attempt.subtitle,
      mode: attempt.mode,
      spentSec,
      studentName: attempt.studentName,
      studentGroup: attempt.studentGroup,
      questions: attempt.questions,
      answers: attempt.answers,
      flags: attempt.flags,
      target: attempt.target,
    });

    const nextStats = recordTestResult(result);
    setSavedStats(nextStats);
    clearActiveAttempt();
    setActiveAttempt(null);
    setCompletedResult(result);
    setScreen('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setCatalogLoading(true);
    setCatalogError(null);

    loadCatalog(controller.signal)
      .then((data) => {
        if (controller.signal.aborted) return;
        setCatalog(data);
        setCatalogLoading(false);

        const stored = loadActiveAttempt();
        if (stored) {
          if (stored.mode === 'exam' && stored.endsAt) {
            const endsMs = new Date(stored.endsAt).getTime();
            if (Date.now() >= endsMs) {
              finishAttempt(stored);
              return;
            }
          }
          setActiveAttempt(stored);
          setScreen('exam');
        }
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setCatalogError(err instanceof Error ? err.message : 'Katalogni yuklab bo‘lmadi.');
        setCatalogLoading(false);
      });

    return () => {
      controller.abort();
    };
  }, [reloadCount, finishAttempt]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleSelectTarget = (target: TestTarget, diffFilter: Difficulty | 'all') => {
    setSelectedTarget(target);
    setInitialDifficulty(diffFilter);
    setScreen('pretest');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSample = () => {
    handleSelectTarget(
      {
        kind: 'sample',
        testId: 'sample-1.1',
        title: 'Namuna test — 1.1. UX dizaynning strategik roli',
        subtitle: 'Platformani sinash uchun 2 ta savol (1.1.sample.json)',
        recommendedTimeMin: 5,
      },
      'all',
    );
  };

  const handleStartTest = (questions: PreparedQuestion[], config: TestSessionConfig) => {
    if (!selectedTarget) return;
    if (config.studentName || config.studentGroup) {
      saveStudentInfo(config.studentName, config.studentGroup);
    }

    const prepared = prepareQuestions(questions, {
      shuffleQuestions: config.shuffleQuestions,
      shuffleOptions: config.shuffleOptions,
      difficultyFilter: config.difficultyFilter,
    });

    const now = Date.now();
    const timeLimitSec =
      config.mode === 'exam' ? Math.max(60, selectedTarget.recommendedTimeMin * 60) : 0;

    const attempt: ActiveAttempt = {
      testId: selectedTarget.testId,
      title: selectedTarget.title,
      subtitle: selectedTarget.subtitle,
      mode: config.mode,
      timeLimitSec,
      startedAt: new Date(now).toISOString(),
      endsAt: config.mode === 'exam' ? new Date(now + timeLimitSec * 1000).toISOString() : null,
      currentIndex: 0,
      questions: prepared,
      answers: {},
      flags: {},
      studentName: config.studentName,
      studentGroup: config.studentGroup,
      target: selectedTarget,
    };

    saveActiveAttempt(attempt);
    setActiveAttempt(attempt);
    setCompletedResult(null);
    setScreen('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateAttempt = useCallback((next: ActiveAttempt) => {
    setActiveAttempt(next);
    saveActiveAttempt(next);
  }, []);

  const handleRetryWrong = () => {
    if (!completedResult) return;
    const wrongQuestions = completedResult.questions.filter(
      (q) => completedResult.answers[q.id] !== q.correct,
    );
    if (wrongQuestions.length === 0) return;

    const retryTarget: TestTarget = {
      kind: 'retry-wrong',
      testId: `${completedResult.testId}-retry`,
      title: `Xatolarni qayta yechish — ${completedResult.title}`,
      subtitle: `${wrongQuestions.length} ta noto‘g‘ri yoki tashlab ketilgan savol`,
      recommendedTimeMin: Math.max(3, Math.ceil(wrongQuestions.length * 1.5)),
      questions: wrongQuestions.map((q) => ({ ...q, options: { ...q.options } })),
    };

    const now = Date.now();
    const attempt: ActiveAttempt = {
      testId: retryTarget.testId,
      title: retryTarget.title,
      subtitle: retryTarget.subtitle,
      mode: 'practice',
      timeLimitSec: 0,
      startedAt: new Date(now).toISOString(),
      endsAt: null,
      currentIndex: 0,
      questions: retryTarget.questions,
      answers: {},
      flags: {},
      studentName: completedResult.studentName,
      studentGroup: completedResult.studentGroup,
      target: retryTarget,
    };

    saveActiveAttempt(attempt);
    setActiveAttempt(attempt);
    setCompletedResult(null);
    setScreen('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetake = () => {
    if (!completedResult) return;
    handleSelectTarget(completedResult.target, 'all');
  };

  const handleGoHome = useCallback(() => {
    setScreen('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenGuide = useCallback((topicCode: string | null) => {
    setActiveGuideTopic(topicCode);
    setScreen('guides');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigateSection = useCallback(
    (section: NavSection) => {
      if (section === 'guides') {
        handleOpenGuide(null);
      } else {
        handleGoHome();
      }
    },
    [handleOpenGuide, handleGoHome],
  );

  const handleStartTopicTestFromGuide = (topic: TopicMeta) => {
    handleSelectTarget(
      {
        kind: 'topic-variant',
        testId: `${topic.id}-all`,
        topicCode: topic.topic,
        variant: 'all',
        title: `${topic.topic}. ${topic.title}`,
        subtitle: `${topic.chapter}-bob · Barcha variantlar`,
        recommendedTimeMin: topic.recommended_time_min,
      },
      'all',
    );
  };

  const handleDiscardAttempt = () => {
    clearActiveAttempt();
    setActiveAttempt(null);
  };

  // Focus Mode renders its own minimal header
  if (screen === 'exam' && activeAttempt && catalog) {
    return (
      <Suspense fallback={<CatalogSkeleton />}>
        <ExamView
          catalog={catalog}
          attempt={activeAttempt}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onExit={handleGoHome}
          onUpdateAttempt={handleUpdateAttempt}
          onFinish={finishAttempt}
        />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <Header
        theme={theme}
        onToggleTheme={handleToggleTheme}
        activeSection={screen === 'guides' ? 'guides' : 'tests'}
        onNavigateSection={handleNavigateSection}
        showBack={screen === 'pretest' || screen === 'result'}
        onBack={handleGoHome}
        showSampleShortcut={screen === 'catalog' && Boolean(catalog)}
        onOpenSample={handleOpenSample}
      />

      <main className="pb-12">
        {catalogLoading ? (
          <CatalogSkeleton />
        ) : catalogError || !catalog ? (
          <div className="mx-auto max-w-xl px-4 py-16">
            <div className="rounded-2xl border border-[var(--danger-border)] bg-[var(--danger-soft)] p-6 text-[var(--danger-fg)]">
              <div className="flex items-start gap-3">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                <div>
                  <h2 className="text-base font-semibold">Katalogni yuklashda xatolik</h2>
                  <p className="mt-1 text-sm text-[var(--text)]">{catalogError}</p>
                  <button
                    type="button"
                    onClick={() => setReloadCount((c) => c + 1)}
                    className="mt-4 h-9 rounded-lg bg-[var(--text)] px-4 text-sm font-medium text-[var(--surface)] hover:opacity-90"
                  >
                    Qayta urinish
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : screen === 'catalog' ? (
          <CatalogView
            catalog={catalog}
            savedStats={savedStats}
            activeAttempt={activeAttempt}
            onSelectTarget={handleSelectTarget}
            onOpenGuide={(code) => handleOpenGuide(code)}
            onResumeAttempt={() => setScreen('exam')}
            onDiscardAttempt={handleDiscardAttempt}
          />
        ) : screen === 'guides' ? (
          <Suspense fallback={<CatalogSkeleton />}>
            <GuidesView
              catalog={catalog}
              initialTopicCode={activeGuideTopic}
              onSelectTopic={(code) => {
                setActiveGuideTopic(code);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onStartTopicTest={handleStartTopicTestFromGuide}
            />
          </Suspense>
        ) : screen === 'pretest' && selectedTarget ? (
          <Suspense fallback={<CatalogSkeleton />}>
            <PreTestView
              catalog={catalog}
              target={selectedTarget}
              initialDifficulty={initialDifficulty}
              onCancel={handleGoHome}
              onOpenGuide={(code) => handleOpenGuide(code)}
              onStart={handleStartTest}
            />
          </Suspense>
        ) : screen === 'result' && completedResult ? (
          <Suspense fallback={<CatalogSkeleton />}>
            <ResultView
              catalog={catalog}
              result={completedResult}
              onRetryWrong={handleRetryWrong}
              onRetake={handleRetake}
              onGoHome={handleGoHome}
            />
          </Suspense>
        ) : null}
      </main>
    </div>
  );
}
