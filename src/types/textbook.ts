import type { ComponentType, ReactNode } from "react";

export type SubjectIconName =
  | "book-open"
  | "landmark"
  | "crown"
  | "castle"
  | "compass"
  | "cog"
  | "library"
  | "globe"
  | "newspaper"
  | "scroll"
  | "atom"
  | "dna"
  | "code"
  | "calculator"
  | "palette"
  | "music"
  | "flask";

export interface SubjectTheme {
  /** Hlavní barva tlačítek, aktivních stavů a odkazů */
  primary: string;
  /** Tmavší varianta hlavní barvy pro hover */
  primaryHover: string;
  /** Jemné pozadí pro štítky, pilulky a zvýraznění */
  primarySoft: string;
  /** Kontrastní text na světlém pozadí primarySoft */
  primarySoftText: string;
  /** Rámeček pro zvýrazněné karty a aktivní prvky */
  primaryBorder: string;
  /** Doplňková akcentní barva (např. hlavička nebo kontrastní prvky) */
  accent: string;
  /** Barva pozadí celé aplikace */
  surface: string;
}

export interface SubjectConfig {
  /** Klíč v localStorage pro ukládání pokroku */
  storageKey: string;
  /** Název předmětu (např. „Dějepis“) */
  subjectName: string;
  /** Hlavní název učebnice */
  title: string;
  /** Krátký popis učebnice zobrazený v hlavičce rozcestníku */
  subtitle: string;
  /** Štítek nad názvem (např. předmět a cílová skupina) */
  badge: string;
  /** Cílová skupina žáků */
  targetAudience: string;
  /** Ikona učebnice v hlavičce */
  icon: SubjectIconName;
  /** Barevná paleta předmětu */
  theme: SubjectTheme;
  /** Krátká poznámka v patičce */
  footerNote: string;
}

export interface TopicDefinition {
  /** Jedinečný identifikátor tématu (používá se v ChapterMeta.topicId) */
  id: string;
  /** Zobrazovaný název tématu ve filtru a na kartě kapitoly */
  label: string;
  /** Časové vymezení historického období */
  period?: string;
  /** Volitelný stručný popis zaměření bloku */
  description?: string;
  /** Ikona tématu z lucide-react */
  icon?: SubjectIconName;
}

export interface ChapterMeta {
  /** URL identifikátor pro hash routování (#/kapitola/<slug>) */
  slug: string;
  /** Pořadové číslo kapitoly pro řazení v rozcestníku */
  order: number;
  /** Název kapitoly */
  title: string;
  /** Stručná anotace zobrazená na kartě kapitoly */
  summary: string;
  /** ID tématu ze seznamu subjectTopics */
  topicId: string;
  /** Odhadovaný čas studia v minutách */
  estimatedMinutes?: number;
  /** Další klíčová slova pro vyhledávání v rozcestníku */
  keywords?: string[];
}

export interface QuizOption {
  id: string;
  label: string;
}

export interface QuizQuestion {
  id: string;
  /** Znění otázky */
  prompt: string;
  /** Nabízené odpovědi */
  options: QuizOption[];
  /** ID správné odpovědi */
  correctOptionId: string;
  /** Okamžité vysvětlení správné odpovědi zobrazené hned po výběru */
  explanation: string;
  /** Volitelná nápověda před odpovědí */
  hint?: string;
}

export interface QuizAttemptSummary {
  correctCount: number;
  totalCount: number;
  percentage: number;
  completedAt: string;
}

export interface ChapterComponentProps {
  chapter: ChapterMeta;
  topicLabel?: string;
  isCompleted: boolean;
  onToggleCompleted: () => void;
  onMarkCompleted: () => void;
  quizResult?: QuizAttemptSummary;
  onQuizComplete: (summary: QuizAttemptSummary) => void;
  previousChapter?: ChapterMeta;
  nextChapter?: ChapterMeta;
}

export interface ChapterEntry extends ChapterMeta {
  /** Dynamický import komponenty kapitoly pro rychlé načítání rozcestníku */
  loadComponent: () => Promise<{ default: ComponentType<ChapterComponentProps> }>;
}

export interface ChapterTab {
  id: string;
  label: string;
  badge?: string;
  content: ReactNode;
}

export interface ProgressState {
  completedSlugs: string[];
  quizResults: Record<string, QuizAttemptSummary>;
}

export type CompletionFilter = "all" | "incomplete" | "completed";
