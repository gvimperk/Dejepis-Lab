import { Link } from "react-router-dom";
import { ArrowLeft, Compass } from "lucide-react";

interface NotFoundPageProps {
  title?: string;
  description?: string;
}

export function NotFoundPage({
  title = "Stránka nebyla nalezena",
  description = "Odkaz, který se snažíš otevřít, v učebnici neexistuje. Vrať se prosím na hlavní rozcestník.",
}: NotFoundPageProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface p-6">
      <section className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xs">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-brand-soft-text">
          <Compass className="h-7 w-7" aria-hidden="true" />
        </div>
        <h1 className="mt-4 text-xl font-bold text-slate-900">{title}</h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-hover"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Zpět na rozcestník</span>
        </Link>
      </section>
    </div>
  );
}
