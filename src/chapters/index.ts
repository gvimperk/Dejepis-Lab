import { subjectTopics } from "../config/subject";
import type { ChapterEntry, TopicDefinition } from "../types/textbook";
import { chapter01Meta } from "./01-karel-iv/meta";

/**
 * Tematické bloky definované v src/config/subject.ts.
 */
export const topics: TopicDefinition[] = subjectTopics;

/**
 * Centrální registr všech kapitol učebnice.
 * Každá kapitola patří do vlastní podsložky (např. src/chapters/01-karel-iv/)
 * a sem se registruje její metadata + lazy import hlavní komponenty.
 */
export const chapters: ChapterEntry[] = [
  {
    ...chapter01Meta,
    loadComponent: () => import("./01-karel-iv"),
  },
];

export function getSortedChapters(): ChapterEntry[] {
  return [...chapters].sort((a, b) => a.order - b.order);
}

export function getChapterBySlug(slug: string): ChapterEntry | undefined {
  return chapters.find((chapter) => chapter.slug === slug);
}

export function getTopicById(topicId: string): TopicDefinition | undefined {
  return topics.find((topic) => topic.id === topicId);
}

export function getAdjacentChapters(slug: string): {
  previous?: ChapterEntry;
  next?: ChapterEntry;
} {
  const sorted = getSortedChapters();
  const index = sorted.findIndex((chapter) => chapter.slug === slug);
  if (index === -1) {
    return {};
  }

  return {
    previous: index > 0 ? sorted[index - 1] : undefined,
    next: index < sorted.length - 1 ? sorted[index + 1] : undefined,
  };
}
