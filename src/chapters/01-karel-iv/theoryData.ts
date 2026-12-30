import type { Chapter01PhotoKey } from "./photos";

export interface TheoryCardItem {
  id: string;
  tag: string;
  title: string;
  lead: string;
  points: string[];
  takeaway: string;
  photoKey: Chapter01PhotoKey;
}

export interface TimelineItem {
  year: string;
  title: string;
  detail: string;
  highlight?: boolean;
}

export interface GlossaryItem {
  term: string;
  definition: string;
}

export interface CauseEffectItem {
  cause: string;
  effect: string;
}

export const theoryCards: TheoryCardItem[] = [
  {
    id: "cesta-na-trun",
    tag: "1. Dynastie a výchova",
    title: "Cesta na trůn: z Václava evropským státníkem",
    lead:
      "Narodil se roku 1316 jako prvorozený syn Jana Lucemburského a Elišky Přemyslovny. Spojil tak domácí přemyslovskou tradici s prestižní západoevropskou dynastií.",
    points: [
      "Od sedmi let vyrůstal na francouzském královském dvoře v Paříži. Při biřmování přijal po svém strýci jméno Karel (původně byl pokřtěn Václav).",
      "Získal výjimečné vzdělání — plynně mluvil a psal pěti jazyky (česky, francouzsky, latinsky, německy a italsky) a osobně poznal fungování silné královské správy i pařížské univerzity.",
      "Po návratu do zpustošených Čech (1333) začal jako moravský markrabě vykupovat zastavené královské hrady a vracet zemi řád.",
      "Roku 1346 padl jeho otec Jan v bitvě u Kresčaku. Karel se stal českým králem a téhož roku byl zvolen i římskoněmeckým králem.",
    ],
    takeaway:
      "Příčina úspěchu: Karel nastoupil na trůn už jako zkušený diplomat a správce s jasnou představou, jak vybudovat moderní stát.",
    photoKey: "katedralaSvVita",
  },
  {
    id: "zeme-koruny-ceske",
    tag: "2. Státoprávní reforma",
    title: "Země Koruny české: trvalé a nedělitelné soustátí",
    lead:
      "Středověká království se často rozpadala při sporech o dědictví. Karel IV. tomu zabránil tím, že roku 1348 právně ukotvil pojem Země Koruny české.",
    points: [
      "Jádrem soustátí byly Čechy, Morava, Slezsko a Horní Lužice; postupně Karel diplomacií a sňatky připojil také Dolní Lužici, Horní Falc a na čas i Braniborsko.",
      "Nová myšlenka: jednotlivé země už nepatřily jen konkrétní osobě panovníka, ale nehmotnému státu symbolizovanému Svatováclavskou korunou.",
      "Korunu nechal Karel zhotovit pro svou korunovaci (1347) a svěřil ji do symbolického vlastnictví svatého Václava — král si ji směl jen „vypůjčit“ ke slavnostním příležitostem.",
    ],
    takeaway:
      "Důsledek: České země získaly pevný právní rámec, který přetrval staletí i po vymření Lucemburků.",
    photoKey: "svatovaclavskaKoruna",
  },
  {
    id: "zakladatelske-ciny",
    tag: "3. Proměna hlavního města",
    title: "Zakladatelské činy v Praze a jejím okolí",
    lead:
      "Karel IV. chtěl z Prahy vytvořit důstojné sídelní město císaře — srovnatelné s Paříží či Římem. Během několika desetiletí město změnilo tvář k nepoznání.",
    points: [
      "Církevní nezávislost (1344): pražské biskupství bylo povýšeno na arcibiskupství (prvním arcibiskupem se stal Arnošt z Pardubic) a začala gotická stavba katedrály sv. Víta.",
      "Vzdělanost a rozvoj (1348): vznikla Univerzita Karlova (první ve střední Evropě), velkoryse naplánované Nové Město pražské a hrad Karlštejn jako bezpečný trezor pro korunovační klenoty.",
      "Infrastruktura a obrana: roku 1357 začal vznikat kamenný Karlův most (nahradil povodní stržený Juditin most) a roku 1360 Hladová zeď na Petříně.",
      "Díky stavitelům Matyáši z Arrasu a Petru Parléřovi se v Praze zrodil osobitý styl české vrcholné gotiky.",
    ],
    takeaway:
      "Důsledek: Praha se stala jedním z největších měst Evropy (okolo 40 tisíc obyvatel) a architektonické památky z té doby dodnes tvoří její jádro.",
    photoKey: "karolinum",
  },
  {
    id: "zlata-bula",
    tag: "4. Říšský ústavní zákon",
    title: "Zlatá bula Karla IV. (1356)",
    lead:
      "Po římské císařské korunovaci (1355) vydal Karel IV. základní zákon Svaté říše římské, nazvaný podle zlaté pečeti Zlatá bula. Měl ukončit ničivé boje o říšský trůn.",
    points: [
      "Přesně určila sedm kurfiřtů (volitelů římského krále): tři duchovní arcibiskupy (Mohuč, Kolín nad Rýnem, Trevír) a čtyři světské vládce — přičemž český král stál na prvním místě mezi světskými kurfiřty.",
      "Zavedla princip většinové volby a vyloučila papeže z přímého schvalování zvoleného římského krále.",
      "Zakázala dělení kurfiřtských zemí a potvrdila mimořádné výsady Českého království (vlastní zákony, ražba mincí, právo zvolit nového krále při vymření dynastie).",
    ],
    takeaway:
      "Důsledek: Zlatá bula platila jako ústava říše celých 450 let (až do roku 1806) a dlouhodobě posílila suverenitu Českého království.",
    photoKey: "zlataBula",
  },
  {
    id: "vyznam-pro-evropu",
    tag: "5. Diplomacie a dědictví",
    title: "Význam pro Evropu a dvě strany „Zlatého věku“",
    lead:
      "Karel IV. si vysloužil čestný titul „Otec vlasti“ (Pater patriae). Do dějin se zapsal především tím, že moci dosahoval vyjednáváním namísto zbytečných válek.",
    points: [
      "Mírová a sňatková diplomacie: čtyřikrát se oženil vždy s jasným politickým cílem (rozšíření území, spojenci v říši i Polsku). České země zažily za jeho vlády výjimečně dlouhé období míru.",
      "Evropská křižovatka kultury: v Praze působili učenci, stavitelé i malíři z celé Evropy (např. Mistr Theodorik). Sám Karel napsal vlastní životopis Vita Caroli.",
      "Kritický pohled: velkolepé stavby, nákupy území i císařský dvůr znamenaly obrovské náklady a daně. Po Karlově smrti (1378) navíc udeřil mor a církevní rozkol, což otevřelo cestu k napětí za vlády jeho syna Václava IV.",
    ],
    takeaway:
      "Souvislost do dalších kapitol: Z rozkvětu vzdělanosti a kritických debat na pražské univerzitě později vyrostlo i reformní hnutí Jana Husa.",
    photoKey: "karluvMost",
  },
];

export const timelineItems: TimelineItem[] = [
  {
    year: "1316",
    title: "Narození v Praze",
    detail: "Syn Jana Lucemburského a Elišky Přemyslovny pokřtěn jako Václav.",
  },
  {
    year: "1344",
    title: "Arcibiskupství a katedrála sv. Víta",
    detail: "Osamostatnění české církve od Mohuče a položení základního kamene katedrály.",
    highlight: true,
  },
  {
    year: "1346",
    title: "Bitva u Kresčaku a nástup na trůn",
    detail: "Po smrti otce se Karel stává českým i římskoněmeckým králem.",
  },
  {
    year: "1348",
    title: "Velký zakladatelský rok",
    detail: "Univerzita Karlova, Nové Město pražské, hrad Karlštejn a právní zakotvení Zemí Koruny české.",
    highlight: true,
  },
  {
    year: "1355",
    title: "Císařská korunovace v Římě",
    detail: "Karel IV. získává nejvyšší světský titul v Evropě — císař Svaté říše římské.",
  },
  {
    year: "1356",
    title: "Zlatá bula Karla IV.",
    detail: "Říšský ústavní zákon upevňující volbu sedmi kurfiřty a výsadní postavení českého krále.",
    highlight: true,
  },
  {
    year: "1357",
    title: "Založení Karlova mostu",
    detail: "Stavba nového kamenného spojení obou břehů Vltavy pod vedením Petra Parléře.",
  },
  {
    year: "1360",
    title: "Stavba Hladové zdi",
    detail: "Zesílení opevnění Malé Strany a Hradčan na Petříně v době neúrody.",
  },
  {
    year: "1378",
    title: "Úmrtí Karla IV.",
    detail: "Zemřel v Praze; na pohřbu jej Vojtěch Raňkův z Ježova nazval „Otcem vlasti“.",
  },
];

export const causeEffectItems: CauseEffectItem[] = [
  {
    cause: "Výchova v Paříži a zkušenost se správou na Moravě",
    effect: "Schopnost řídit stát právem, rozpočtem a diplomacií bez ničivých válek.",
  },
  {
    cause: "Povýšení pražského biskupství na arcibiskupství (1344)",
    effect: "Nezávislost na cizích arcibiskupech a právo korunovat české krále v Praze.",
  },
  {
    cause: "Založení Univerzity Karlovy a Nového Města (1348)",
    effect: "Příliv vzdělanců, obchodníků i řemeslníků — Praha se stala metropolí střední Evropy.",
  },
  {
    cause: "Vydání Zlaté buly (1356)",
    effect: "Konec chaosu při volbě římského krále a silná pozice českého krále mezi kurfiřty.",
  },
];

export const glossaryItems: GlossaryItem[] = [
  {
    term: "Země Koruny české",
    definition:
      "Nedělitelný svazek zemí ovládaných českým králem (Čechy, Morava, Slezsko, Lužice). Stát patří „Koruně“, nikoli soukromě jednomu panovníkovi.",
  },
  {
    term: "Kurfiřt",
    definition:
      "Říšský kníže s právem volit římského krále. Zlatá bula pevně stanovila 7 kurfiřtů (3 duchovní a 4 světské v čele s českým králem).",
  },
  {
    term: "Zlatá bula",
    definition:
      "Mimořádně důležitá panovnická listina zpečetěná zlatou pečetí (bulou). V kontextu Karla IV. jde o říšský zákon z roku 1356.",
  },
  {
    term: "Arcibiskupství",
    definition:
      "Nadřazená církevní provincie sdružující více biskupství. Od roku 1344 ji tvořily Praha, Olomouc a Litomyšl.",
  },
  {
    term: "Říšské korunovační klenoty",
    definition:
      "Symboly moci římského císaře (koruna, žezlo, jablko, meč a ostatky), pro jejichž bezpečné uložení Karel IV. postavil hrad Karlštejn.",
  },
  {
    term: "Sňatková diplomacie",
    definition:
      "Získávání spojenců a nových území pomocí dynastických sňatků namísto drahých a ničivých válek.",
  },
  {
    term: "Parléřovská gotika",
    definition:
      "Vrcholný stavební styl rozvinutý v Praze stavitelem Petrem Parléřem (síťové klenby, realistické portréty v triforiu sv. Víta, Karlův most).",
  },
  {
    term: "Otec vlasti (Pater patriae)",
    definition:
      "Čestné přízvisko Karla IV., které zaznělo v pohřební řeči roku 1378 jako ocenění míru, zákonnosti a rozkvětu země.",
  },
];
