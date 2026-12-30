# DějepisLab — Identita učebnice a přehled vývoje

## 1. Identita portálu a didaktické pojetí
- **Název portálu:** DějepisLab — Interaktivní učebnice dějepisu
- **Předmět:** Dějepis
- **Cílová skupina:** 2. stupeň ZŠ a střední školy (SŠ)
- **Didaktický tón:**
  - důraz na **souvislosti, příčiny a důsledky** dějinných proměn místo mechanického biflování letopočtů,
  - srozumitelný, věcný a čtivý jazyk přiměřený žákům 2. stupně ZŠ i středoškolákům,
  - procvičování přes sdílený kvízový modul s okamžitým vysvětlením, proč je daná odpověď správná,
  - provoz čistě v prohlížeči zdarma (0 Kč) s lokálním ukládáním pokroku (`localStorage`, klíč `dejepislab-progress-v1`).

## 2. Vizuální identita (teplá historická paleta)
Barevné schéma kombinuje teplou zlatohnědou/jantarovou s hlubokou břidlicovou a světlým pergamenovým pozadím:

| Token / CSS proměnná | Hodnota | Použití |
|----------------------|---------|---------|
| `--textbook-primary` (`brand`) | `#b45309` | Hlavní akcentní tlačítka, aktivní filtry, pokrok, ikonový odznak |
| `--textbook-primary-hover` (`brand-hover`) | `#92400e` | Hover stavy hlavních akcentních prvků |
| `--textbook-primary-soft` (`brand-soft`) | `#fef3c7` | Jemné teplé štítky, podklady ikon a aktivní zvýraznění |
| `--textbook-primary-soft-text` (`brand-soft-text`) | `#78350f` | Kontrastní text na světlém jantarovém podkladu |
| `--textbook-primary-border` (`brand-border`) | `#d97706` | Zvýrazněné rámečky karet, filtrů a vstupních polí |
| `--textbook-accent` (`brand-accent`) | `#1e293b` | Tmavě břidlicová hlavička rozcestníku a doplňkové štítky |
| `--textbook-surface` (`surface`) | `#faf8f5` | Teplé světlé pozadí celé aplikace |

- **Ikona portálu:** `landmark` (`lucide-react`) + vlastní inline SVG favicon v `index.html` v barvách `#b45309` a `#1e293b`.

## 3. Tematické bloky (`src/config/subject.ts`)
Učebnice člení dějiny do čtyř navazujících tematických bloků:

| Pořadí | `topicId` | Název bloku | Období | Ikona | Zaměření bloku |
|--------|-----------|-------------|--------|-------|----------------|
| 1 | `stredovek` | **Středověk** | 5.–15. století | `crown` (koruna) | Vznik evropských států, proměna moci panovníků a církve, středověká města i kořeny českého státu. |
| 2 | `novovek` | **Novověk** | 16.–18. století | `compass` (kompas) | Zámořské objevy, renesance, reformace, vědecká revoluce a proměny mocenské mapy Evropy. |
| 3 | `19-stoleti` | **19. století** | 1789–1914 | `cog` (ozubené kolo) | Průmyslová revoluce, modernizace společnosti, národní obrození a cesta k moderním státům. |
| 4 | `20-stoleti` | **20. století** | 1914–2000 | `globe` (globus) | Světové války, střet demokracie s totalitami, studená válka a události formující dnešní svět. |

## 4. Přehled kapitol a probraných pojmů

### Kapitola 1 · Karel IV. a Zlatý věk Koruny české
- **Složka:** `src/chapters/01-karel-iv/` (`slug: "karel-iv-zlaty-vek-koruny-ceske"`, `topicId: "stredovek"`)
- **Záložky:** `Teorie` (`TheoryTab.tsx`) | `Interaktivní ukázka` (`InteractiveTab.tsx`) | `Procvičování` (`PracticeTab.tsx`, 8 otázek)
- **Interaktivní prvek:** čistě vektorová (inline SVG) *Mapa Prahy a říše Karla IV.* propojená s posuvníkem letopočtů `1344–1378` (Katedrála sv. Víta, Nové Město pražské, Univerzita Karlova, Hrad Karlštejn, Zlatá bula v říši, Karlův most, Hladová zeď), doplněná o reálné fotografie památek a dobových pramenů s možností zvětšení (`ImageLightbox`).
- **Fotografické podklady (`src/chapters/01-karel-iv/images/`):** 9 lokálně uložených ověřených fotografií z Wikimedia Commons (dobový portrét Karla IV. z Votivního obrazu Jana Očka z Vlašimi, Svatováclavská koruna, Katedrála sv. Víta, Karolinum, Novoměstská radnice, hrad Karlštejn, originál Zlaté buly 1356 se zlatou pečetí, Karlův most, Hladová zeď) s uvedením autorů a licencí.
- **Probrané pojmy a souvislosti:**
  - *Dynastie a osobnosti:* Lucemburkové, Jan Lucemburský, Eliška Přemyslovna, Karel IV. (Otec vlasti / Pater patriae), Arnošt z Pardubic, Matyáš z Arrasu, Petr Parléř, Mistr Theodorik.
  - *Stát a právo:* Země Koruny české (Čechy, Morava, Slezsko, Lužice), Svatováclavská koruna, Zlatá bula Karla IV. (1356), kurfiřt (7 kurfiřtů), Svatá říše římská, sňatková diplomacie.
  - *Církev, vzdělanost a architektura:* pražské arcibiskupství (1344), katedrála sv. Víta, Univerzita Karlova (1348, 4 fakulty a univerzitní národy), Nové Město pražské (1348), hrad Karlštejn a říšské korunovační klenoty (1348), Karlův most (1357), Hladová zeď (1360), parléřovská gotika, *Vita Caroli*.
  - *Návaznost pro další kapitoly:* finanční náročnost císařského dvora a staveb + rozvoj kritické vzdělanosti na pražské univerzitě jako předpolí krize za Václava IV. a husitství.

## 5. Přehled kroků projektu
1. **Krok 1 — Univerzální kostra učebnice:** inicializace Vite + React + TypeScript + Tailwind CSS v4 + `lucide-react` + `HashRouter` (`base: "./"`), oddělená konfigurace předmětu a kapitol, rozcestník, `ChapterLayout`, `QuizModule`, `useProgress` a `ConfirmDialog`.
2. **Krok 2 — Nastavení předmětu DějepisLab:** doplněna identita „DějepisLab — Interaktivní učebnice dějepisu“ pro 2. stupeň ZŠ a SŠ, teplá historická paleta (`#b45309` + `#1e293b` + `#faf8f5`), břidlicovo-jantarová hlavička rozcestníku, inline SVG favicon a `<title>` v `index.html`, 4 tematické bloky s ikonami v `src/config/subject.ts` a dokumentace (`AGENTS.md`, `doc/history.md`).
3. **Krok 3 — Kapitola 1 (Karel IV. a Zlatý věk Koruny české):** přidána první kapitola do bloku `stredovek` se 3 záložkami (`Teorie`, `Interaktivní ukázka` s inline SVG mapou a posuvníkem 1344–1378, `Procvičování` s 8 otázkami v `QuizModule`), registrací v `src/chapters/index.ts` a záznamem probraných pojmů v `doc/history.md`.
4. **Doplnění reálných fotografií do Kapitoly 1:** staženo a lokálně přibaleno 9 ověřených fotografií z Wikimedia Commons (s licenčními popisky) pro výkladové karty i všechny body interaktivní mapy, doplněna sdílená komponenta `src/components/ui/ImageLightbox.tsx` pro zvětšení fotek na celou obrazovku.
