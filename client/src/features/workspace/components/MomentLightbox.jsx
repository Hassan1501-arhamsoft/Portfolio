import { useEffect } from 'react';
import { Calendar, ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react';

export function MomentLightbox({
  moments,
  activeIndex,
  onClose,
  onNavigate,
}) {
  const isOpen = activeIndex !== null && activeIndex >= 0;
  const current = isOpen ? moments[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && moments.length > 1) {
        onNavigate((activeIndex + 1) % moments.length);
      }
      if (e.key === 'ArrowLeft' && moments.length > 1) {
        onNavigate((activeIndex - 1 + moments.length) % moments.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, moments.length, onClose, onNavigate]);

  if (!current) return null;

  const isVideo = current.type === 'video';
  const hasMultiple = moments.length > 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/90 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl rounded-2xl bg-[#0c131d] border border-emerald-500/25 shadow-2xl overflow-hidden"
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-800/90 bg-slate-900/70">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 shrink-0">
              {current.tag}
            </span>
            <h3 className="text-sm font-bold text-slate-100 truncate">
              {current.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close media viewer"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Media Viewport */}
        <div className="relative bg-black flex items-center justify-center max-h-[70vh]">
          {isVideo ? (
            <video
              key={current.src}
              src={current.src}
              poster={current.poster}
              controls
              autoPlay
              playsInline
              className="w-full max-h-[70vh] object-contain"
            />
          ) : (
            <img
              src={current.src}
              alt={current.title}
              className="w-full max-h-[70vh] object-contain"
            />
          )}

          {/* Previous / Next Controls */}
          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={() =>
                  onNavigate((activeIndex - 1 + moments.length) % moments.length)
                }
                aria-label="Previous moment"
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 text-slate-200 border border-slate-700/80 hover:border-emerald-400/50 hover:text-emerald-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate((activeIndex + 1) % moments.length)}
                aria-label="Next moment"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 text-slate-200 border border-slate-700/80 hover:border-emerald-400/50 hover:text-emerald-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Caption & Details */}
        <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/50">
          <p className="text-xs sm:text-sm leading-relaxed text-slate-300 max-w-2xl">
            {current.caption}
          </p>

          <div className="flex items-center gap-4 text-xs text-slate-400 shrink-0">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              {current.location}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono">
              <Calendar className="w-3.5 h-3.5 text-emerald-400" />
              {current.date}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}