import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Clock,
  Tag,
} from "lucide-react";
import { subjectConfig } from "../../config/subject";
import type { ChapterMeta, ChapterTab } from "../../types/textbook";

interface ChapterLayoutProps {
  title: string;
  subtitle?: string;
  order?: number;
  topicLabel?: string;
  estimatedMinutes?: number;
  isCompleted: boolean;
  onToggleCompleted: () => void;
  /** Volitelné záložky kapitoly (např. Výklad, Procvičování, Shrnutí) */
  tabs?: ChapterTab[];
  /** Výchozí aktivní záložka (pokud se nepředá, zvolí se první) */
  defaultTabId?: string;
  /** Obsah kapitoly, pokud kapitola nepoužívá záložky (nebo nad/pod záložkami) */
  children?: ReactNode;
  previousChapter?: ChapterMeta;
  nextChapter?: ChapterMeta;
}

/**
 * Jednotný obal každé stránky kapitoly.
 * Vždy zobrazuje jasné tlačítko „Zpět na rozcestník“, hlavičku kapitoly,
 * přepínač splnění a volitelný systém záložek.
 */
export function ChapterLayout({
  title,
  subtitle,
  order,
  topicLabel,
  estimatedMinutes,
  isCompleted,
  onToggleCompleted,
  tabs,
  defaultTabId,
  children,
  previousChapter,
  nextChapter,
}: ChapterLayoutProps) {
  const firstTabId = tabs?.[0]?.id ?? "";
  const [activeTabId, setActiveTabId] = useState<string>(defaultTabId ?? firstTabId);

  useEffect(() => {
    setActiveTabId(defaultTabId ?? firstTabId);
  }, [defaultTabId, firstTabId, title]);

  const activeTab = tabs?.find((tab) => tab.id === activeTabId) ?? tabs?.[0];

  return (
    <div className="min-h-screen bg-surface">
      {/* Horní navigační lišta — vždy viditelný návrat jedním kliknutím */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              to="/"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-800 shadow-xs transition hover:border-brand-border hover:bg-brand-soft hover:text-brand-soft-text"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Zpět na rozcestník</span>
            </Link>

            <span className="hidden truncate text-sm text-slate-400 md:inline">/</span>
            <span className="hidden truncate text-sm font-medium text-slate-600 md:inline">
              {subjectConfig.title}
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleCompleted}
            className={
              isCompleted
                ? "inline-flex shrink-0 items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100"
                : "inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:border-brand-border hover:bg-brand-soft hover:text-brand-soft-text"
            }
          >
            {isCompleted ? (
              <>
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Kapitola splněna</span>
              </>
            ) : (
              <>
                <Circle className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Označit jako splněnou</span>
                <span className="sm:hidden">Splnit</span>
              </>
            )}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        {/* Hlavička kapitoly */}
        <section className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            {typeof order === "number" && (
              <span className="inline-flex items-center rounded-full bg-brand px-3 py-1 text-white">
                Kapitola {order}
              </span>
            )}
            {topicLabel && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 text-brand-soft-text">
                <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                {topicLabel}
              </span>
            )}
            {typeof estimatedMinutes === "number" && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-slate-600">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                cca {estimatedMinutes} min
              </span>
            )}
          </div>

          <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {title}
          </h1>

          {subtitle && (
            <p className="mt-2.5 max-w-3xl text-base leading-relaxed text-slate-600">
              {subtitle}
            </p>
          )}

          {/* Volitelné záložky */}
          {tabs && tabs.length > 0 && (
            <div
              role="tablist"
              aria-label="Sekce kapitoly"
              className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-5"
            >
              {tabs.map((tab) => {
                const isActive = tab.id === activeTab?.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`chapter-tab-${tab.id}`}
                    aria-selected={isActive}
                    aria-controls={`chapter-panel-${tab.id}`}
                    onClick={() => setActiveTabId(tab.id)}
                    className={
                      isActive
                        ? "inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white shadow-xs transition"
                        : "inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-brand-border hover:bg-brand-soft hover:text-brand-soft-text"
                    }
                  >
                    <span>{tab.label}</span>
                    {tab.badge && (
                      <span
                        className={
                          isActive
                            ? "rounded-full bg-white/20 px-2 py-0.5 text-xs font-semibold text-white"
                            : "rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-slate-600"
                        }
                      >
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* Obsah aktivní záložky a/nebo přímý obsah kapitoly */}
        <div className="mt-6 space-y-6">
          {activeTab && (
            <div
              role="tabpanel"
              id={`chapter-panel-${activeTab.id}`}
              aria-labelledby={`chapter-tab-${activeTab.id}`}
            >
              {activeTab.content}
            </div>
          )}

          {children}
        </div>

        {/* Spodní navigace mezi kapitolami + opakovaný návrat na rozcestník */}
        <nav
          aria-label="Navigace kapitoly"
          className="mt-10 flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-brand-border hover:bg-brand-soft hover:text-brand-soft-text"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Zpět na rozcestník</span>
            </Link>

            {previousChapter && (
              <Link
                to={`/kapitola/${previousChapter.slug}`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
              >
                <ArrowLeft className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span>Předchozí: {previousChapter.title}</span>
              </Link>
            )}
          </div>

          {nextChapter && (
            <Link
              to={`/kapitola/${nextChapter.slug}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-hover"
            >
              <span>Další: {nextChapter.title}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </nav>
      </main>
    </div>
  );
}
