import type { QuizQuestion } from "../../types/textbook";

export const chapter01Quiz: QuizQuestion[] = [
  {
    id: "q1-vychova-francie",
    prompt:
      "Jaký hlavní přínos mělo pro budoucí vládu Karla IV. to, že strávil dětství a dospívání na francouzském královském dvoře?",
    options: [
      {
        id: "a",
        label:
          "Naučil se tam výhradně vojenské taktice rytířských turnajů a odmítal pak diplomatická jednání.",
      },
      {
        id: "b",
        label:
          "Získal evropský rozhled, znalost pěti jazyků a inspiraci silnou královskou správou i pařížskou univerzitou.",
      },
      {
        id: "c",
        label:
          "Rozhodl se přenést hlavní město Českého království z Prahy natrvalo do Paříže.",
      },
      {
        id: "d",
        label:
          "Přerušil všechny vazby na české země a přestal používat český jazyk.",
      },
    ],
    correctOptionId: "b",
    hint: "Zamysli se, co si z Paříže přenesl do způsobu, jakým později řídil Čechy a budoval Prahu.",
    explanation:
      "Pobyt ve Francii dal Karlovi široké vzdělání, jazykovou výbavu, diplomatické kontakty i přímou zkušenost s moderní správou a pařížskou Sorbonnou, která se stala vzorem pro pražskou univerzitu.",
  },
  {
    id: "q2-arcibiskupstvi",
    prompt:
      "Jaký důležitý politický a církevní důsledek mělo povýšení pražského biskupství na arcibiskupství v roce 1344?",
    options: [
      {
        id: "a",
        label:
          "České země se církevně osamostatnily od mohučského arcibiskupa a české krále mohl korunovat pražský arcibiskup.",
      },
      {
        id: "b",
        label:
          "Český král se stal zároveň papežem a přestal podléhat římské církvi.",
      },
      {
        id: "c",
        label:
          "Všechny kláštery v Čechách byly zrušeny a jejich majetek připadl šlechtě.",
      },
      {
        id: "d",
        label:
          "Katedrála sv. Víta mohla být přenesena z Pražského hradu na Vyšehrad.",
      },
    ],
    correctOptionId: "a",
    hint: "Před rokem 1344 podléhala pražská diecéze cizímu arcibiskupovi v německé Mohuči.",
    explanation:
      "Do roku 1344 musel české krále korunovat arcibiskup z Mohuče. Povýšením Prahy na arcibiskupství (s Arnoštem z Pardubic v čele) získala česká církev samostatnost a posílila se suverenita českého státu.",
  },
  {
    id: "q3-koruna-ceska",
    prompt:
      "Co bylo hlavním smyslem toho, že Karel IV. právně zakotvil soustátí Země Koruny české?",
    options: [
      {
        id: "a",
        label:
          "Umožnit králi snadno rozdělit jednotlivé země mezi všechny své syny jako soukromé dědictví.",
      },
      {
        id: "b",
        label:
          "Vytvořit trvalý, nedělitelný státní celek svázaný se symbolem Koruny, nikoli jen s osobou momentálního vládce.",
      },
      {
        id: "c",
        label:
          "Zrušit zemské sněmy na Moravě a ve Slezsku a zakázat místní jazyky.",
      },
      {
        id: "d",
        label:
          "Vystoupit ze Svaté říše římské a přerušit obchodní styky se sousedními zeměmi.",
      },
    ],
    correctOptionId: "b",
    hint: "Vzpomeň si, proč středověké říše často slábly hned po smrti silného panovníka.",
    explanation:
      "Koncept Zemí Koruny české (Čechy, Morava, Slezsko, Lužice) oddělil stát od soukromého majetku panovníka. Koruna symbolizovala stálost a nedělitelnost státu bez ohledu na střídání králů či dynastií.",
  },
  {
    id: "q4-univerzita",
    prompt:
      "Proč mělo založení pražské univerzity v roce 1348 zásadní význam nejen pro Čechy, ale pro celou střední Evropu?",
    options: [
      {
        id: "a",
        label:
          "Byla to vůbec první univerzita založená na světě.",
      },
      {
        id: "b",
        label:
          "Sloužila výhradně k výcviku vojáků a stavitelů městských hradeb.",
      },
      {
        id: "c",
        label:
          "Šlo o první vysoké učení severně od Alp a východně od Rýna, takže studenti už nemuseli odcházet až do západní či jižní Evropy.",
      },
      {
        id: "d",
        label:
          "Vyučovalo se na ní od prvního dne výhradně v češtině bez použití latiny.",
      },
    ],
    correctOptionId: "c",
    hint: "Porovnej polohu Prahy se staršími univerzitami v Boloni, Paříži či Oxfordu.",
    explanation:
      "Univerzita Karlova byla prvním vysokým učením ve střední Evropě. Díky latinské výuce přilákala učence a studenty ze širokého regionu, zvýšila prestiž Prahy a zajistila vzdělané právníky, lékaře i úředníky.",
  },
  {
    id: "q5-nove-mesto",
    prompt:
      "Co nejvíce vypovídá o tom, že Karel IV. plánoval Nové Město pražské jako budoucí metropoli evropského významu?",
    options: [
      {
        id: "a",
        label:
          "Založil je s velkorysou uliční sítí, třemi rozlehlými tržišti a daňovými úlevami pro rychlé osídlení řemeslníky i obchodníky.",
      },
      {
        id: "b",
        label:
          "Zakázal v něm stavbu jakýchkoliv kostelů, klášterů a tržišť.",
      },
      {
        id: "c",
        label:
          "Vyhradil je pouze pro malou skupinu šlechticů a obyčejným měšťanům tam vstup zapověděl.",
      },
      {
        id: "d",
        label:
          "Nechal je postavit až za Vltavou na západě kolem hradu Karlštejn.",
      },
    ],
    correctOptionId: "a",
    hint: "Podívej se na podobu dnešního Václavského a Karlova náměstí — proč jsou tak obrovská?",
    explanation:
      "Karel IV. nechal Nové Město vyměřit s mimořádným předstihem a prostorem pro obchod, trhy (Koňský a Dobytčí trh) i rostoucí počet obyvatel. Daňové prázdniny pak zajistily rychlou kamennou zástavbu.",
  },
  {
    id: "q6-karlstejn",
    prompt:
      "Čím se hrad Karlštejn zásadně lišil od většiny běžných středověkých hradů?",
    options: [
      {
        id: "a",
        label:
          "Byl postaven přímo na dně údolí bez jakýchkoliv obranných věží.",
      },
      {
        id: "b",
        label:
          "Sloužil především jako pečlivě střežená pokladnice a duchovní svatyně pro říšské korunovační klenoty a vzácné ostatky.",
      },
      {
        id: "c",
        label:
          "Představoval hlavní sídlo pražských kupců a celní stanici na Vltavě.",
      },
      {
        id: "d",
        label:
          "Byl vybudován až v 19. století jako romantická památka na Karla IV.",
      },
    ],
    correctOptionId: "b",
    hint: "Připomeň si výzdobu kaple sv. Kříže ve Velké věži a to, co se v ní uchovávalo.",
    explanation:
      "Karlštejn nebyl běžným správním ani rodovým hradem — Karel IV. jej navrhl jako bezpečný trezor a posvátné místo pro říšské (a později i české) korunovační klenoty, zemský archiv a relikvie.",
  },
  {
    id: "q7-zlata-bula",
    prompt:
      "Jaký dlouhodobý problém Svaté říše římské měla vyřešit Zlatá bula Karla IV. z roku 1356?",
    options: [
      {
        id: "a",
        label:
          "Zavedla dědičnost císařského titulu výhradně pro francouzské krále.",
      },
      {
        id: "b",
        label:
          "Nařídila zrušit všechna království v Evropě a sjednotit je pod jedinou jazykovou normou.",
      },
      {
        id: "c",
        label:
          "Stanovila jasná pravidla většinové volby římského krále sedmi kurfiřty bez zásahů papeže a potvrdila přední postavení českého krále.",
      },
      {
        id: "d",
        label:
          "Rozdělila České království na sedm samostatných knížectví.",
      },
    ],
    correctOptionId: "c",
    hint: "Časté dvojvládí a spory mezi císařem a papežem říši po staletí oslabovaly.",
    explanation:
      "Před Zlatou bulou docházelo k nejednoznačným volbám a sporům o to, kdo má právo zvolit či potvrdit římského krále. Zákon určil pevný sbor 7 kurfiřtů (v čele světských stál český král) a platil 450 let.",
  },
  {
    id: "q8-hladova-zed-diplomacie",
    prompt:
      "Jaký dvojí důsledek měla stavba Hladové zdi na Petříně v letech 1360–1362?",
    options: [
      {
        id: "a",
        label:
          "Zesílila obranu Malé Strany a Pražského hradu a zároveň v době neúrody poskytla práci a obživu pražské chudině.",
      },
      {
        id: "b",
        label:
          "Oddělila Staré Město od Nového Města, aby mezi nimi nemohli přecházet obchodníci.",
      },
      {
        id: "c",
        label:
          "Sloužila jako akvadukt přivádějící pitnou vodu z Berounky na Karlův most.",
      },
      {
        id: "d",
        label:
          "Nahradila zbořené hradby hradu Karlštejn po zemětřesení.",
      },
    ],
    correctOptionId: "a",
    hint: "Všimni si samotného lidového názvu stavby i její polohy na strategickém vrchu nad městem.",
    explanation:
      "Hladová zeď plnila strategický obranný úkol (chránila Hrad a Malou Stranu ze západního svahu Petřína) a podle kronik zároveň fungovala jako forma veřejných prací, díky nimž si chudí obyvatelé během hladomoru mohli vydělat na chléb.",
  },
];
