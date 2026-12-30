import { Award } from "lucide-react";
import { QuizModule } from "../../components/quiz/QuizModule";
import type { QuizAttemptSummary } from "../../types/textbook";
import { chapter01Quiz } from "./quiz";

interface PracticeTabProps {
  isCompleted: boolean;
  onMarkCompleted: () => void;
  quizResult?: QuizAttemptSummary;
  onQuizComplete: (summary: QuizAttemptSummary) => void;
}

export function PracticeTab({
  isCompleted,
  onMarkCompleted,
  quizResult,
  onQuizComplete,
}: PracticeTabProps) {
  return (
    <div className="space-y-4">
      {quizResult && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/75 px-4 py-3 text-sm text-emerald-900">
          <span className="inline-flex items-center gap-2 font-semibold">
            <Award className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            <span>
              Nejlepší uložený výsledek: {quizResult.correctCount} z {quizResult.totalCount} (
              {quizResult.percentage} %)
            </span>
          </span>
          <span className="text-xs text-emerald-700">
            Kvíz si můžeš kdykoliv zopakovat pro upevnění souvislostí.
          </span>
        </div>
      )}

      <QuizModule
        title="Procvičování: souvislosti, příčiny a důsledky"
        description="Vyber vždy jednu odpověď. Po kliknutí okamžitě uvidíš vyhodnocení i vysvětlení historických souvislostí."
        questions={chapter01Quiz}
        passPercentage={75}
        onComplete={onQuizComplete}
        isChapterCompleted={isCompleted}
        onMarkChapterCompleted={onMarkCompleted}
      />
    </div>
  );
}
