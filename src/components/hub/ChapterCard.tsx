import { Link } from "react-router-dom";
import { ArrowRight, Award, CheckCircle2, Circle, Clock } from "lucide-react";
import type { ChapterMeta, QuizAttemptSummary, SubjectIconName } from "../../types/textbook";
import { SubjectIcon } from "../ui/SubjectIcon";

interface ChapterCardProps {
  chapter: ChapterMeta;
  topicLabel?: string;
  topicIcon?: SubjectIconName;
  isCompleted: boolean;
  quizResult?: QuizAttemptSummary;
  onToggleCompleted: () => void;
}

export function ChapterCard({
  chapter,
  topicLabel,
  topicIcon,
  isCompleted,
  quizResult,
  onToggleCompleted,
}: ChapterCardProps) {
  return (
    <article
      className={
        isCompleted
          ? "group flex flex-col justify-between rounded-3xl border border-emerald-200/90 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
          : "group flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-brand-border hover:shadow-md"
      }
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-full bg-brand-soft px-2.5 py-1 text-brand-soft-text">
              Kapitola {chapter.order}
            </span>
            {topicLabel && (
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-slate-700">
                {topicIcon && <SubjectIcon name={topicIcon} className="h-3.5 w-3.5 text-brand" />}
                <span>{topicLabel}</span>
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleCompleted}
            aria-label={
              isCompleted
                ? `Zrušit splnění kapitoly ${chapter.title}`
                : `Označit kapitolu ${chapter.title} jako splněnou`
            }
            title={isCompleted ? "Splněno (kliknutím zrušíš)" : "Označit jako splněnou"}
            className={
              isCompleted
                ? "rounded-full p-1 text-emerald-600 transition hover:bg-emerald-50"
                : "rounded-full p-1 text-slate-300 transition hover:bg-slate-100 hover:text-brand"
            }
          >
            {isCompleted ? (
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Circle className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        <h2 className="mt-3.5 text-lg font-bold tracking-tight text-slate-900">
          <Link
            to={`/kapitola/${chapter.slug}`}
            className="transition hover:text-brand focus:outline-none focus:underline"
          >
            {chapter.title}
          </Link>
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-slate-600">{chapter.summary}</p>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-500">
          {typeof chapter.estimatedMinutes === "number" && (
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {chapter.estimatedMinutes} min
            </span>
          )}
          {quizResult && (
            <span className="inline-flex items-center gap-1 text-emerald-700">
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              Kvíz {quizResult.percentage} %
            </span>
          )}
        </div>

        <Link
          to={`/kapitola/${chapter.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition group-hover:translate-x-0.5 hover:text-brand-hover"
        >
          <span>Otevřít</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
