import { Component, Suspense, lazy, useMemo, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { AlertCircle, ArrowLeft, Loader2 } from "lucide-react";
import { getAdjacentChapters, getChapterBySlug, getTopicById } from "../chapters";
import type { QuizAttemptSummary } from "../types/textbook";
import { NotFoundPage } from "./NotFoundPage";

interface ChapterPageProps {
  isCompleted: (slug: string) => boolean;
  toggleCompleted: (slug: string) => void;
  markCompleted: (slug: string) => void;
  getQuizResult: (slug: string) => QuizAttemptSummary | undefined;
  recordQuizResult: (slug: string, summary: QuizAttemptSummary) => void;
}

interface ChapterErrorBoundaryState {
  hasError: boolean;
}

class ChapterErrorBoundary extends Component<
  { children: ReactNode },
  ChapterErrorBoundaryState
> {
  state: ChapterErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ChapterErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-surface p-6">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xs">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
              <AlertCircle className="h-6 w-6" aria-hidden="true" />
            </div>
            <h1 className="mt-4 text-lg font-bold text-slate-900">
              Kapitolu se nepodařilo načíst
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Při otevírání této kapitoly došlo k neočekávané chybě. Vrať se prosím zpět na
              rozcestník.
            </p>
            <Link
              to="/"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-hover"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Zpět na rozcestník</span>
            </Link>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export function ChapterPage({
  isCompleted,
  toggleCompleted,
  markCompleted,
  getQuizResult,
  recordQuizResult,
}: ChapterPageProps) {
  const { slug = "" } = useParams();
  const chapter = getChapterBySlug(slug);

  const LazyChapterComponent = useMemo(
    () => (chapter ? lazy(chapter.loadComponent) : null),
    [chapter],
  );

  if (!chapter || !LazyChapterComponent) {
    return (
      <NotFoundPage
        title="Kapitola nebyla nalezena"
        description="Požadovaná kapitola v učebnici neexistuje nebo zatím nebyla přidána."
      />
    );
  }

  const topicLabel = getTopicById(chapter.topicId)?.label;
  const { previous, next } = getAdjacentChapters(chapter.slug);

  return (
    <ChapterErrorBoundary key={chapter.slug}>
      <Suspense
        fallback={
          <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-surface p-6 text-slate-600">
            <Loader2 className="h-7 w-7 animate-spin text-brand" aria-hidden="true" />
            <p className="text-sm font-medium">Načítám kapitolu…</p>
          </div>
        }
      >
        <LazyChapterComponent
          chapter={chapter}
          topicLabel={topicLabel}
          isCompleted={isCompleted(chapter.slug)}
          onToggleCompleted={() => toggleCompleted(chapter.slug)}
          onMarkCompleted={() => markCompleted(chapter.slug)}
          quizResult={getQuizResult(chapter.slug)}
          onQuizComplete={(summary) => recordQuizResult(chapter.slug, summary)}
          previousChapter={previous}
          nextChapter={next}
        />
      </Suspense>
    </ChapterErrorBoundary>
  );
}
