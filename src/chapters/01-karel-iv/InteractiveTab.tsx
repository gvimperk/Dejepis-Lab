import { useEffect, useMemo, useState } from "react";
import {
  Calendar,
  Compass,
  Eye,
  Landmark,
  MapPin,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  ZoomIn,
} from "lucide-react";
import { ImageLightbox, type LightboxPhoto } from "../../components/ui/ImageLightbox";
import { chapter01Photos } from "./photos";
import {
  MAP_MAX_YEAR,
  MAP_MIN_YEAR,
  getReignPhase,
  mapMilestones,
  type MapMilestone,
} from "./mapData";

const QUICK_YEARS = [1344, 1348, 1356, 1357, 1360, 1378];

export function InteractiveTab() {
  const [year, setYear] = useState<number>(1348);
  const [selectedId, setSelectedId] = useState<string>(mapMilestones[0].id);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [lightboxPhoto, setLightboxPhoto] = useState<LightboxPhoto | null>(null);

  useEffect(() => {
    if (!isPlaying) {
      return;
    }

    const timer = window.setInterval(() => {
      setYear((prev) => {
        if (prev >= MAP_MAX_YEAR) {
          setIsPlaying(false);
          return MAP_MAX_YEAR;
        }
        return prev + 1;
      });
    }, 240);

    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const selectedMilestone: MapMilestone = useMemo(
    () => mapMilestones.find((item) => item.id === selectedId) ?? mapMilestones[0],
    [selectedId],
  );

  const pragueMilestones = useMemo(
    () => mapMilestones.filter((item) => item.category === "prague"),
    [],
  );

  const litPragueCount = useMemo(
    () => pragueMilestones.filter((item) => year >= item.year).length,
    [pragueMilestones, year],
  );

  const reignPhase = getReignPhase(year);
  const isSelectedLit = year >= selectedMilestone.year;
  const selectedPhoto = chapter01Photos[selectedMilestone.photoKey];

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (year >= MAP_MAX_YEAR) {
      setYear(MAP_MIN_YEAR);
    }
    setIsPlaying(true);
  };

  const handleSelectMilestone = (milestone: MapMilestone) => {
    setSelectedId(milestone.id);
    if (year < milestone.year) {
      setIsPlaying(false);
    }
  };

  const handleYearChange = (nextYear: number) => {
    setIsPlaying(false);
    setYear(nextYear);
  };

  return (
    <div className="space-y-6">
      {/* Ovládací panel časové osy (1344–1378) */}
      <section className="rounded-3xl border border-amber-900/15 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-brand">
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>Interaktivní vektorová mapa (1344–1378)</span>
            </div>
            <h2 className="mt-1 text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
              Mapa Prahy a říše Karla IV. v čase
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Posouvej časovou osu nebo spusť přehrávání — stavby a milníky se postupně rozsvěcejí
              v pořadí svého vzniku. Kliknutím na libovolný bod zobrazíš podrobnosti.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleTogglePlay}
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-brand-hover"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-4 w-4" aria-hidden="true" />
                  <span>Pozastavit</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>Přehrát vývoj</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleYearChange(MAP_MIN_YEAR)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-brand-border hover:bg-brand-soft hover:text-brand-soft-text"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Od 1344</span>
            </button>

            <button
              type="button"
              onClick={() => handleYearChange(MAP_MAX_YEAR)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-brand-border hover:bg-brand-soft hover:text-brand-soft-text"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Vše (1378)</span>
            </button>
          </div>
        </div>

        {/* Posuvník letopočtů */}
        <div className="mt-5 rounded-2xl border border-amber-200/80 bg-surface p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-baseline gap-2.5">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Rok na ose:
              </span>
              <span className="rounded-xl bg-brand px-3 py-1 text-lg font-bold tabular-nums text-white">
                {year}
              </span>
              <span className="text-sm font-semibold text-slate-800">{reignPhase.label}</span>
            </div>

            <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-soft-text">
              Rozsvíceno {litPragueCount} z {pragueMilestones.length} staveb
              {year >= 1356 ? " + Zlatá bula" : ""}
            </span>
          </div>

          <div className="mt-4">
            <label htmlFor="karel-year-slider" className="sr-only">
              Posuvník letopočtů mezi lety 1344 a 1378
            </label>
            <input
              id="karel-year-slider"
              type="range"
              min={MAP_MIN_YEAR}
              max={MAP_MAX_YEAR}
              step={1}
              value={year}
              onChange={(event) => handleYearChange(Number(event.target.value))}
              className="h-2.5 w-full cursor-pointer appearance-none rounded-lg bg-amber-200/80 accent-brand"
            />
            <div className="mt-2 flex flex-wrap items-center justify-between gap-1.5">
              {QUICK_YEARS.map((quickYear) => {
                const isCurrent = year === quickYear;
                return (
                  <button
                    key={quickYear}
                    type="button"
                    onClick={() => handleYearChange(quickYear)}
                    className={
                      isCurrent
                        ? "rounded-lg bg-brand-accent px-2.5 py-1 text-xs font-bold text-white"
                        : "rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 transition hover:border-brand-border hover:bg-brand-soft hover:text-brand-soft-text"
                    }
                  >
                    {quickYear}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
            {reignPhase.summary}
          </p>
        </div>
      </section>

      {/* Vektorová mapa + informační karta památky */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Inline SVG mapa */}
        <section
          aria-label="Vektorová mapa Prahy a říše Karla IV."
          className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-5 xl:col-span-7"
        >
          <div className="overflow-hidden rounded-2xl border border-amber-900/15 bg-[#fcf8f0]">
            <svg
              viewBox="0 0 840 480"
              className="h-auto w-full select-none"
              role="img"
              aria-label={`Interaktivní mapa Prahy a říše Karla IV. k roku ${year}`}
            >
              <defs>
                <linearGradient id="vltava-water" x1="0" y1="1" x2="0.6" y2="0">
                  <stop offset="0%" stopColor="#93c5fd" />
                  <stop offset="100%" stopColor="#bfdbfe" />
                </linearGradient>
                <filter id="amber-glow" x="-40%" y="-40%" width="180%" height="180%">
                  <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#b45309" floodOpacity="0.35" />
                </filter>
              </defs>

              {/* Podklad pergamenové mapy */}
              <rect x="0" y="0" width="840" height="480" fill="#fcf8f0" />
              <rect
                x="10"
                y="10"
                width="528"
                height="460"
                rx="16"
                fill="#faf4e6"
                stroke="#e5d5b7"
                strokeWidth="1.5"
              />
              <rect
                x="550"
                y="10"
                width="280"
                height="460"
                rx="16"
                fill="#f6efe0"
                stroke="#e5d5b7"
                strokeWidth="1.5"
              />

              {/* Jemná kartografická mřížka v levé mapě */}
              <g stroke="#e9dcc4" strokeWidth="0.8" strokeDasharray="3 6">
                <line x1="140" y1="20" x2="140" y2="462" />
                <line x1="274" y1="20" x2="274" y2="462" />
                <line x1="408" y1="20" x2="408" y2="462" />
                <line x1="20" y1="160" x2="530" y2="160" />
                <line x1="20" y1="310" x2="530" y2="310" />
              </g>

              {/* Nadpis levé části + směrová růžice */}
              <text
                x="30"
                y="40"
                fill="#1e293b"
                fontSize="14"
                fontWeight="700"
                letterSpacing="0.02em"
              >
                KRÁLOVSKÁ PRAHA A OKOLÍ
              </text>
              <text x="30" y="57" fill="#78716c" fontSize="11">
                Kliknutím na bod zobrazíš podrobnosti stavby
              </text>

              <g transform="translate(494, 46)" aria-hidden="true">
                <circle r="18" fill="#ffffff" stroke="#d6c4a3" strokeWidth="1.2" />
                <path d="M0 -13 L3.5 0 L0 13 L-3.5 0 Z" fill="#b45309" opacity="0.85" />
                <path d="M-13 0 L0 -3.5 L13 0 L0 3.5 Z" fill="#1e293b" opacity="0.45" />
                <text x="0" y="-21" textAnchor="middle" fontSize="9" fontWeight="700" fill="#78350f">
                  S
                </text>
              </g>

              {/* Terénní zóny Prahy: Hradčany, Petřín, Staré Město */}
              <ellipse cx="185" cy="140" rx="56" ry="30" fill="#efe4ce" stroke="#d8c5a3" strokeWidth="1" />
              <text x="148" y="164" fontSize="10" fontWeight="600" fill="#78716c">
                Hradčany
              </text>

              <ellipse cx="145" cy="264" rx="52" ry="44" fill="#e7ead8" stroke="#c8d1b5" strokeWidth="1" />
              <text x="115" y="242" fontSize="10" fontWeight="600" fill="#5c6b4d">
                vrch Petřín
              </text>

              {/* Staré Město pražské (uvnitř oblouku Vltavy) */}
              <path
                d="M 278 134 Q 345 112 394 148 Q 406 206 364 234 Q 310 242 276 218 Z"
                fill="#f2e6cf"
                stroke="#cfb991"
                strokeWidth="1.4"
              />
              <text x="336" y="148" textAnchor="middle" fontSize="11" fontWeight="700" fill="#57534e">
                Staré Město
              </text>

              {/* Nové Město pražské — rozsvítí se v roce 1348 */}
              <path
                d="M 284 226 Q 368 242 398 156 L 456 150 Q 500 226 462 328 Q 396 392 274 374 Q 266 300 284 226 Z"
                fill={year >= 1348 ? "#fef3c7" : "#f5efe2"}
                fillOpacity={year >= 1348 ? 0.85 : 0.45}
                stroke={year >= 1348 ? "#b45309" : "#cbd5e1"}
                strokeWidth={year >= 1348 ? 2.2 : 1.3}
                strokeDasharray={year >= 1348 ? undefined : "5 5"}
              />
              {year >= 1348 && (
                <g opacity="0.7" aria-hidden="true">
                  {/* Koňský trh (dnešní Václavské nám.) a Dobytčí trh (Karlovo nám.) */}
                  <rect
                    x="394"
                    y="214"
                    width="34"
                    height="10"
                    rx="2"
                    transform="rotate(32 411 219)"
                    fill="#d97706"
                    opacity="0.35"
                  />
                  <rect
                    x="324"
                    y="286"
                    width="24"
                    height="42"
                    rx="3"
                    fill="#d97706"
                    opacity="0.28"
                  />
                  <text x="336" y="341" textAnchor="middle" fontSize="9" fill="#92400e">
                    Dobytčí trh
                  </text>
                </g>
              )}

              {/* Řeka Vltava (teče z jihu k severu a stáčí se na východ) */}
              <path
                d="M 244 468 C 246 404, 256 330, 248 258 C 242 206, 246 154, 276 118 C 312 78, 412 74, 534 102"
                fill="none"
                stroke="url(#vltava-water)"
                strokeWidth="30"
                strokeLinecap="round"
              />
              <path
                d="M 244 468 C 246 404, 256 330, 248 258 C 242 206, 246 154, 276 118 C 312 78, 412 74, 534 102"
                fill="none"
                stroke="#60a5fa"
                strokeWidth="1.4"
                strokeDasharray="6 8"
                opacity="0.7"
              />
              <text
                x="236"
                y="346"
                transform="rotate(-86 236 346)"
                fontSize="11"
                fontWeight="700"
                fill="#1d4ed8"
                letterSpacing="0.12em"
              >
                VLTAVA
              </text>

              {/* Vyšehrad (orientační bod na jihu Prahy) */}
              <circle cx="272" cy="382" r="5" fill="#94a3b8" />
              <text x="284" y="386" fontSize="10" fontWeight="600" fill="#64748b">
                Vyšehrad
              </text>

              {/* Hladová zeď na Petříně — rozsvítí se v roce 1360 */}
              <path
                d="M 118 220 Q 124 268 176 296 L 214 294"
                fill="none"
                stroke={year >= 1360 ? "#92400e" : "#94a3b8"}
                strokeWidth={year >= 1360 ? 5 : 2.5}
                strokeLinecap="round"
                strokeDasharray={year >= 1360 ? "10 3" : "4 5"}
              />

              {/* Kamenný Karlův most přes Vltavu — rozsvítí se v roce 1357 */}
              <g aria-hidden="true">
                <line
                  x1="216"
                  y1="196"
                  x2="274"
                  y2="196"
                  stroke={year >= 1357 ? "#78350f" : "#94a3b8"}
                  strokeWidth={year >= 1357 ? 7 : 3}
                  strokeLinecap="round"
                  strokeDasharray={year >= 1357 ? undefined : "4 4"}
                />
                {year >= 1357 && (
                  <line
                    x1="220"
                    y1="196"
                    x2="270"
                    y2="196"
                    stroke="#fef3c7"
                    strokeWidth="2"
                    strokeDasharray="4 5"
                  />
                )}
              </g>

              {/* Cesta na jihozápad k hradu Karlštejn (Berounsko) */}
              <path
                d="M 218 320 Q 168 352 112 396"
                fill="none"
                stroke={year >= 1348 ? "#b45309" : "#94a3b8"}
                strokeWidth="2"
                strokeDasharray="5 5"
                opacity={year >= 1348 ? 0.85 : 0.45}
              />
              <text x="150" y="346" fontSize="9.5" fill="#78716c">
                ~30 km JZ (Berounsko)
              </text>

              {/* === PRAVÝ VÝŘEZ: SVATÁ ŘÍŠE ŘÍMSKÁ A KORUNA ČESKÁ === */}
              <text
                x="568"
                y="40"
                fill="#1e293b"
                fontSize="13.5"
                fontWeight="700"
                letterSpacing="0.02em"
              >
                ŘÍŠE KARLA IV.
              </text>
              <text x="568" y="57" fill="#78716c" fontSize="10.5">
                Země Koruny české ve střední Evropě
              </text>

              {/* Stylizovaná silueta Svaté říše římské */}
              <path
                d="M 612 96 L 732 88 L 786 138 L 796 226 L 766 296 L 732 398 L 682 406 L 656 322 L 604 294 L 578 214 L 594 146 Z"
                fill="#ece2ce"
                stroke="#c8b89a"
                strokeWidth="1.5"
              />
              <text
                x="692"
                y="116"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="600"
                fill="#78716c"
              >
                Svatá říše římská
              </text>

              {/* Zvýrazněné Země Koruny české (Čechy, Morava, Slezsko, Lužice) */}
              <path
                d="M 678 190 L 728 164 L 778 186 L 774 236 L 736 254 L 684 236 Z"
                fill={year >= 1348 ? "#fde68a" : "#f5e9cb"}
                stroke={year >= 1348 ? "#b45309" : "#a8a29e"}
                strokeWidth={year >= 1348 ? 2.2 : 1.4}
              />
              <text
                x="732"
                y="182"
                textAnchor="middle"
                fontSize="8.5"
                fontWeight="700"
                fill="#78350f"
              >
                Koruna česká
              </text>

              {/* Diplomatické vazby z Prahy do říše a Evropy */}
              <path
                d="M 716 212 Q 674 226 632 252"
                fill="none"
                stroke={year >= 1356 ? "#b45309" : "#94a3b8"}
                strokeWidth={year >= 1356 ? 2.2 : 1.4}
                strokeDasharray="4 4"
              />
              <path
                d="M 716 212 Q 724 300 698 378"
                fill="none"
                stroke={year >= 1355 ? "#d97706" : "#94a3b8"}
                strokeWidth={year >= 1355 ? 2 : 1.2}
                strokeDasharray="4 4"
                opacity={year >= 1355 ? 0.9 : 0.4}
              />
              <path
                d="M 716 212 Q 644 186 582 204"
                fill="none"
                stroke="#94a3b8"
                strokeWidth="1.2"
                strokeDasharray="3 4"
                opacity="0.65"
              />

              {/* Sídelní Praha na výřezu říše */}
              <circle cx="716" cy="212" r="6" fill="#1e293b" stroke="#fef3c7" strokeWidth="2" />
              <text x="726" y="216" fontSize="10.5" fontWeight="700" fill="#1e293b">
                Praha
              </text>

              {/* Paříž (orientační bod výchovy) */}
              <circle cx="582" cy="204" r="3.5" fill="#64748b" />
              <text x="580" y="194" fontSize="9.5" fontWeight="600" fill="#64748b">
                Paříž
              </text>

              {/* Řím (císařská korunovace 1355) */}
              <circle
                cx="698"
                cy="378"
                r={year >= 1355 ? 5.5 : 4}
                fill={year >= 1355 ? "#b45309" : "#94a3b8"}
                stroke="#ffffff"
                strokeWidth="1.5"
              />
              <text
                x="708"
                y="382"
                fontSize="10"
                fontWeight={year >= 1355 ? "700" : "500"}
                fill={year >= 1355 ? "#78350f" : "#64748b"}
              >
                Řím (1355)
              </text>

              {/* Legenda ve spodní části pravého výřezu */}
              <g transform="translate(566, 416)">
                <rect
                  x="0"
                  y="0"
                  width="248"
                  height="42"
                  rx="10"
                  fill="#ffffff"
                  stroke="#e5d5b7"
                  strokeWidth="1"
                />
                <circle cx="18" cy="21" r="6" fill="#b45309" stroke="#fef3c7" strokeWidth="2.5" />
                <text x="30" y="24.5" fontSize="10" fontWeight="600" fill="#1e293b">
                  Rozsvíceno ({year})
                </text>
                <circle
                  cx="144"
                  cy="21"
                  r="5.5"
                  fill="#ffffff"
                  stroke="#94a3b8"
                  strokeWidth="1.6"
                  strokeDasharray="2 2"
                />
                <text x="156" y="24.5" fontSize="10" fill="#64748b">
                  Před vznikem
                </text>
              </g>

              {/* === INTERAKTIVNÍ BODY PAMÁTEK A MILNÍKŮ === */}
              {mapMilestones.map((milestone) => {
                const isLit = year >= milestone.year;
                const isSelected = milestone.id === selectedMilestone.id;
                const isExactYear = year === milestone.year;

                return (
                  <g
                    key={milestone.id}
                    transform={`translate(${milestone.x}, ${milestone.y})`}
                    role="button"
                    tabIndex={0}
                    aria-label={`${milestone.name} (${milestone.year})`}
                    aria-pressed={isSelected}
                    onClick={() => handleSelectMilestone(milestone)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        handleSelectMilestone(milestone);
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    {/* Zářivý kruh při rozsvícení nebo výběru */}
                    {(isLit || isSelected) && (
                      <circle
                        r={isSelected ? 22 : isExactYear ? 21 : 17}
                        fill={isLit ? "#f59e0b" : "#94a3b8"}
                        opacity={isSelected ? 0.28 : isExactYear ? 0.3 : 0.16}
                      />
                    )}

                    {/* Zvýrazněný kroužek vybrané památky */}
                    {isSelected && (
                      <circle
                        r="16.5"
                        fill="none"
                        stroke="#1e293b"
                        strokeWidth="2.2"
                      />
                    )}

                    {/* Hlavní bod */}
                    <circle
                      r="12.5"
                      fill={isLit ? (isSelected ? "#92400e" : "#b45309") : "#ffffff"}
                      stroke={isLit ? "#fef3c7" : "#94a3b8"}
                      strokeWidth={isLit ? 2.5 : 1.8}
                      strokeDasharray={isLit ? undefined : "3 2"}
                      filter={isLit ? "url(#amber-glow)" : undefined}
                    />

                    {/* Pořadové číslo */}
                    <text
                      y="4"
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill={isLit ? "#ffffff" : "#64748b"}
                    >
                      {milestone.order}
                    </text>

                    {/* Popisek památky s jemným bílým obrysem pro dokonalou čitelnost */}
                    <text
                      x={milestone.labelDx}
                      y={milestone.labelDy}
                      textAnchor={milestone.labelAnchor}
                      fontSize="11.5"
                      fontWeight={isSelected || isLit ? "700" : "600"}
                      fill={isSelected ? "#1e293b" : isLit ? "#78350f" : "#64748b"}
                      stroke="#fcf8f0"
                      strokeWidth="3.5"
                      paintOrder="stroke"
                    >
                      {milestone.shortLabel} ({milestone.year})
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Rychlý seznam památek pod mapou pro snadné přepínání i na mobilu */}
          <div className="mt-4 flex flex-wrap gap-2">
            {mapMilestones.map((milestone) => {
              const isLit = year >= milestone.year;
              const isSelected = milestone.id === selectedMilestone.id;

              return (
                <button
                  key={milestone.id}
                  type="button"
                  onClick={() => handleSelectMilestone(milestone)}
                  aria-pressed={isSelected}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                    isSelected
                      ? "border-brand-accent bg-brand-accent text-white shadow-xs"
                      : isLit
                        ? "border-amber-300 bg-brand-soft text-brand-soft-text hover:border-brand-border"
                        : "border-slate-200 bg-slate-50 text-slate-500 hover:border-slate-300 hover:text-slate-800"
                  }`}
                >
                  <span
                    className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold ${
                      isSelected
                        ? "bg-brand text-white"
                        : isLit
                          ? "bg-brand text-white"
                          : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {milestone.order}
                  </span>
                  <span>{milestone.shortLabel}</span>
                  <span className="opacity-75">{milestone.year}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Informační karta vybrané památky / milníku */}
        <aside
          aria-label="Podrobnosti vybrané památky"
          className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs xl:col-span-5"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-soft-text">
                <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {selectedMilestone.category === "prague"
                    ? "Památka a stavba"
                    : "Říšský milník"}
                </span>
              </span>

              <span
                className={
                  isSelectedLit
                    ? "rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700"
                    : "rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600"
                }
              >
                {isSelectedLit
                  ? `V roce ${year} už stojí / platí`
                  : `V roce ${year} ještě nevzniklo`}
              </span>
            </div>

            <h3 className="mt-4 text-xl font-bold tracking-tight text-slate-900">
              {selectedMilestone.order}. {selectedMilestone.name}
            </h3>

            <div className="mt-2 flex flex-wrap items-center gap-3 text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-1 text-brand font-semibold">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {selectedMilestone.exactDate}
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {selectedMilestone.locationLabel}
              </span>
            </div>

            {/* Reálná fotografie vybrané památky / milníku */}
            <figure className="mt-4">
              <button
                type="button"
                onClick={() => setLightboxPhoto(selectedPhoto)}
                aria-label={`Zvětšit fotografii: ${selectedPhoto.title}`}
                className="group relative block w-full overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-100 text-left focus:outline-none focus:ring-2 focus:ring-brand"
              >
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.alt}
                  className={`aspect-[16/10] w-full object-cover ${selectedPhoto.objectPosition ?? "object-center"} transition duration-300 group-hover:scale-105`}
                />
                <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-lg bg-slate-950/75 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs transition group-hover:bg-brand">
                  <ZoomIn className="h-3 w-3" aria-hidden="true" />
                  <span>Zvětšit fotku</span>
                </span>
              </button>
              <figcaption className="mt-1.5 text-[11px] leading-snug text-slate-500">
                {selectedPhoto.credit}
              </figcaption>
            </figure>

            {!isSelectedLit && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-amber-200 bg-amber-50/75 px-3.5 py-2.5 text-xs text-amber-900">
                <span>
                  Na posuvníku je rok <strong>{year}</strong>, ale tento milník vznikl až v roce{" "}
                  <strong>{selectedMilestone.year}</strong>.
                </span>
                <button
                  type="button"
                  onClick={() => handleYearChange(selectedMilestone.year)}
                  className="rounded-lg bg-brand px-2.5 py-1 font-semibold text-white transition hover:bg-brand-hover"
                >
                  Posunout na {selectedMilestone.year}
                </button>
              </div>
            )}

            <dl className="mt-5 space-y-4 text-sm">
              <div className="rounded-2xl border border-slate-200/80 bg-surface/75 p-4">
                <dt className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  Původní účel
                </dt>
                <dd className="mt-1 leading-relaxed text-slate-700">
                  {selectedMilestone.purpose}
                </dd>
              </div>

              <div className="rounded-2xl border border-amber-200/80 bg-brand-soft/45 p-4">
                <dt className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-brand-soft-text">
                  <Sparkles className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  <span>Zajímavost</span>
                </dt>
                <dd className="mt-1 leading-relaxed text-slate-800">
                  {selectedMilestone.curiosity}
                </dd>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-white p-4">
                <dt className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  Stav dnes
                </dt>
                <dd className="mt-1 leading-relaxed text-slate-700">
                  {selectedMilestone.today}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-5 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-600">
            <strong className="text-brand-accent">Historická souvislost: </strong>
            {selectedMilestone.connection}
          </div>
        </aside>
      </div>

      <ImageLightbox photo={lightboxPhoto} onClose={() => setLightboxPhoto(null)} />
    </div>
  );
}
