import { useState } from "react";
import {
  ArrowRight,
  BookMarked,
  CalendarClock,
  Crown,
  Sparkles,
  ZoomIn,
} from "lucide-react";
import { ImageLightbox, type LightboxPhoto } from "../../components/ui/ImageLightbox";
import { chapter01Photos } from "./photos";
import {
  causeEffectItems,
  glossaryItems,
  theoryCards,
  timelineItems,
} from "./theoryData";

export function TheoryTab() {
  const [lightboxPhoto, setLightboxPhoto] = useState<LightboxPhoto | null>(null);
  const heroPhoto = chapter01Photos.karelIv;

  return (
    <div className="space-y-8">
      {/* Úvodní kontext kapitoly s dobovým portrétem Karla IV. */}
      <section className="rounded-3xl border border-amber-900/15 bg-gradient-to-br from-brand-accent to-slate-800 p-6 text-white shadow-xs sm:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-amber-200">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-brand/30 px-3 py-1">
                <Crown className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Středověk • 14. století</span>
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1 text-slate-200">
                Souvislosti bez biflování
              </span>
            </div>

            <h2 className="mt-4 text-xl font-bold tracking-tight sm:text-2xl">
              Proč se období vlády Karla IV. přezdívá „Zlatý věk“?
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
              Karel IV. (český král 1346–1378, římský císař od 1355) neproměnil české země náhodou
              ani pouhou silou zbraní. Spojil promyšlenou diplomacii, pevný právní řád, investice do
              vzdělanosti a velkorysou výstavbu Prahy. Následujících pět tematických karet ukazuje
              hlavní <strong>příčiny a důsledky</strong> tohoto rozmachu.
            </p>
          </div>

          <figure className="w-40 shrink-0 self-center sm:w-44 md:self-auto">
            <button
              type="button"
              onClick={() => setLightboxPhoto(heroPhoto)}
              aria-label={`Zvětšit fotografii: ${heroPhoto.title}`}
              className="group relative block w-full overflow-hidden rounded-2xl border-2 border-amber-400/45 bg-slate-900 shadow-lg focus:outline-none focus:ring-2 focus:ring-amber-300"
            >
              <img
                src={heroPhoto.src}
                alt={heroPhoto.alt}
                className={`aspect-[3/4] w-full object-cover ${heroPhoto.objectPosition ?? "object-top"} transition duration-300 group-hover:scale-105`}
              />
              <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-lg bg-slate-950/75 px-2 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                <ZoomIn className="h-3 w-3" aria-hidden="true" />
                <span>Zvětšit</span>
              </span>
            </button>
            <figcaption className="mt-2 text-center text-[11px] leading-snug text-slate-300">
              Karel IV. (Votivní obraz, kolem r. 1371)
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Výkladové karty s reálnými fotografiemi */}
      <section aria-label="Výkladové karty" className="space-y-5">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {theoryCards.map((card, index) => {
            const isFullWidth = index === theoryCards.length - 1;
            const photo = chapter01Photos[card.photoKey];

            return (
              <article
                key={card.id}
                className={`flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs ${
                  isFullWidth ? "lg:col-span-2" : ""
                }`}
              >
                <div className={isFullWidth ? "grid grid-cols-1 gap-6 lg:grid-cols-5 lg:items-start" : ""}>
                  <figure className={isFullWidth ? "lg:col-span-2" : "mb-5"}>
                    <button
                      type="button"
                      onClick={() => setLightboxPhoto(photo)}
                      aria-label={`Zvětšit fotografii: ${photo.title}`}
                      className="group relative block w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 text-left focus:outline-none focus:ring-2 focus:ring-brand"
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        className={`aspect-[16/10] w-full object-cover ${photo.objectPosition ?? "object-center"} transition duration-300 group-hover:scale-105`}
                      />
                      <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-lg bg-slate-950/75 px-2.5 py-1 text-[11px] font-semibold text-white opacity-90 backdrop-blur-xs transition group-hover:bg-brand">
                        <ZoomIn className="h-3 w-3" aria-hidden="true" />
                        <span>Zvětšit</span>
                      </span>
                    </button>
                    <figcaption className="mt-2 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 text-[11px] text-slate-500">
                      <span className="font-semibold text-slate-700">{photo.title}</span>
                      <span>{photo.credit}</span>
                    </figcaption>
                  </figure>

                  <div className={isFullWidth ? "lg:col-span-3" : ""}>
                    <span className="inline-flex items-center rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-soft-text">
                      {card.tag}
                    </span>
                    <h3 className="mt-3 text-lg font-bold tracking-tight text-slate-900">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.lead}</p>

                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700">
                      {card.points.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5 rounded-2xl border border-amber-200/80 bg-brand-soft/55 px-4 py-3 text-xs font-medium leading-relaxed text-brand-soft-text sm:text-sm">
                  <Sparkles
                    className="mr-1.5 inline h-4 w-4 align-text-bottom text-brand"
                    aria-hidden="true"
                  />
                  {card.takeaway}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Příčiny a důsledky v kostce */}
      <section
        aria-label="Přehled příčin a důsledků"
        className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8"
      >
        <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
          Souvislosti v kostce: příčina → důsledek
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Místo memorování jednotlivých vět si zapamatuj, jak na sebe klíčová rozhodnutí navazovala.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {causeEffectItems.map((item) => (
            <div
              key={item.cause}
              className="flex flex-col gap-2.5 rounded-2xl border border-slate-200/80 bg-surface/80 p-4"
            >
              <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Příčina
              </div>
              <p className="text-sm font-semibold text-slate-900">{item.cause}</p>
              <div className="flex items-center gap-2 text-brand">
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-wide">Důsledek</span>
              </div>
              <p className="text-sm leading-relaxed text-slate-700">{item.effect}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Zvýrazněná časová osa klíčových letopočtů */}
      <section
        aria-label="Časová osa klíčových letopočtů"
        className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-brand">
              <CalendarClock className="h-4 w-4" aria-hidden="true" />
              <span>Orientační časová osa</span>
            </div>
            <h2 className="mt-1 text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
              Klíčové milníky života a vlády Karla IV. (1316–1378)
            </h2>
          </div>
          <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-soft-text">
            Zvýrazněny hlavní přelomové roky
          </span>
        </div>

        <ol className="relative mt-6 space-y-4 border-l-2 border-amber-200 pl-6">
          {timelineItems.map((item) => (
            <li key={item.year} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-[31px] top-4 h-3.5 w-3.5 rounded-full border-2 border-white ${
                  item.highlight ? "bg-brand ring-4 ring-brand-soft" : "bg-slate-400"
                }`}
              />
              <div
                className={`rounded-2xl border p-4 transition ${
                  item.highlight
                    ? "border-brand-border/70 bg-brand-soft/45"
                    : "border-slate-200/80 bg-surface/60"
                }`}
              >
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span
                    className={`rounded-lg px-2.5 py-0.5 text-xs font-bold ${
                      item.highlight ? "bg-brand text-white" : "bg-brand-accent text-white"
                    }`}
                  >
                    {item.year}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 sm:text-base">{item.title}</h3>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{item.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Stručný slovníček pojmů */}
      <section
        aria-label="Slovníček pojmů"
        className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8"
      >
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-brand">
          <BookMarked className="h-4 w-4" aria-hidden="true" />
          <span>Slovníček pojmů</span>
        </div>
        <h2 className="mt-1 text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
          Základní pojmy, které se hodí znát
        </h2>

        <dl className="mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {glossaryItems.map((entry) => (
            <div
              key={entry.term}
              className="rounded-2xl border border-slate-200/80 bg-surface/75 p-4"
            >
              <dt className="text-sm font-bold text-brand-soft-text">{entry.term}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-slate-600">{entry.definition}</dd>
            </div>
          ))}
        </dl>
      </section>

      <ImageLightbox photo={lightboxPhoto} onClose={() => setLightboxPhoto(null)} />
    </div>
  );
}
