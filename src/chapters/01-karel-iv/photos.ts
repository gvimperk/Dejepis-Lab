import type { LightboxPhoto } from "../../components/ui/ImageLightbox";
import hladovaZedImg from "./images/hladova-zed.jpg";
import karelIvImg from "./images/karel-iv.jpg";
import karlstejnImg from "./images/karlstejn.jpg";
import karluvMostImg from "./images/karluv-most.jpg";
import karolinumImg from "./images/karolinum.jpg";
import katedralaSvVitaImg from "./images/katedrala-sv-vita.jpg";
import noveMestoImg from "./images/nove-mesto.jpg";
import svatovaclavskaKorunaImg from "./images/svatovaclavska-koruna.jpg";
import zlataBulaImg from "./images/zlata-bula.jpg";

export interface ChapterPhoto extends LightboxPhoto {
  /** Zarovnání výřezu v náhledovém rámečku (např. object-top u portrétu) */
  objectPosition?: string;
}

export const chapter01Photos = {
  karelIv: {
    src: karelIvImg,
    alt: "Dobové vyobrazení císaře Karla IV. na Votivním obraze Jana Očka z Vlašimi (kolem roku 1371)",
    title: "Karel IV. — dobový portrét (kolem r. 1371)",
    caption:
      "Detail z Votivního obrazu arcibiskupa Jana Očka z Vlašimi, jedno z nejvěrnějších středověkých vyobrazení císaře Karla IV. s říšskou korunou.",
    credit: "Okruh Mistra Theodorika • Wikimedia Commons (Volné dílo)",
    objectPosition: "object-top",
  },
  svatovaclavskaKoruna: {
    src: svatovaclavskaKorunaImg,
    alt: "Svatováclavská koruna českých králů z roku 1346 zdobená drahokamy a perlami",
    title: "Svatováclavská koruna (1346)",
    caption:
      "Korunu nechal zhotovit Karel IV. před svou korunovací. Stala se symbolem trvalé státnosti Zemí Koruny české, který nepatřil jednomu vládci, ale svatému Václavovi.",
    credit: "Foto: K. Pacovsky • Wikimedia Commons (CC BY-SA 4.0)",
    objectPosition: "object-center",
  },
  katedralaSvVita: {
    src: katedralaSvVitaImg,
    alt: "Katedrála svatého Víta, Václava a Vojtěcha na Pražském hradě se Zlatou bránou a hlavní věží",
    title: "Katedrála sv. Víta na Pražském hradě",
    caption:
      "Metropolitní chrám založený roku 1344 při povýšení Prahy na arcibiskupství. Jižní Zlatou bránu s mozaikou Posledního soudu vybudovala huť Petra Parléře.",
    credit: "Foto: o¬. • Wikimedia Commons (CC BY 2.0)",
    objectPosition: "object-center",
  },
  karolinum: {
    src: karolinumImg,
    alt: "Historická budova Karolina Univerzity Karlovy na Starém Městě v Praze s gotickým arkýřem",
    title: "Karolinum — sídlo Univerzity Karlovy",
    caption:
      "Historické jádro nejstarší univerzity ve střední Evropě (založena 1348). Na levé straně fasády vyniká původní gotický arkýř kaple ze 14. století.",
    credit: "Foto: VitVit • Wikimedia Commons (CC BY-SA 4.0)",
    objectPosition: "object-center",
  },
  noveMesto: {
    src: noveMestoImg,
    alt: "Novoměstská radnice na Karlově náměstí v Praze s gotickou věží a stupňovitým štítem",
    title: "Novoměstská radnice na Karlově náměstí",
    caption:
      "Správní centrum Nového Města pražského založeného roku 1348 u rozlehlého Dobytčího trhu (dnešní Karlovo náměstí).",
    credit: "Foto: VitVit • Wikimedia Commons (CC BY-SA 4.0)",
    objectPosition: "object-center",
  },
  karlstejn: {
    src: karlstejnImg,
    alt: "Gotický hrad Karlštejn tyčící se na skále s dominantní Velkou věží",
    title: "Hrad Karlštejn (založen 1348)",
    caption:
      "Stupňovitě budovaná pevnost a svatyně, v jejíž nejvyšší Velké věži (v kapli sv. Kříže) Karel IV. bezpečně ukládal říšské korunovační klenoty.",
    credit: "Foto: Arkadiusz Zarzecki • Wikimedia Commons (CC BY-SA 3.0)",
    objectPosition: "object-center",
  },
  zlataBula: {
    src: zlataBulaImg,
    alt: "Originální středověký pergamenový rukopis Zlaté buly Karla IV. z roku 1356 se zavěšenou zlatou pečetí",
    title: "Zlatá bula Karla IV. (1356) se zlatou pečetí",
    caption:
      "Originál říšského ústavního zákona se zavěšenou zlatou pečetí (bulou). Pevně určil sedm kurfiřtů a potvrdil přední postavení českého krále v říši.",
    credit: "Originál z r. 1356, foto: Frank Behnsen • Wikimedia Commons (Volné dílo)",
    objectPosition: "object-center",
  },
  karluvMost: {
    src: karluvMostImg,
    alt: "Pohled na kamenný Karlův most přes řeku Vltavu a Staroměstskou mosteckou věž v Praze",
    title: "Karlův most a Staroměstská mostecká věž",
    caption:
      "Kamenný most založený roku 1357 pod vedením Petra Parléře spojil oba břehy Vltavy a stal se páteří evropské obchodní i královské korunovační cesty.",
    credit: "Foto: A.Savin • Wikimedia Commons (FAL)",
    objectPosition: "object-center",
  },
  hladovaZed: {
    src: hladovaZedImg,
    alt: "Dochovaný úsek středověkého kamenného opevnění Hladové zdi s cimbuřím na Petříně v Praze",
    title: "Hladová zeď na vrchu Petřín (1360–1362)",
    caption:
      "Dochovaná středověká hradba s cimbuřím, která zesílila obranu Malé Strany a Hradčan a podle kronik zároveň dala obživu chudině v době neúrody.",
    credit: "Foto: Che • Wikimedia Commons (CC BY-SA 2.5)",
    objectPosition: "object-center",
  },
} as const satisfies Record<string, ChapterPhoto>;

export type Chapter01PhotoKey = keyof typeof chapter01Photos;
