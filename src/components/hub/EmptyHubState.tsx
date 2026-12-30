import { BookOpen, Clock, SearchX } from "lucide-react";
import type { TopicDefinition } from "../../types/textbook";
import { SubjectIcon } from "../ui/SubjectIcon";

interface EmptyHubStateProps {
  mode: "no-chapters" | "no-matches";
  topics?: TopicDefinition[];
  selectedTopicId?: string;
  onSelectTopic?: (topicId: string) => void;
  onResetFilters?: () => void;
}

export function EmptyHubState({
  mode,
  topics = [],
  selectedTopicId = "all",
  onSelectTopic,
  onResetFilters,
}: EmptyHubStateProps) {
  if (mode === "no-matches") {
    return (
      <section className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center shadow-xs">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand-soft-text">
          <SearchX className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-lg font-bold text-slate-900">
          Žádná kapitola neodpovídá zvoleným filtrům
        </h2>
        <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
          Zkus upravit hledaný výraz nebo zobrazit všechna historická období i stavy splnění.
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-hover"
          >
            Zrušit všechny filtry
          </button>
        )}
      </section>
    );
  }

  return (
    <section
      aria-label="Připravené tematické bloky dějepisu"
      className="rounded-3xl border border-amber-900/10 bg-white p-6 shadow-xs sm:p-8"
    >
      <div className="flex flex-col gap-3 border-b border-slate-100 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-soft-text">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Tematické bloky DějepisLab</span>
          </span>
          <h2 className="mt-2.5 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Čtyři historická období připravená pro první kapitoly
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600">
            Identita učebnice a tematická struktura jsou nastaveny. Jakmile přidáš první kapitoly do
            jednotlivých bloků, automaticky se zde zobrazí s výkladem souvislostí i procvičováním.
          </p>
        </div>

        {selectedTopicId !== "all" && onSelectTopic && (
          <button
            type="button"
            onClick={() => onSelectTopic("all")}
            className="inline-flex shrink-0 items-center self-start rounded-xl border border-slate-200 bg-surface px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-brand-border hover:bg-brand-soft hover:text-brand-soft-text"
          >
            Zobrazit všechny bloky
          </button>
        )}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {topics.map((topic, index) => {
          const isSelected = selectedTopicId === topic.id;
          const isDimmed = selectedTopicId !== "all" && !isSelected;

          return (
            <button
              key={topic.id}
              type="button"
              onClick={() => onSelectTopic?.(isSelected ? "all" : topic.id)}
              aria-pressed={isSelected}
              className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition ${
                isSelected
                  ? "border-brand-border bg-brand-soft/45 ring-2 ring-brand-soft"
                  : isDimmed
                    ? "border-slate-200/70 bg-slate-50/50 opacity-55 hover:opacity-100"
                    : "border-slate-200/90 bg-surface/65 hover:-translate-y-0.5 hover:border-brand-border hover:bg-white hover:shadow-sm"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl transition ${
                      isSelected
                        ? "bg-brand text-white shadow-xs"
                        : "bg-brand-soft text-brand-soft-text group-hover:bg-brand group-hover:text-white"
                    }`}
                  >
                    <SubjectIcon name={topic.icon ?? "book-open"} className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-brand-accent/8 px-2.5 py-1 text-[11px] font-semibold text-brand-accent">
                    Blok {index + 1}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-bold text-slate-900">{topic.label}</h3>

                {topic.period && (
                  <p className="mt-0.5 text-xs font-semibold text-brand">{topic.period}</p>
                )}

                {topic.description && (
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                    {topic.description}
                  </p>
                )}
              </div>

              <div className="mt-4 flex items-center gap-1.5 border-t border-slate-200/70 pt-3 text-[11px] font-medium text-slate-500">
                <Clock className="h-3.5 w-3.5 text-brand/80" aria-hidden="true" />
                <span>0 kapitol • Připraveno k doplnění</span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
