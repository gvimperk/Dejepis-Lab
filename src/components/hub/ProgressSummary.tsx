import { useState } from "react";
import { CheckCircle2, RotateCcw } from "lucide-react";
import { ConfirmDialog } from "../ui/ConfirmDialog";

interface ProgressSummaryProps {
  completedCount: number;
  totalCount: number;
  hasAnyProgress: boolean;
  onResetProgress: () => void;
}

export function ProgressSummary({
  completedCount,
  totalCount,
  hasAnyProgress,
  onResetProgress,
}: ProgressSummaryProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);

  const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <>
      <div className="w-full rounded-2xl border border-white/15 bg-white/95 p-4 text-slate-900 shadow-md sm:w-72">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            <CheckCircle2 className="h-4 w-4 text-brand" aria-hidden="true" />
            <span>Tvůj pokrok</span>
          </div>
          <span className="text-sm font-bold text-slate-900">{percentage} %</span>
        </div>

        <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-amber-950/10">
          <div
            className="h-full rounded-full bg-brand transition-all duration-300"
            style={{ width: `${percentage}%` }}
          />
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2 text-xs text-slate-600">
          <span>
            {totalCount === 0
              ? "0 z 0 kapitol (uloženo v prohlížeči)"
              : `${completedCount} z ${totalCount} kapitol splněno`}
          </span>

          {hasAnyProgress && (
            <button
              type="button"
              onClick={() => setConfirmOpen(true)}
              className="inline-flex items-center gap-1 font-medium text-slate-500 transition hover:text-rose-600"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Vymazat</span>
            </button>
          )}
        </div>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Vymazat uložený pokrok?"
        description="Všechny označené splněné kapitoly i uložené výsledky kvízů v tomto prohlížeči budou vynulovány. Tuto akci nelze vrátit."
        confirmLabel="Ano, vymazat pokrok"
        cancelLabel="Ponechat"
        variant="danger"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          onResetProgress();
          setConfirmOpen(false);
        }}
      />
    </>
  );
}
