import { useEffect } from "react";
import { X } from "lucide-react";

export interface LightboxPhoto {
  src: string;
  alt: string;
  title: string;
  caption: string;
  credit: string;
}

interface ImageLightboxProps {
  photo: LightboxPhoto | null;
  onClose: () => void;
}

/**
 * Sdílený přístupný prohlížeč fotografií na celou obrazovku.
 * Zavře se klávesou Escape, tlačítkem Z zavřít nebo kliknutím mimo fotografii.
 */
export function ImageLightbox({ photo, onClose }: ImageLightboxProps) {
  useEffect(() => {
    if (!photo) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [photo, onClose]);

  if (!photo) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-photo-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-slate-900 text-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
          <h2 id="lightbox-photo-title" className="truncate text-sm font-bold sm:text-base">
            {photo.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Zavřít náhled fotografie"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/10 text-slate-200 transition hover:bg-white/20 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-1 items-center justify-center overflow-auto bg-slate-950/70 p-3 sm:p-5">
          <img
            src={photo.src}
            alt={photo.alt}
            className="max-h-[68vh] w-auto max-w-full rounded-xl object-contain"
          />
        </div>

        <div className="border-t border-white/10 bg-slate-900 px-5 py-4">
          <p className="text-sm leading-relaxed text-slate-200">{photo.caption}</p>
          <p className="mt-1.5 text-xs text-slate-400">{photo.credit}</p>
        </div>
      </div>
    </div>
  );
}
