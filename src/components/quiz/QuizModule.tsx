import { useMemo, useState } from "react";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  XCircle,
} from "lucide-react";
import type { QuizAttemptSummary, QuizQuestion } from "../../types/textbook";

interface QuizModuleProps {
  title?: string;
  description?: string;
  questions: QuizQuestion[];
  /** Procentuální hranice pro úspěšné zvládnutí kvízu (výchozí 70 %) */
  passPercentage?: number;
  onComplete?: (summary: QuizAttemptSummary) => void;
  isChapterCompleted?: boolean;
  onMarkChapterCompleted?: () => void;
}

const OPTION_LETTERS = ["A", "B", "C", "D", "E", "F"];

/**
 * Sdílený kvízový modul pro procvičování s okamžitým vyhodnocením
 * a vysvětlením správné odpovědi po každé otázce.
 */
export function QuizModule({
  title = "Procvičování a ověření znalostí",
  description = "Vyber správnou odpověď. Okamžitě po kliknutí uvidíš vyhodnocení i vysvětlení.",
  questions,
  passPercentage = 70,
  onComplete,
  isChapterCompleted = false,
  onMarkChapterCompleted,
}: QuizModuleProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showHint, setShowHint] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const totalCount = questions.length;
  const currentQuestion = questions[currentIndex];
  const selectedOptionId = currentQuestion ? answers[currentQuestion.id] : undefined;
  const isAnswered = Boolean(selectedOptionId);

  const correctCount = useMemo(
    () =>
      questions.reduce((acc, question) => {
        return answers[question.id] === question.correctOptionId ? acc + 1 : acc;
      }, 0),
    [answers, questions],
  );

  if (totalCount === 0) {
    return (
      <section className="rounded-3xl border border-dashed border-slate-300 bg-white p-6 text-center sm:p-8">
        <HelpCircle className="mx-auto h-8 w-8 text-slate-400" aria-hidden="true" />
        <h2 className="mt-3 text-base font-semibold text-slate-800">{title}</h2>
        <p className="mt-1 text-sm text-slate-500">
          Pro tuto kapitolu zatím nebyly přidány žádné kvízové otázky.
        </p>
      </section>
    );
  }

  const handleSelectOption = (optionId: string) => {
    if (!currentQuestion || isAnswered) {
      return;
    }

    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionId,
    }));
  };

  const handleNext = () => {
    setShowHint(false);
    if (currentIndex + 1 < totalCount) {
      setCurrentIndex((prev) => prev + 1);
      return;
    }

    const percentage = Math.round((correctCount / totalCount) * 100);
    setIsFinished(true);
    onComplete?.({
      correctCount,
      totalCount,
      percentage,
      completedAt: new Date().toISOString(),
    });
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setAnswers({});
    setShowHint(false);
    setIsFinished(false);
  };

  if (isFinished) {
    const percentage = Math.round((correctCount / totalCount) * 100);
    const passed = percentage >= passPercentage;

    return (
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-slate-100 pb-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div
              className={
                passed
                  ? "flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600"
                  : "flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-amber-600"
              }
            >
              <Award className="h-7 w-7" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Výsledek procvičování
              </p>
              <h2 className="mt-0.5 text-2xl font-bold text-slate-900">
                {correctCount} z {totalCount} správně ({percentage} %)
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {passed
                  ? "Skvělá práce! Látku máš velmi dobře zvládnutou."
                  : "Dobrý pokus. Projdi si vysvětlení níže a klidně si kvíz zkus ještě jednou."}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {passed && onMarkChapterCompleted && !isChapterCompleted && (
              <button
                type="button"
                onClick={onMarkChapterCompleted}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Označit kapitolu jako splněnou</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-brand-border hover:bg-brand-soft hover:text-brand-soft-text"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Zkusit znovu</span>
            </button>
          </div>
        </div>

        <div className="mt-6 space-y-3">
          <h3 className="text-sm font-semibold text-slate-800">Přehled odpovědí a vysvětlení</h3>
          {questions.map((question, idx) => {
            const chosenId = answers[question.id];
            const isCorrect = chosenId === question.correctOptionId;
            const correctOption = question.options.find(
              (option) => option.id === question.correctOptionId,
            );
            const chosenOption = question.options.find((option) => option.id === chosenId);

            return (
              <div
                key={question.id}
                className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4"
              >
                <div className="flex items-start gap-3">
                  {isCorrect ? (
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                  ) : (
                    <XCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-rose-600"
                      aria-hidden="true"
                    />
                  )}
                  <div className="min-w-0 flex-1 text-sm">
                    <p className="font-semibold text-slate-900">
                      {idx + 1}. {question.prompt}
                    </p>
                    {!isCorrect && chosenOption && (
                      <p className="mt-1 text-rose-700">
                        Tvoje odpověď: <span className="font-medium">{chosenOption.label}</span>
                      </p>
                    )}
                    {correctOption && (
                      <p className="mt-1 text-emerald-700">
                        Správná odpověď: <span className="font-medium">{correctOption.label}</span>
                      </p>
                    )}
                    <p className="mt-2 leading-relaxed text-slate-600">{question.explanation}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    );
  }

  const isCurrentCorrect = selectedOptionId === currentQuestion.correctOptionId;
  const progressPercent = Math.round(((currentIndex + (isAnswered ? 1 : 0)) / totalCount) * 100);

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold text-slate-900">{title}</h2>
          <p className="mt-0.5 text-sm text-slate-500">{description}</p>
        </div>
        <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-soft-text">
          Otázka {currentIndex + 1} z {totalCount}
        </span>
      </div>

      {/* Průběh kvízu */}
      <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-amber-950/10">
        <div
          className="h-full rounded-full bg-brand transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Zadání aktuální otázky */}
      <div className="mt-6">
        <h3 className="text-base font-semibold leading-relaxed text-slate-900 sm:text-lg">
          {currentQuestion.prompt}
        </h3>

        {currentQuestion.hint && !isAnswered && (
          <div className="mt-3">
            {showHint ? (
              <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-sm text-amber-900">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                <p>{currentQuestion.hint}</p>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setShowHint(true)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-brand"
              >
                <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Zobrazit nápovědu</span>
              </button>
            )}
          </div>
        )}

        {/* Možnosti odpovědí */}
        <div className="mt-5 space-y-2.5">
          {currentQuestion.options.map((option, optionIndex) => {
            const isSelected = selectedOptionId === option.id;
            const isCorrectOption = option.id === currentQuestion.correctOptionId;

            let optionClasses =
              "border-slate-200 bg-white text-slate-800 hover:border-brand-border hover:bg-brand-soft/60";
            let badgeClasses = "bg-slate-100 text-slate-600";

            if (isAnswered) {
              if (isCorrectOption) {
                optionClasses = "border-emerald-300 bg-emerald-50 text-emerald-950";
                badgeClasses = "bg-emerald-600 text-white";
              } else if (isSelected) {
                optionClasses = "border-rose-300 bg-rose-50 text-rose-950";
                badgeClasses = "bg-rose-600 text-white";
              } else {
                optionClasses = "border-slate-200 bg-slate-50/60 text-slate-500 opacity-75";
              }
            }

            return (
              <button
                key={option.id}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelectOption(option.id)}
                className={`flex w-full items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-left text-sm font-medium transition ${optionClasses}`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${badgeClasses}`}
                >
                  {OPTION_LETTERS[optionIndex] ?? optionIndex + 1}
                </span>
                <span className="flex-1 leading-snug">{option.label}</span>
                {isAnswered && isCorrectOption && (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                )}
                {isAnswered && isSelected && !isCorrectOption && (
                  <XCircle className="h-5 w-5 shrink-0 text-rose-600" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        {/* Okamžité vysvětlení správné odpovědi */}
        {isAnswered && (
          <div
            role="status"
            aria-live="polite"
            className={
              isCurrentCorrect
                ? "mt-5 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 text-sm text-emerald-950"
                : "mt-5 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-sm text-amber-950"
            }
          >
            <p className="font-semibold">
              {isCurrentCorrect ? "Správná odpověď!" : "Nevadí, podívej se na správné vysvětlení:"}
            </p>
            <p className="mt-1 leading-relaxed">{currentQuestion.explanation}</p>
          </div>
        )}

        {/* Akce pro pokračování */}
        {isAnswered && (
          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-hover"
            >
              <span>{currentIndex + 1 < totalCount ? "Další otázka" : "Zobrazit výsledek"}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
