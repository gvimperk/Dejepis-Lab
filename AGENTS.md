# AGENTS.md — Paměť a pravidla projektu DějepisLab

Tento soubor slouží jako technická a obsahová paměť pro navazující prompty při postupném přidávání kapitol učebnice **DějepisLab**.

## 1. Identita předmětu a didaktický tón
- **Název portálu:** DějepisLab — Interaktivní učebnice dějepisu
- **Předmět:** Dějepis
- **Cílová skupina:** 2. stupeň ZŠ a SŠ
- **Tón výkladu:** srozumitelná čeština, přehledné historické souvislosti, **příčiny a důsledky bez zbytečného biflování letopočtů** (letopočty uváděj jen tam, kde pomáhají orientaci na časové ose).
- **Ukládání pokroku:** `localStorage` pod klíčem `"dejepislab-progress-v1"`.
- **Podrobná historie a didaktický popis:** viz `doc/history.md`.

## 2. Tematické bloky (`src/config/subject.ts`)
Čtyři hlavní bloky jsou definovány v `subjectTopics` (`src/config/subject.ts`) a re-exportovány jako `topics` v `src/chapters/index.ts`. Každá budoucí kapitola musí použít jedno z těchto přesných `topicId`:

| # | `topicId` | Název bloku | Období | Ikona (`SubjectIconName`) |
|---|-----------|-------------|--------|---------------------------|
| 1 | `stredovek` | Středověk | 5.–15. století | `crown` (dostupná i `castle`) |
| 2 | `novovek` | Novověk | 16.–18. století | `compass` |
| 3 | `19-stoleti` | 19. století | 1789–1914 | `cog` (dostupná i `library`) |
| 4 | `20-stoleti` | 20. století | 1914–2000 | `globe` (dostupná i `newspaper`) |

## 3. Technologie a provozní pravidla (0 Kč)
- **Stack:** Vite + React + TypeScript + Tailwind CSS v4 + `lucide-react` + `react-router-dom` (`HashRouter`).
- **Provoz čistě v prohlížeči:** nepoužívej placená API, externí backend ani serverové databáze. Pokrok žáka se ukládá výhradně lokálně v `localStorage` (`src/hooks/useProgress.ts`).
- **GitHub Pages:** v `vite.config.ts` vždy ponech `base: "./"` a veškeré routování řeš přes `HashRouter` (`#/`, `#/kapitola/<slug>`), aby fungovalo tlačítko Zpět i obnovení stránky (`F5`) bez chyby 404.
- **Jazyk a UX:** veškeré viditelné texty piš srozumitelnou češtinou. **Nikdy nepoužívej nativní `alert()` ani `confirm()`** — pro potvrzovací akce používej vlastní komponentu `src/components/ui/ConfirmDialog.tsx`.

## 4. Struktura složek
```text
doc/
└── history.md                  # Identita, vizuální paleta, bloky a log kroků DějepisLab
src/
├── config/
│   └── subject.ts              # Identita DějepisLab, teplá paleta a 4 bloky (subjectTopics)
├── chapters/
│   ├── index.ts                # Re-export témat (topics) a centrální registr kapitol (chapters)
│   └── <poradi-slug>/          # Každá kapitola má vlastní složku s krátkými, čitelnými soubory
│       ├── index.tsx           # Hlavní komponenta kapitoly obalená v <ChapterLayout>
│       ├── meta.ts             # Metadata kapitoly (ChapterMeta)
│       └── quiz.ts             # Otázky pro <QuizModule> (QuizQuestion[])
├── components/
│   ├── hub/                    # Rozcestník: ProgressSummary, FilterBar, ChapterCard, EmptyHubState
│   ├── layout/
│   │   └── ChapterLayout.tsx   # Jednotný obal každé kapitoly s tlačítkem „Zpět na rozcestník“
│   ├── quiz/
│   │   └── QuizModule.tsx      # Sdílený kvízový modul s okamžitým vysvětlením odpovědi
│   └── ui/
│       ├── ConfirmDialog.tsx   # Přístupný vlastní dialog místo confirm()/alert()
│       └── SubjectIcon.tsx     # Mapa ikon předmětu a bloků z lucide-react
├── hooks/
│   └── useProgress.ts          # Ukládání splněných kapitol a výsledků kvízů v localStorage
├── pages/
│   ├── HubPage.tsx             # Hlavní rozcestník s břidlicovo-jantarovou hlavičkou
│   ├── ChapterPage.tsx         # Načtení kapitoly podle :slug + Suspense + ErrorBoundary
│   └── NotFoundPage.tsx        # Stránka nenalezené adresy s návratem na rozcestník
├── types/
│   └── textbook.ts             # Sdílené TypeScript typy
├── App.tsx                     # Definice rout (#/, #/kapitola/:slug, *)
├── index.css                   # Tailwind CSS v4 + teplé historické CSS proměnné
└── main.tsx                    # Start aplikace, HashRouter a applySubjectTheme()
```

## 5. Pravidla jednotného vzhledu a teplé historické palety
- **Paleta DějepisLab** (definovaná v `src/config/subject.ts` a `src/index.css`):
  - hlavní akcent sytě jantarová/zlatohnědá `#b45309` (`bg-brand`, `text-brand`), hover `#92400e` (`hover:bg-brand-hover`),
  - jemný pergamenový odstín `#fef3c7` (`bg-brand-soft`) s kontrastním textem `#78350f` (`text-brand-soft-text`) a rámečkem `#d97706` (`border-brand-border`),
  - doplňková tmavě břidlicová `#1e293b` (`bg-brand-accent`, `text-brand-accent`) pro hlavičku rozcestníku a kontrastní akcenty,
  - teplý podklad stránky `#faf8f5` (`bg-surface`),
  - ikona portálu `landmark` a odpovídající inline SVG favicon v `index.html`.
- V kapitolách používej světlé čisté karty (`rounded-3xl border border-slate-200 bg-white p-6 shadow-xs`), čitelnou typografii (`text-slate-900` nadpisy, `text-slate-600`/`text-slate-700` text) a responzivní rozvržení (mobil i desktop).
- Pro stavy správně/špatně zachovej konzistentní barvy (`emerald` pro správně/splněno, `rose` pro chybu, `amber` pro upozornění a nápovědu).
- Udržuj soubory krátké a přehledné — delší texty nebo interaktivní prvky kapitoly děl do menších dílčích komponent uvnitř složky dané kapitoly.

## 6. Jednotná navigace zpět
- **Každá kapitola MUSÍ být obalena v `ChapterLayout`** (`src/components/layout/ChapterLayout.tsx`).
- `ChapterLayout` automaticky poskytuje:
  - trvale přichycenou horní lištu s tlačítkem **„Zpět na rozcestník“** (`to="/"`),
  - tlačítko pro označení kapitoly jako splněné,
  - hlavičku s číslem kapitoly, štítkem tématu, odhadovaným časem a nadpisem,
  - volitelné záložky (`tabs?: ChapterTab[]`),
  - spodní navigaci zpět na rozcestník a přechod na předchozí/další kapitolu.

## 7. Jak přidat novou kapitolu
1. Vytvoř složku `src/chapters/01-nazev-kapitoly/` (číslování udržuje pořadí).
2. Vytvoř uvnitř krátké, oddělené soubory:
   - `meta.ts` — exportuje objekt typu `ChapterMeta` (`slug`, `order`, `title`, `summary`, `topicId` z tabulky výše, `estimatedMinutes`, `keywords`).
   - `quiz.ts` — exportuje pole `QuizQuestion[]` (každá otázka musí obsahovat `explanation` zaměřené na pochopení souvislostí, příčin a důsledků).
   - `index.tsx` — default export komponenty přijímající `ChapterComponentProps`, která vykreslí `<ChapterLayout>` (s volitelnými `tabs`, např. *Výklad*, *Souvislosti / Časová osa* a *Procvičování* s `<QuizModule />`) a předá `previousChapter`, `nextChapter`, `isCompleted`, `onToggleCompleted` atd.
3. Zaregistruj kapitolu v `src/chapters/index.ts` do pole `chapters`:
   ```ts
   import { chapter01Meta } from "./01-nazev-kapitoly/meta";

   export const chapters: ChapterEntry[] = [
     {
       ...chapter01Meta,
       loadComponent: () => import("./01-nazev-kapitoly"),
     },
   ];
   ```
4. Zaznamenej novou kapitolu stručně do `doc/history.md`.
5. Ověř kontrolou typů a buildem:
   ```powershell
   npm run typecheck
   npm run build
   ```
   a následně vizuálně v prohlížeči, že rozcestník, kapitola, záložky, kvíz, tlačítko „Zpět na rozcestník“, tlačítko Zpět v prohlížeči i `F5` fungují bez chyb v konzoli.
