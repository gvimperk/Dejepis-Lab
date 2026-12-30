import { Filter, Search, X } from "lucide-react";
import type { CompletionFilter, TopicDefinition } from "../../types/textbook";
import { SubjectIcon } from "../ui/SubjectIcon";

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  topics: TopicDefinition[];
  selectedTopicId: string;
  onTopicChange: (topicId: string) => void;
  completionFilter: CompletionFilter;
  onCompletionFilterChange: (filter: CompletionFilter) => void;
  totalChapters: number;
  visibleChapters: number;
}

const COMPLETION_OPTIONS: { id: CompletionFilter; label: string }[] = [
  { id: "all", label: "Vše" },
  { id: "incomplete", label: "Nesplněné" },
  { id: "completed", label: "Splněné" },
];

export function FilterBar({
  searchQuery,
  onSearchChange,
  topics,
  selectedTopicId,
  onTopicChange,
  completionFilter,
  onCompletionFilterChange,
  totalChapters,
  visibleChapters,
}: FilterBarProps) {
  return (
    <section
      aria-label="Vyhledávání a filtrování kapitol"
      className="rounded-3xl border border-amber-900/10 bg-white p-4 shadow-xs sm:p-5"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        {/* Vyhledávací pole */}
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Hledat kapitolu, období, historickou událost nebo pojem…"
            aria-label="Hledat kapitolu"
            className="w-full rounded-2xl border border-slate-200 bg-surface/80 py-2.5 pr-10 pl-10 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-brand-border focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-soft"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Vymazat hledaný výraz"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-lg p-1 text-slate-400 transition hover:bg-slate-200/70 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Filtr podle stavu splnění */}
        <div
          role="group"
          aria-label="Filtr podle stavu splnění"
          className="inline-flex shrink-0 rounded-2xl border border-slate-200 bg-surface p-1"
        >
          {COMPLETION_OPTIONS.map((option) => {
            const isActive = completionFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => onCompletionFilterChange(option.id)}
                className={
                  isActive
                    ? "rounded-xl bg-brand px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition"
                    : "rounded-xl px-3.5 py-1.5 text-xs font-medium text-slate-600 transition hover:text-slate-900"
                }
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Filtrování podle tematických bloků */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Filter className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Tematické bloky:</span>
          </span>

          <button
            type="button"
            aria-pressed={selectedTopicId === "all"}
            onClick={() => onTopicChange("all")}
            className={
              selectedTopicId === "all"
                ? "inline-flex items-center gap-1.5 rounded-full bg-brand px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition"
                : "inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 transition hover:border-brand-border hover:bg-brand-soft hover:text-brand-soft-text"
            }
          >
            Všechna období
          </button>

          {topics.map((topic) => {
            const isActive = selectedTopicId === topic.id;
            return (
              <button
                key={topic.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => onTopicChange(topic.id)}
                className={
                  isActive
                    ? "inline-flex items-center gap-1.5 rounded-full bg-brand px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition"
                    : "inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 transition hover:border-brand-border hover:bg-brand-soft hover:text-brand-soft-text"
                }
              >
                {topic.icon && <SubjectIcon name={topic.icon} className="h-3.5 w-3.5" />}
                <span>{topic.label}</span>
              </button>
            );
          })}
        </div>

        <p className="text-xs font-medium text-slate-500">
          {totalChapters === 0
            ? "Zatím 0 kapitol • 4 připravené bloky"
            : `Zobrazeno ${visibleChapters} z ${totalChapters} kapitol`}
        </p>
      </div>
    </section>
  );
}
