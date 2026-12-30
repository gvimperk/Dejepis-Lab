import type { Chapter01PhotoKey } from "./photos";

export type MapMarkerCategory = "prague" | "empire";

export interface MapMilestone {
  id: string;
  order: number;
  name: string;
  shortLabel: string;
  year: number;
  exactDate: string;
  category: MapMarkerCategory;
  locationLabel: string;
  photoKey: Chapter01PhotoKey;
  /** Souřadnice ve viewBox 0 0 840 480 */
  x: number;
  y: number;
  /** Pozice textového štítku vůči bodu */
  labelDx: number;
  labelDy: number;
  labelAnchor: "start" | "middle" | "end";
  purpose: string;
  curiosity: string;
  today: string;
  connection: string;
}

export const MAP_MIN_YEAR = 1344;
export const MAP_MAX_YEAR = 1378;

export const mapMilestones: MapMilestone[] = [
  {
    id: "katedrala-sv-vita",
    order: 1,
    name: "Katedrála sv. Víta",
    shortLabel: "Sv. Vít",
    year: 1344,
    exactDate: "21. listopadu 1344",
    category: "prague",
    locationLabel: "Pražský hrad (Hradčany)",
    photoKey: "katedralaSvVita",
    x: 185,
    y: 138,
    labelDx: 0,
    labelDy: -24,
    labelAnchor: "middle",
    purpose:
      "Důstojný metropolitní chrám nově povýšeného pražského arcibiskupství, místo korunovací a pohřebiště českých králů.",
    curiosity:
      "Stavbu začal Francouz Matyáš z Arrasu a po jeho smrti ji převzal teprve 23letý Petr Parléř. V horní galerii (triforiu) nechal vytesat realistické kamenné busty Karla IV., jeho manželek i samotných stavitelů.",
    today:
      "Dominanta Pražského hradu a duchovní symbol českého státu. Dostavěna byla až v roce 1929 — tedy téměř 600 let po položení základního kamene.",
    connection:
      "Bez povýšení na arcibiskupství by Praha nemohla mít metropolitní katedrálu ani samostatně korunovat české krále.",
  },
  {
    id: "nove-mesto-prazske",
    order: 2,
    name: "Nové Město pražské",
    shortLabel: "Nové Město",
    year: 1348,
    exactDate: "8. března 1348",
    category: "prague",
    locationLabel: "Východní a jižní oblouk kolem Starého Města",
    photoKey: "noveMesto",
    x: 408,
    y: 288,
    labelDx: 0,
    labelDy: 28,
    labelAnchor: "middle",
    purpose:
      "Velkorysé rozšíření Prahy pro budoucí císařské sídlo — nové obytné čtvrti, široké obchodní třídy a tři obrovská tržiště (dnešní Václavské, Karlovo a Senovážné náměstí).",
    curiosity:
      "V době vzniku šlo o největší plánovitě založené město ve středověké Evropě. Karel IV. lákal osadníky dvanáctiletým osvobozením od daní, ale museli začít stavět kamenný dům do měsíce a dokončit jej do roku a půl.",
    today:
      "Dnešní centrum Prahy (Praha 1 a Praha 2) stále kopíruje středověkou uliční síť a rozlehlá náměstí naplánovaná Karlovými zeměměřiči.",
    connection:
      "Urbanistický rozmach ukázal, že Karel počítal s dlouhodobým hospodářským a populačním růstem metropole.",
  },
  {
    id: "univerzita-karlova",
    order: 3,
    name: "Univerzita Karlova",
    shortLabel: "Univerzita",
    year: 1348,
    exactDate: "7. dubna 1348",
    category: "prague",
    locationLabel: "Staré Město pražské (Karolinum)",
    photoKey: "karolinum",
    x: 342,
    y: 178,
    labelDx: 16,
    labelDy: -10,
    labelAnchor: "start",
    purpose:
      "První vysoké učení ve střední Evropě, aby „věrní obyvatelé království nemuseli žebrat o vědění v cizině“. Měla 4 fakulty: artistickou, právnickou, lékařskou a teologickou.",
    curiosity:
      "Výuka probíhala latinsky, což umožňovalo studentům a profesorům volně přicházet z celé Evropy. Akademická obec se dělila do čtyř „univerzitních národů“ (český, bavorský, saský a polský).",
    today:
      "Největší a nejstarší česká univerzita s více než 50 tisíci studenty. V historickém Karolinu na Starém Městě se dodnes konají slavnostní promoce.",
    connection:
      "Přivedla do Prahy evropskou vzdělanou elitu a vytvořila prostředí pro svobodné diskuse o společnosti a církvi.",
  },
  {
    id: "karlstejn",
    order: 4,
    name: "Hrad Karlštejn",
    shortLabel: "Karlštejn",
    year: 1348,
    exactDate: "10. června 1348",
    category: "prague",
    locationLabel: "Berounsko (~30 km JZ od Prahy)",
    photoKey: "karlstejn",
    x: 112,
    y: 396,
    labelDx: 20,
    labelDy: 5,
    labelAnchor: "start",
    purpose:
      "Vysoce střežená královská pevnost a duchovní svatyně určená k uložení říšských korunovačních klenotů, zemského archivu a svatých ostatků.",
    curiosity:
      "Stavba stoupá stupňovitě od nejnižšího purkrabství přes císařský palác až po nejposvátnější Velkou věž s kaplí sv. Kříže, kterou vyzdobil Mistr Theodorik 129 deskovými obrazy a polodrahokamy.",
    today:
      "Jeden z nejnavštěvovanějších hradů v Česku; v 19. století prošel puristickou přestavbou podle návrhu Josefa Mockera a uchovává repliku Svatováclavské koruny.",
    connection:
      "Karlštejn nebyl běžným správním hradem — byl symbolem Bohem posvěcené císařské moci Karla IV.",
  },
  {
    id: "zlata-bula-rise",
    order: 5,
    name: "Zlatá bula (Norimberk a Mety)",
    shortLabel: "Zlatá bula",
    year: 1356,
    exactDate: "10. ledna a 25. prosince 1356",
    category: "empire",
    locationLabel: "Říšské sněmy v Norimberku a Metách",
    photoKey: "zlataBula",
    x: 632,
    y: 252,
    labelDx: 0,
    labelDy: 26,
    labelAnchor: "middle",
    purpose:
      "Základní ústavní zákon Svaté říše římské, který pevně stanovil pravidla volby římského krále sedmi kurfiřty a potvrdil výjimečné postavení Českého království.",
    curiosity:
      "Název vznikl podle duté zlaté pečeti (buly), která byla k pergamenové listině přivěšena na hedvábných šňůrách. Zakotvila také povinnost synů kurfiřtů učit se cizím jazykům včetně češtiny.",
    today:
      "Originály Zlaté buly jsou zapsány v registru UNESCO Paměť světa. Zákon upravoval říšské právo celých 450 let až do zániku říše roku 1806.",
    connection:
      "Ukazuje, jak Karel IV. propojil domácí sílu Koruny české s nejvyšší politikou celé střední Evropy.",
  },
  {
    id: "karluv-most",
    order: 6,
    name: "Karlův most",
    shortLabel: "Karlův most",
    year: 1357,
    exactDate: "9. července 1357",
    category: "prague",
    locationLabel: "Spojení Starého Města a Malé Strany",
    photoKey: "karluvMost",
    x: 245,
    y: 196,
    labelDx: -18,
    labelDy: 4,
    labelAnchor: "end",
    purpose:
      "Odolné kamenné spojení levého a pravého břehu Vltavy na důležité evropské obchodní stezce a královské korunovační cestě, náhrada za povodní zničený Juditin most.",
    curiosity:
      "Podle tradice vybrali hvězdopravci pro položení základního kamene magickou palindromickou řadu lichých čísel: 1-3-5-7-9-7-5-3-1 (rok 1357, 9. 7., v 5 hodin 31 minut). Stavbu vedl Petr Parléř.",
    today:
      "Pěší zóna a jedna z nejznámějších památek světa (516 m dlouhý, 16 pilířů). Barokní sochy, které ho dnes zdobí, přibyly až o tři století později.",
    connection:
      "Bez spolehlivého mostu by propojení Hradu, Malé Strany a rychle rostoucího pravobřežního města zůstalo omezené.",
  },
  {
    id: "hladova-zed",
    order: 7,
    name: "Hladová zeď",
    shortLabel: "Hladová zeď",
    year: 1360,
    exactDate: "1360–1362",
    category: "prague",
    locationLabel: "Svahy Petřína (Malá Strana a Hradčany)",
    photoKey: "hladovaZed",
    x: 146,
    y: 268,
    labelDx: 0,
    labelDy: 28,
    labelAnchor: "middle",
    purpose:
      "Strategické rozšíření hradeb chránících Pražský hrad a Malou Stranu ze západní a jižní strany, které zároveň posloužilo jako „veřejné práce“ v letech neúrody.",
    curiosity:
      "Původně se jí říkalo Zubatá (podle cimbuří) nebo Chlebová. Kronikáři zaznamenali, že Karel IV. dal stavbou práci chudině, aby lidé během hladomoru dostali mzdu a chléb místo ponižující almužny.",
    today:
      "Dochoval se úsek dlouhý přes 1,1 km a místy vysoký téměř 8 metrů v parku na Petříně nedaleko rozhledny a Štefánikovy hvězdárny.",
    connection:
      "Spojuje praktické zajištění bezpečnosti metropole se sociálním cítěním středověkého vládce.",
  },
];

export interface ReignPhase {
  minYear: number;
  maxYear: number;
  label: string;
  summary: string;
}

export const reignPhases: ReignPhase[] = [
  {
    minYear: 1344,
    maxYear: 1347,
    label: "Příprava církevní samostatnosti a nástup na trůn",
    summary:
      "Praha se stává arcibiskupstvím, začíná stavba katedrály sv. Víta a roku 1346 se Karel IV. ujímá vlády jako český i římskoněmecký král.",
  },
  {
    minYear: 1348,
    maxYear: 1354,
    label: "Velký zakladatelský rozmach Prahy",
    summary:
      "Během jediného roku 1348 vznikají Země Koruny české, Univerzita Karlova, Nové Město pražské i hrad Karlštejn.",
  },
  {
    minYear: 1355,
    maxYear: 1359,
    label: "Císařský titul, Zlatá bula a kamenný most",
    summary:
      "Po římské korunovaci (1355) vydává Karel IV. říšskou ústavu Zlatou bulu (1356) a zahajuje stavbu Karlova mostu (1357).",
  },
  {
    minYear: 1360,
    maxYear: 1378,
    label: "Opevnění metropole a vrchol říše Karla IV.",
    summary:
      "Hladová zeď uzavírá obranu levého břehu Vltavy; Praha funguje jako hlavní rezidence Svaté říše římské až do císařovy smrti roku 1378.",
  },
];

export function getReignPhase(year: number): ReignPhase {
  return (
    reignPhases.find((phase) => year >= phase.minYear && year <= phase.maxYear) ??
    reignPhases[reignPhases.length - 1]
  );
}
