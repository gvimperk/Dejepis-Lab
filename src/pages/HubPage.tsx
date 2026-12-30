import { useMemo, useState } from "react";
import { getSortedChapters, getTopicById, topics } from "../chapters";
import { ChapterCard } from "../components/hub/ChapterCard";
import { EmptyHubState } from "../components/hub/EmptyHubState";
import { FilterBar } from "../components/hub/FilterBar";
import { ProgressSummary } from "../components/hub/ProgressSummary";
import { SubjectIcon } from "../components/ui/SubjectIcon";
import { subjectConfig } from "../config/subject";
import type { CompletionFilter, QuizAttemptSummary } from "../types/textbook";

interface HubPageProps {
  isCompleted: (slug: string) => boolean;
  toggleCompleted: (slug: string) => void;
  getQuizResult: (slug: string) => QuizAttemptSummary | undefined;
  hasAnyProgress: boolean;
  resetProgress: () => void;
}

export function HubPage({
  isCompleted,
  toggleCompleted,
  getQuizResult,
  hasAnyProgress,
  resetProgress,
}: HubPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopicId, setSelectedTopicId] = useState<string>("all");
  const [completionFilter, setCompletionFilter] = useState<CompletionFilter>("all");

  const allChapters = useMemo(() => getSortedChapters(), []);

  const completedCount = useMemo(
    () => allChapters.filter((chapter) => isCompleted(chapter.slug)).length,
    [allChapters, isCompleted],
  );

  const filteredChapters = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLocaleLowerCase("cs");

    return allChapters.filter((chapter) => {
      if (selectedTopicId !== "all" && chapter.topicId !== selectedTopicId) {
        return false;
      }

      const chapterDone = isCompleted(chapter.slug);
      if (completionFilter === "completed" && !chapterDone) {
        return false;
      }
      if (completionFilter === "incomplete" && chapterDone) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      const topicLabel = getTopicById(chapter.topicId)?.label ?? "";
      const haystack = [
        chapter.title,
        chapter.summary,
        topicLabel,
        ...(chapter.keywords ?? []),
      ]
        .join(" ")
        .toLocaleLowerCase("cs");

      return haystack.includes(normalizedQuery);
    });
  }, [allChapters, completionFilter, isCompleted, searchQuery, selectedTopicId]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedTopicId("all");
    setCompletionFilter("all");
  };

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      {/* Historická hlavička rozcestníku v paletě břidlice + sytě jantarové */}
      <header className="relative overflow-hidden border-b border-slate-800/80 bg-brand-accent text-white">
        <div className="h-1.5 w-full bg-gradient-to-r from-brand via-amber-500 to-brand" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(180,83,9,0.28),transparent_55%),radial-gradient(circle_at_bottom_left,rgba(245,158,11,0.12),transparent_45%)]"
        />

        <div className="relative mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 sm:py-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand text-white shadow-md ring-1 ring-amber-300/35">
              <SubjectIcon name={subjectConfig.icon} className="h-7 w-7" />
            </div>
            <div className="min-w-0">
              <span className="inline-flex items-center rounded-full border border-amber-400/30 bg-brand/30 px-3 py-1 text-xs font-semibold tracking-wide text-amber-200">
                {subjectConfig.badge}
              </span>
              <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {subjectConfig.title}
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
                {subjectConfig.subtitle}
              </p>
            </div>
          </div>

          <ProgressSummary
            completedCount={completedCount}
            totalCount={allChapters.length}
            hasAnyProgress={hasAnyProgress}
            onResetProgress={resetProgress}
          />
        </div>
      </header>

      {/* Hlavní obsah rozcestníku */}
      <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-8 sm:px-6">
        <FilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          topics={topics}
          selectedTopicId={selectedTopicId}
          onTopicChange={setSelectedTopicId}
          completionFilter={completionFilter}
          onCompletionFilterChange={setCompletionFilter}
          totalChapters={allChapters.length}
          visibleChapters={filteredChapters.length}
        />

        {allChapters.length === 0 ? (
          <EmptyHubState
            mode="no-chapters"
            topics={topics}
            selectedTopicId={selectedTopicId}
            onSelectTopic={setSelectedTopicId}
          />
        ) : filteredChapters.length === 0 ? (
          <EmptyHubState mode="no-matches" onResetFilters={handleResetFilters} />
        ) : (
          <section
            aria-label="Seznam kapitol"
            className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredChapters.map((chapter) => {
              const topic = getTopicById(chapter.topicId);
              return (
                <ChapterCard
                  key={chapter.slug}
                  chapter={chapter}
                  topicLabel={topic?.label}
                  topicIcon={topic?.icon}
                  isCompleted={isCompleted(chapter.slug)}
                  quizResult={getQuizResult(chapter.slug)}
                  onToggleCompleted={() => toggleCompleted(chapter.slug)}
                />
              );
            })}
          </section>
        )}
      </main>

      {/* Patička */}
      <footer className="border-t border-amber-900/10 bg-white/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-slate-600 sm:flex-row sm:px-6">
          <span className="font-medium text-brand-accent">{subjectConfig.title}</span>
          <span>{subjectConfig.footerNote}</span>
        </div>
      </footer>
    </div>
  );
}
