import { ChapterLayout } from "../../components/layout/ChapterLayout";
import type { ChapterComponentProps, ChapterTab } from "../../types/textbook";
import { InteractiveTab } from "./InteractiveTab";
import { PracticeTab } from "./PracticeTab";
import { TheoryTab } from "./TheoryTab";
import { chapter01Quiz } from "./quiz";

export default function Chapter01KarelIV({
  chapter,
  topicLabel,
  isCompleted,
  onToggleCompleted,
  onMarkCompleted,
  quizResult,
  onQuizComplete,
  previousChapter,
  nextChapter,
}: ChapterComponentProps) {
  const tabs: ChapterTab[] = [
    {
      id: "teorie",
      label: "Teorie",
      content: <TheoryTab />,
    },
    {
      id: "interaktivni",
      label: "Interaktivní ukázka",
      content: <InteractiveTab />,
    },
    {
      id: "procvicovani",
      label: "Procvičování",
      badge: `${chapter01Quiz.length} otázek`,
      content: (
        <PracticeTab
          isCompleted={isCompleted}
          onMarkCompleted={onMarkCompleted}
          quizResult={quizResult}
          onQuizComplete={onQuizComplete}
        />
      ),
    },
  ];

  return (
    <ChapterLayout
      title={chapter.title}
      subtitle={chapter.summary}
      order={chapter.order}
      topicLabel={topicLabel}
      estimatedMinutes={chapter.estimatedMinutes}
      isCompleted={isCompleted}
      onToggleCompleted={onToggleCompleted}
      tabs={tabs}
      defaultTabId="teorie"
      previousChapter={previousChapter}
      nextChapter={nextChapter}
    />
  );
}
