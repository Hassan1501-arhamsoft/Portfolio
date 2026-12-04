import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Film,
  Image,
  LayoutGrid,
} from 'lucide-react';
import { SectionHeader } from '../../../shared/components/SectionHeader';
import { WORKSPACE_FILTERS, WORKSPACE_MOMENTS } from '../data/workspace.data';
import { MomentCard } from './MomentCard';
import { MomentLightbox } from './MomentLightbox';

const FILTER_ICONS = {
  All: LayoutGrid,
  Videos: Film,
  Photos: Image,
};

export function WorkspaceSection() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [bubbleStyle, setBubbleStyle] = useState({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    opacity: 0,
  });

  // Filter pill refs
  const filterTrackRef = useRef(null);
  const buttonRefs = useRef({});

  // Horizontal album refs
  const albumTrackRef = useRef(null);
  const slideRefs = useRef([]);
  const activeSlideRef = useRef(0);

  const filteredMoments = useMemo(() => {
    if (activeFilter === 'Videos') {
      return WORKSPACE_MOMENTS.filter((m) => m.type === 'video');
    }
    if (activeFilter === 'Photos') {
      return WORKSPACE_MOMENTS.filter((m) => m.type === 'image');
    }
    return WORKSPACE_MOMENTS;
  }, [activeFilter]);

  const counts = useMemo(
    () => ({
      All: WORKSPACE_MOMENTS.length,
      Videos: WORKSPACE_MOMENTS.filter((m) => m.type === 'video').length,
      Photos: WORKSPACE_MOMENTS.filter((m) => m.type === 'image').length,
    }),
    []
  );

  // Sync top filter glass bubble (2D coordinates so breakpoint shifts stay exact)
  const syncBubble = useCallback(() => {
    const activeBtn = buttonRefs.current[activeFilter];
    if (!activeBtn) return;

    setBubbleStyle({
      left: activeBtn.offsetLeft,
      top: activeBtn.offsetTop,
      width: activeBtn.offsetWidth,
      height: activeBtn.offsetHeight,
      opacity: 1,
    });
  }, [activeFilter]);

  useEffect(() => {
    syncBubble();
    document.fonts?.ready.then(syncBubble);

    const observer = new ResizeObserver(syncBubble);
    if (filterTrackRef.current) observer.observe(filterTrackRef.current);
    window.addEventListener('resize', syncBubble, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', syncBubble);
    };
  }, [syncBubble]);

  // 60fps Album Coverflow Scroll Physics
  const updateAlbumTransforms = useCallback(() => {
    const track = albumTrackRef.current;
    if (!track) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const trackRect = track.getBoundingClientRect();
    const trackCenter = trackRect.left + trackRect.width / 2;

    let closestIndex = 0;
    let minDistance = Infinity;

    slideRefs.current.forEach((slide, idx) => {
      if (!slide) return;

      const slideRect = slide.getBoundingClientRect();
      const slideCenter = slideRect.left + slideRect.width / 2;
      const rawOffset = slideCenter - trackCenter;
      const absOffset = Math.abs(rawOffset);

      if (absOffset < minDistance) {
        minDistance = absOffset;
        closestIndex = idx;
      }

      if (prefersReducedMotion) {
        slide.style.transform = 'none';
        slide.style.opacity = '1';
        return;
      }

      // Normalized distance from center (-1.5 to +1.5)
      const normalized = Math.max(
        -1.5,
        Math.min(1.5, rawOffset / (slideRect.width * 1.1))
      );
      const absNorm = Math.abs(normalized);

      const scale = Math.max(0.86, 1 - absNorm * 0.11);
      const rotateY = Math.max(-18, Math.min(18, -normalized * 14));
      const opacity = Math.max(0.45, 1 - absNorm * 0.38);

      slide.style.transform = `perspective(1100px) rotateY(${rotateY.toFixed(
        2
      )}deg) scale(${scale.toFixed(3)})`;
      slide.style.opacity = opacity.toFixed(3);
      slide.style.zIndex = String(20 - Math.round(absNorm * 10));
    });

    if (closestIndex !== activeSlideRef.current) {
      activeSlideRef.current = closestIndex;
      setActiveSlide(closestIndex);
    }
  }, []);

  useEffect(() => {
    const track = albumTrackRef.current;
    if (!track) return;

    let rafId = null;

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateAlbumTransforms);
    };

    updateAlbumTransforms();
    track.addEventListener('scroll', onScroll, { passive: true });

    const resizeObserver = new ResizeObserver(updateAlbumTransforms);
    resizeObserver.observe(track);

    return () => {
      track.removeEventListener('scroll', onScroll);
      resizeObserver.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [filteredMoments, updateAlbumTransforms]);

  // Smoothly scroll a specific slide into center focus
  const scrollToSlide = (index) => {
    const track = albumTrackRef.current;
    const targetSlide = slideRefs.current[index];
    if (!track || !targetSlide) return;

    const targetLeft =
      targetSlide.offsetLeft -
      track.clientWidth / 2 +
      targetSlide.clientWidth / 2;

    track.scrollTo({
      left: targetLeft,
      behavior: 'smooth',
    });
  };

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    setSelectedIndex(null);
    activeSlideRef.current = 0;
    setActiveSlide(0);

    if (albumTrackRef.current) {
      albumTrackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  const handleSelectMoment = (moment) => {
    const idx = filteredMoments.findIndex((item) => item.id === moment.id);
    if (idx === -1) return;

    // If user clicks a tilted side card, bring it to center first; if centered, open lightbox
    if (idx !== activeSlide) {
      scrollToSlide(idx);
      return;
    }

    setSelectedIndex(idx);
  };

  const handleAlbumKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollToSlide(Math.min(filteredMoments.length - 1, activeSlide + 1));
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollToSlide(Math.max(0, activeSlide - 1));
    }
  };

  return (
    <section
      id="workspace"
      className="py-20 lg:py-24 border-b border-slate-800/70 overflow-hidden"
    >
      <div className="max-w-6xl px-4 sm:px-6 mx-auto">
        <SectionHeader
          eyebrow="Behind The Code"
          title="Workspace & Engineering Moments"
          subtitle="Snapshots and short clips from previous engineering roles, hardware prototype testing, and daily development sessions."
        />

        {/* Responsive Sliding Glass Pill Filter Bar */}
        <div className="flex justify-center mb-10">
          <div
            ref={filterTrackRef}
            role="group"
            aria-label="Filter workspace moments"
            className="relative grid grid-cols-3 sm:inline-flex items-center w-full max-w-md sm:w-auto sm:max-w-none gap-1 p-1 sm:p-1.5 rounded-full bg-[#0b120f]/90 border border-emerald-500/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_10px_28px_rgba(0,0,0,0.45)]"
          >
            {/* Active Glowing Glass Bubble */}
            <span
              aria-hidden="true"
              style={{
                transform: `translate3d(${bubbleStyle.left}px, ${bubbleStyle.top}px, 0)`,
                width: `${bubbleStyle.width}px`,
                height: `${bubbleStyle.height}px`,
                opacity: bubbleStyle.opacity,
              }}
              className="pointer-events-none absolute top-0 left-0 rounded-full bg-gradient-to-b from-emerald-400/25 via-emerald-500/10 to-emerald-500/5 border border-emerald-400/65 shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),0_0_20px_rgba(52,211,153,0.35)] transition-[transform,width,height,opacity] duration-300 ease-out"
            />

            {WORKSPACE_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              const Icon = FILTER_ICONS[filter] || LayoutGrid;
              const formattedCount = String(counts[filter] ?? 0).padStart(
                2,
                '0'
              );

              return (
                <button
                  key={filter}
                  ref={(el) => {
                    buttonRefs.current[filter] = el;
                  }}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleFilterChange(filter)}
                  className={`relative z-10 inline-flex items-center justify-center gap-1.5 sm:gap-2.5 px-2 py-2 sm:px-4 sm:py-2 text-[11px] sm:text-xs font-mono tracking-normal sm:tracking-wider uppercase rounded-full whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                    isActive
                      ? 'text-white font-bold'
                      : 'text-slate-400 font-medium hover:text-slate-200'
                  }`}
                >
                  <Icon
                    className={`hidden min-[400px]:inline-block w-3.5 h-3.5 shrink-0 transition-colors ${
                      isActive ? 'text-emerald-400' : 'text-slate-500'
                    }`}
                  />
                  <span>{filter}</span>
                  <span
                    className={`px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-[11px] font-mono font-bold rounded-full transition-colors ${
                      isActive
                        ? 'bg-emerald-400 text-slate-950 shadow-[0_0_10px_rgba(52,211,153,0.4)]'
                        : 'bg-slate-800/90 text-slate-300 border border-slate-700/70'
                    }`}
                  >
                    {formattedCount}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Horizontal Album Track (Full-Bleed Edge Fades + Center Snap) */}
      <div className="relative max-w-7xl mx-auto">
        {/* Left & Right Ambient Edge Vignettes */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute inset-y-0 left-0 w-24 z-30 bg-gradient-to-r from-[#090d16] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute inset-y-0 right-0 w-24 z-30 bg-gradient-to-l from-[#090d16] to-transparent"
        />

        <div
          ref={albumTrackRef}
          tabIndex={0}
          onKeyDown={handleAlbumKeyDown}
          role="region"
          aria-label="Workspace photo and video album"
          className="flex items-stretch gap-5 sm:gap-7 overflow-x-auto snap-x snap-mandatory py-6 px-[calc(50%-150px)] sm:px-[calc(50%-195px)] md:px-[calc(50%-215px)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/50 rounded-2xl [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {filteredMoments.map((moment, idx) => {
            const isCentered = idx === activeSlide;
            return (
              <div
                key={moment.id}
                ref={(el) => {
                  slideRefs.current[idx] = el;
                }}
                className={`snap-center shrink-0 w-[300px] sm:w-[390px] md:w-[430px] will-change-transform rounded-2xl transition-shadow duration-300 ${
                  isCentered
                    ? 'ring-1 ring-emerald-400/45 shadow-[0_18px_45px_rgba(16,185,129,0.14)]'
                    : ''
                }`}
              >
                <MomentCard
                  moment={moment}
                  onSelect={handleSelectMoment}
                />
              </div>
            );
          })}
        </div>

        {/* Album Controls & Filmstrip Pagination */}
        {filteredMoments.length > 1 && (
          <div className="flex items-center justify-center gap-4 mt-4 px-6">
            <button
              type="button"
              onClick={() => scrollToSlide(Math.max(0, activeSlide - 1))}
              disabled={activeSlide === 0}
              aria-label="Previous album card"
              className="p-2.5 rounded-full bg-slate-900/90 text-slate-200 border border-slate-800 hover:border-emerald-400/50 hover:text-emerald-300 disabled:opacity-35 disabled:pointer-events-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#0b120f]/90 border border-emerald-500/20">
              {filteredMoments.map((item, idx) => {
                const isCurrent = idx === activeSlide;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSlide(idx)}
                    aria-label={`Go to slide ${idx + 1}: ${item.title}`}
                    aria-current={isCurrent ? 'true' : undefined}
                    className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                      isCurrent
                        ? 'w-7 bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.55)]'
                        : 'w-2 bg-slate-700 hover:bg-slate-500'
                    }`}
                  />
                );
              })}

              <span className="ml-2 pl-2 border-l border-slate-800 font-mono text-[11px] font-semibold text-slate-400">
                {String(activeSlide + 1).padStart(2, '0')} /{' '}
                {String(filteredMoments.length).padStart(2, '0')}
              </span>
            </div>

            <button
              type="button"
              onClick={() =>
                scrollToSlide(
                  Math.min(filteredMoments.length - 1, activeSlide + 1)
                )
              }
              disabled={activeSlide === filteredMoments.length - 1}
              aria-label="Next album card"
              className="p-2.5 rounded-full bg-slate-900/90 text-slate-200 border border-slate-800 hover:border-emerald-400/50 hover:text-emerald-300 disabled:opacity-35 disabled:pointer-events-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      <MomentLightbox
        moments={filteredMoments}
        activeIndex={selectedIndex}
        onClose={() => setSelectedIndex(null)}
        onNavigate={(nextIdx) => {
          setSelectedIndex(nextIdx);
          scrollToSlide(nextIdx);
        }}
      />
    </section>
  );
}