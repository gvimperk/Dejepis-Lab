import { useCallback, useEffect, useState } from "react";
import { subjectConfig } from "../config/subject";
import type { ProgressState, QuizAttemptSummary } from "../types/textbook";

const EMPTY_PROGRESS: ProgressState = {
  completedSlugs: [],
  quizResults: {},
};

function loadProgress(storageKey: string): ProgressState {
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) {
      return EMPTY_PROGRESS;
    }
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      completedSlugs: Array.isArray(parsed.completedSlugs)
        ? parsed.completedSlugs.filter((item): item is string => typeof item === "string")
        : [],
      quizResults:
        parsed.quizResults && typeof parsed.quizResults === "object" ? parsed.quizResults : {},
    };
  } catch {
    return EMPTY_PROGRESS;
  }
}

function saveProgress(storageKey: string, state: ProgressState): void {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    // V anonymním režimu nebo při plném úložišti necháme aplikaci běžet bez chyby.
  }
}

export function useProgress() {
  const storageKey = subjectConfig.storageKey;
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress(storageKey));

  useEffect(() => {
    saveProgress(storageKey, progress);
  }, [storageKey, progress]);

  const isCompleted = useCallback(
    (slug: string) => progress.completedSlugs.includes(slug),
    [progress.completedSlugs],
  );

  const toggleCompleted = useCallback((slug: string) => {
    setProgress((prev) => {
      const exists = prev.completedSlugs.includes(slug);
      return {
        ...prev,
        completedSlugs: exists
          ? prev.completedSlugs.filter((item) => item !== slug)
          : [...prev.completedSlugs, slug],
      };
    });
  }, []);

  const markCompleted = useCallback((slug: string) => {
    setProgress((prev) => {
      if (prev.completedSlugs.includes(slug)) {
        return prev;
      }
      return {
        ...prev,
        completedSlugs: [...prev.completedSlugs, slug],
      };
    });
  }, []);

  const recordQuizResult = useCallback((slug: string, summary: QuizAttemptSummary) => {
    setProgress((prev) => {
      const previous = prev.quizResults[slug];
      const bestSummary =
        previous && previous.percentage > summary.percentage ? previous : summary;
      return {
        ...prev,
        quizResults: {
          ...prev.quizResults,
          [slug]: bestSummary,
        },
      };
    });
  }, []);

  const getQuizResult = useCallback(
    (slug: string): QuizAttemptSummary | undefined => progress.quizResults[slug],
    [progress.quizResults],
  );

  const resetProgress = useCallback(() => {
    setProgress(EMPTY_PROGRESS);
    try {
      window.localStorage.removeItem(storageKey);
    } catch {
      // Bezpečné ignorování chyby úložiště
    }
  }, [storageKey]);

  const hasAnyProgress =
    progress.completedSlugs.length > 0 || Object.keys(progress.quizResults).length > 0;

  return {
    progress,
    isCompleted,
    toggleCompleted,
    markCompleted,
    recordQuizResult,
    getQuizResult,
    resetProgress,
    hasAnyProgress,
  };
}
