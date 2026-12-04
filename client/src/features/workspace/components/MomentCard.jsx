import { Calendar, Expand, MapPin, Play } from 'lucide-react';

export function MomentCard({ moment, onSelect }) {
  const isVideo = moment.type === 'video';

  return (
    <article className="group rounded-2xl surface-card overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-emerald-400/40 hover:-translate-y-1">
      <div>
        {/* Interactive Media Thumbnail */}
        <button
          type="button"
          onClick={() => onSelect(moment)}
          aria-label={
            isVideo
              ? `Play video: ${moment.title}`
              : `View photo: ${moment.title}`
          }
          className="relative block w-full aspect-video overflow-hidden bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          <img
            src={moment.poster}
            alt={moment.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Subtle gradient scrim */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-black/25 to-transparent opacity-80 group-hover:opacity-65 transition-opacity"
          />

          {/* Top Badges */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
            <span className="px-2.5 py-1 text-[11px] font-semibold tracking-wider uppercase rounded-md bg-black/70 text-emerald-300 border border-emerald-500/30 backdrop-blur-md">
              {moment.tag}
            </span>

            {isVideo && moment.duration && (
              <span className="px-2 py-0.5 font-mono text-[11px] font-medium rounded-md bg-black/75 text-slate-200 border border-slate-700/80 backdrop-blur-md">
                {moment.duration}
              </span>
            )}
          </div>

          {/* Center Play / Expand Indicator */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="flex items-center justify-center w-12 h-12 rounded-full bg-emerald-400/90 text-slate-950 shadow-[0_0_24px_rgba(52,211,153,0.45)] transition-transform duration-300 group-hover:scale-110">
              {isVideo ? (
                <Play className="w-5 h-5 fill-current ml-0.5" />
              ) : (
                <Expand className="w-5 h-5" />
              )}
            </span>
          </div>
        </button>

        {/* Text Content */}
        <div className="p-5">
          <h3 className="text-base font-bold text-slate-100 group-hover:text-emerald-300 transition-colors">
            {moment.title}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-400">
            {moment.caption}
          </p>
        </div>
      </div>

      {/* Footer Metadata */}
      <div className="flex items-center justify-between gap-2 px-5 py-3 text-[11px] text-slate-400 border-t border-slate-800/80 bg-slate-900/40">
        <span className="inline-flex items-center gap-1.5 truncate">
          <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span className="truncate">{moment.location}</span>
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono shrink-0">
          <Calendar className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          {moment.date}
        </span>
      </div>
    </article>
  );
}