import type { SubjectConfig, SubjectTheme, TopicDefinition } from "../types/textbook";

/**
 * Centrální nastavení předmětu DějepisLab a teplé historické palety.
 */
export const subjectConfig: SubjectConfig = {
  storageKey: "dejepislab-progress-v1",
  subjectName: "Dějepis",
  title: "DějepisLab — Interaktivní učebnice dějepisu",
  subtitle:
    "Přehledné souvislosti, příčiny a důsledky dějinných událostí bez zbytečného biflování letopočtů.",
  badge: "Dějepis • 2. stupeň ZŠ a SŠ",
  targetAudience: "2. stupeň ZŠ a SŠ",
  icon: "landmark",
  theme: {
    primary: "#b45309",
    primaryHover: "#92400e",
    primarySoft: "#fef3c7",
    primarySoftText: "#78350f",
    primaryBorder: "#d97706",
    accent: "#1e293b",
    surface: "#faf8f5",
  },
  footerNote:
    "DějepisLab • Souvislosti, příčiny a důsledky bez biflování • Pokrok se ukládá lokálně v prohlížeči",
};

/**
 * Čtyři hlavní historické tematické bloky učebnice DějepisLab.
 * ID bloků slouží jako hodnota ChapterMeta.topicId v budoucích kapitolách.
 */
export const subjectTopics: TopicDefinition[] = [
  {
    id: "stredovek",
    label: "Středověk",
    period: "5.–15. století",
    icon: "crown",
    description:
      "Vznik evropských států, proměna moci panovníků a církve, středověká města i kořeny českého státu.",
  },
  {
    id: "novovek",
    label: "Novověk",
    period: "16.–18. století",
    icon: "compass",
    description:
      "Zámořské objevy, renesance, reformace, vědecká revoluce a proměny mocenské mapy Evropy.",
  },
  {
    id: "19-stoleti",
    label: "19. století",
    period: "1789–1914",
    icon: "cog",
    description:
      "Průmyslová revoluce, modernizace společnosti, národní obrození a cesta k moderním státům.",
  },
  {
    id: "20-stoleti",
    label: "20. století",
    period: "1914–2000",
    icon: "globe",
    description:
      "Světové války, střet demokracie s totalitami, studená válka a události formující dnešní svět.",
  },
];

/**
 * Aplikuje barevné proměnné ze subjectConfig na kořenový element stránky
 * a synchronizuje titulek dokumentu.
 */
export function applySubjectTheme(
  theme: SubjectTheme = subjectConfig.theme,
  pageTitle: string = subjectConfig.title,
): void {
  const root = document.documentElement;
  root.style.setProperty("--textbook-primary", theme.primary);
  root.style.setProperty("--textbook-primary-hover", theme.primaryHover);
  root.style.setProperty("--textbook-primary-soft", theme.primarySoft);
  root.style.setProperty("--textbook-primary-soft-text", theme.primarySoftText);
  root.style.setProperty("--textbook-primary-border", theme.primaryBorder);
  root.style.setProperty("--textbook-accent", theme.accent);
  root.style.setProperty("--textbook-surface", theme.surface);
  document.title = pageTitle;
}
