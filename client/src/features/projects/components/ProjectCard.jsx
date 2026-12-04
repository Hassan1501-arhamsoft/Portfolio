import { useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Film,
  Image as ImageIcon,
  ImageOff,
  Layers,
  Maximize2,
  Network,
  Play,
  Sparkles,
  X,
} from "lucide-react";
import { GitHubIcon } from "../../../shared/components/SocialIcons";
import { TechNodeIcon } from "../../../shared/components/TechNodeIcon";

const HEX_CLIP = "polygon(50% 0%, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%)";

// Chamfered octagonal aerospace shape matching SkillGroupCard
const CHAMFER_CLIP =
  "polygon(16px 0%, calc(100% - 16px) 0%, 100% 16px, 100% calc(100% - 16px), calc(100% - 16px) 100%, 16px 100%, 0% calc(100% - 16px), 0% 16px)";

/**
 * Computes non-overlapping elliptical polar coordinates (in % of container)
 * across 1 or 2 concentric web rings for project tech-stack nodes.
 */
function buildProjectWebNodes(stack = []) {
  const total = stack.length;
  if (total === 0) return [];

  const useDualRing = total > 4;
  const innerCount = useDualRing ? Math.ceil(total / 2) : total;
  const outerCount = useDualRing ? total - innerCount : 0;

  return stack.map((tech, idx) => {
    const isInner = !useDualRing || idx < innerCount;
    const ringIndex = isInner ? idx : idx - innerCount;
    const countInRing = isInner ? innerCount : outerCount;

    const angleStep = (Math.PI * 2) / countInRing;
    const baseAngle = -Math.PI / 2 + (isInner ? 0.25 : 0.25 + angleStep / 2);
    const angle = baseAngle + ringIndex * angleStep;

    const rx = useDualRing ? (isInner ? 20 : 31) : 28;
    const ry = useDualRing ? (isInner ? 22 : 37) : 31;

    const x = +(50 + Math.cos(angle) * rx).toFixed(2);
    const y = +(50 + Math.sin(angle) * ry).toFixed(2);

    return {
      label: tech,
      index: idx,
      isInner,
      x,
      y,
    };
  });
}

/**
 * Chamfered Octagonal Orbital Project Pod with Compact Visual Strip
 */
export function ProjectCard({
  project,
  index,
  isActive = false,
  onSelect,
  onHoverChange,
}) {
  const cardRef = useRef(null);
  const preloadedRef = useRef(false);
  const [thumbFailed, setThumbFailed] = useState(false);

  const stackList = project.stack || [];
  const archCount = project.architecture?.length || 0;
  const hasVideo = Boolean(project.video);

  const preloadProjectImage = () => {
    if (preloadedRef.current || !project.image) return;
    preloadedRef.current = true;
    const img = new Image();
    img.decoding = "async";
    img.src = project.image;
  };

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect?.(project, index);
    }
  };

  return (
    <article
      ref={cardRef}
      role="button"
      tabIndex={0}
      aria-expanded={isActive}
      aria-label={`${project.title} — Click to ${
        hasVideo ? "watch demo video, " : ""
      }inspect architecture and weave ${stackList.length} stack nodes`}
      onClick={() => onSelect?.(project, index)}
      onKeyDown={handleKeyDown}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => {
        preloadProjectImage();
        onHoverChange?.(index);
      }}
      onMouseLeave={() => onHoverChange?.(null)}
      onFocus={() => {
        preloadProjectImage();
        onHoverChange?.(index);
      }}
      onBlur={() => onHoverChange?.(null)}
      className="group relative w-full cursor-pointer select-none focus-visible:outline-none"
    >
      {/* Outer Ambient Mint Glow on Hover / Active */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-1 rounded-2xl bg-[#47f59c]/20 blur-xl transition-opacity duration-500 ${
          isActive ? "opacity-90" : "opacity-0 group-hover:opacity-75"
        }`}
      />

      {/* Chamfered Octagon Pod Body */}
      <div
        style={{ clipPath: CHAMFER_CLIP }}
        className={`relative p-3.5 sm:p-4 backdrop-blur-2xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] group-focus-visible:ring-2 group-focus-visible:ring-[#47f59c] motion-reduce:transform-none ${
          isActive
            ? "bg-[#0e1713]/95"
            : "bg-[#101316]/92 group-hover:bg-[#121916]/95"
        }`}
      >
        {/* Crisp SVG Chamfered Perimeter Border */}
        <svg
          aria-hidden="true"
          viewBox="0 0 272 172"
          preserveAspectRatio="none"
          fill="none"
          className="pointer-events-none absolute inset-0 w-full h-full"
        >
          <polygon
            points="16,0.75 256,0.75 271.25,16 271.25,156 256,171.25 16,171.25 0.75,156 0.75,16"
            stroke={
              isActive
                ? "#47f59c"
                : project.featured
                  ? "rgba(71, 245, 156, 0.28)"
                  : "rgba(255, 255, 255, 0.14)"
            }
            strokeWidth="1.4"
            className="transition-colors duration-300 group-hover:stroke-[#47f59c]/75"
          />
          {/* Corner Mint Accent Ticks */}
          <polyline
            points="1,24 1,16 16,1 24,1"
            stroke="#47f59c"
            strokeWidth="1.8"
            strokeOpacity={isActive || project.featured ? "1" : "0.55"}
          />
          <polyline
            points="248,171 256,171 271,156 271,148"
            stroke="#47f59c"
            strokeWidth="1.8"
            strokeOpacity={isActive || project.featured ? "1" : "0.55"}
          />
        </svg>

        {/* Cursor-Tracking Mint Spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:hidden"
          style={{
            background:
              "radial-gradient(250px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(71, 245, 156, 0.16), transparent 60%)",
          }}
        />

        {/* Top Row: Category Tag + Direct External Links */}
        <div className="relative z-10 flex items-center justify-between gap-2 mb-2.5">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 font-mono text-[10px] font-medium tracking-wider uppercase rounded-full bg-[#47f59c]/10 text-[#47f59c] border border-[#47f59c]/30 truncate">
            <Layers className="w-2.5 h-2.5 shrink-0" />
            <span className="truncate">{project.category}</span>
          </span>

          <div className="flex items-center gap-1.5 shrink-0">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                onKeyDown={(e) => e.stopPropagation()}
                aria-label={`View ${project.title} source code on GitHub`}
                className="p-1.5 rounded-full text-zinc-300 bg-white/[0.04] border border-white/[0.1] hover:text-[#47f59c] hover:border-[#47f59c]/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#47f59c]"
              >
                <GitHubIcon className="w-3.5 h-3.5" />
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                onKeyDown={(e) => e.stopPropagation()}
                aria-label={`Open ${project.title} live deployment`}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-semibold text-zinc-950 bg-[#47f59c] hover:bg-[#5ef9ab] shadow-[0_0_14px_rgba(71,245,156,0.4)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#47f59c]"
              >
                <span>Live</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
            )}
          </div>
        </div>

        {/* Compact Visual Preview Banner ("Outside" Image with Video Demo Indicator) */}
        {project.image && !thumbFailed && (
          <div className="relative z-10 mb-2.5 h-16 sm:h-20 w-full rounded-lg overflow-hidden bg-[#060807] border border-white/[0.08] group-hover:border-[#47f59c]/35 transition-colors">
            <img
              src={project.image}
              alt={`${project.title} preview`}
              width="640"
              height="360"
              loading="lazy"
              decoding="async"
              onError={() => setThumbFailed(true)}
              className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transform-none"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101316]/85 via-[#101316]/25 to-transparent"
            />

            {hasVideo ? (
              <>
                {/* Centered Mint Play Reticle */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-7 h-7 rounded-full bg-[#060807]/85 text-[#47f59c] border border-[#47f59c]/75 shadow-[0_0_16px_rgba(71,245,156,0.45)] group-hover:scale-110 group-hover:bg-[#47f59c] group-hover:text-zinc-950 transition-all duration-300"
                >
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </span>

                {/* Bottom-Right Video Demo Badge */}
                <span className="pointer-events-none absolute bottom-1.5 right-1.5 inline-flex items-center gap-1 px-1.5 py-0.5 rounded font-mono text-[9px] font-semibold uppercase tracking-wider text-[#7efcc0] bg-[#060807]/90 border border-[#47f59c]/40">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#47f59c] animate-pulse" />
                  <span>
                    Demo{project.videoDuration ? ` · ${project.videoDuration}` : ""}
                  </span>
                </span>
              </>
            ) : (
              <span className="pointer-events-none absolute bottom-1.5 right-1.5 inline-flex items-center gap-1 px-1.5 py-0.5 rounded font-mono text-[9px] font-medium uppercase tracking-wider text-[#7efcc0] bg-[#060807]/85 border border-[#47f59c]/25">
                <Maximize2 className="w-2.5 h-2.5 text-[#47f59c]" />
                <span>Preview</span>
              </span>
            )}
          </div>
        )}

        {/* Project Title & 1-Line Summary */}
        <h3 className="relative z-10 text-sm sm:text-[15px] font-semibold tracking-tight text-white leading-snug line-clamp-1 group-hover:text-[#7efcc0] transition-colors">
          {project.title}
        </h3>

        <p className="relative z-10 mt-1 text-xs text-zinc-400 line-clamp-1">
          {project.summary}
        </p>

        {/* Bottom Metadata & Weave Prompt */}
        <div className="relative z-10 mt-2.5 pt-2 border-t border-white/[0.07] flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-300 truncate">
            <span className="w-1.5 h-1.5 rounded-full bg-[#47f59c] shrink-0 shadow-[0_0_6px_#47f59c]" />
            <span className="truncate">
              {stackList[0] || `${archCount} Specs`}
            </span>
            {stackList.length > 1 && (
              <span className="text-zinc-500">+{stackList.length - 1}</span>
            )}
          </div>

          <span className="shrink-0 inline-flex items-center gap-1 font-mono text-[10px] font-medium tracking-wider uppercase text-[#47f59c] opacity-85 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all">
            {hasVideo ? (
              <>
                <Play className="w-2.5 h-2.5 fill-current" />
                <span>Watch →</span>
              </>
            ) : (
              <>
                <Network className="w-2.5 h-2.5" />
                <span>Inspect →</span>
              </>
            )}
          </span>
        </div>
      </div>
    </article>
  );
}

/**
 * Expanded Project Architecture + Video Demo / Image Preview + Interactive Tech-Stack Spider-Nest Modal
 */
export function ProjectSpiderNestModal({
  projects = [],
  activeIndex,
  onClose,
  onSelectIndex,
}) {
  const [hoverState, setHoverState] = useState({ forIndex: null, node: null });
  const [failedImageIndex, setFailedImageIndex] = useState(null);
  const [failedVideoIndex, setFailedVideoIndex] = useState(null);
  const [zoomedIndex, setZoomedIndex] = useState(null);
  const [mediaModeState, setMediaModeState] = useState({
    forIndex: null,
    mode: "video",
  });

  const hoveredNode =
    hoverState.forIndex === activeIndex ? hoverState.node : null;
  const hasImageError = failedImageIndex === activeIndex;
  const hasVideoError = failedVideoIndex === activeIndex;
  const isMediaZoomed = zoomedIndex === activeIndex;

  const project =
    typeof activeIndex === "number" ? projects[activeIndex] : null;

  const canPlayVideo = Boolean(project?.video) && !hasVideoError;
  const activeMediaMode =
    !canPlayVideo
      ? "image"
      : mediaModeState.forIndex === activeIndex
        ? mediaModeState.mode
        : "video";

  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        if (isMediaZoomed) {
          setZoomedIndex(null);
        } else {
          onClose?.();
        }
        return;
      }
      if (!isMediaZoomed && e.key === "ArrowRight" && projects.length > 1) {
        onSelectIndex?.((activeIndex + 1) % projects.length);
      }
      if (!isMediaZoomed && e.key === "ArrowLeft" && projects.length > 1) {
        onSelectIndex?.((activeIndex - 1 + projects.length) % projects.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [
    project,
    activeIndex,
    projects.length,
    isMediaZoomed,
    onClose,
    onSelectIndex,
  ]);

  const webNodes = useMemo(
    () => buildProjectWebNodes(project?.stack || []),
    [project]
  );

  const { innerPolygonPoints, outerPolygonPoints, crossLinks } = useMemo(() => {
    const inner = webNodes.filter((n) => n.isInner);
    const outer = webNodes.filter((n) => !n.isInner);

    const toPoints = (arr) =>
      arr.length >= 3 ? arr.map((n) => `${n.x},${n.y}`).join(" ") : "";

    const links = outer
      .map((outNode, idx) => {
        const targetInner = inner[idx % inner.length];
        return targetInner
          ? {
              from: outNode,
              to: targetInner,
              key: `${outNode.label}-${targetInner.label}`,
            }
          : null;
      })
      .filter(Boolean);

    return {
      innerPolygonPoints: toPoints(inner),
      outerPolygonPoints: toPoints(outer),
      crossLinks: links,
    };
  }, [webNodes]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} architecture and tech spider nest`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      {/* Frosted Pitch-Black Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-[#050607]/85 backdrop-blur-xl transition-opacity"
      />

      {/* Project Spider-Nest Chamber */}
      <div className="relative z-10 w-full max-w-5xl my-auto rounded-3xl bg-[#0b0e0d]/95 border border-[#47f59c]/35 shadow-[0_32px_80px_-12px_rgba(0,0,0,0.98),0_0_50px_-12px_rgba(71,245,156,0.28),inset_0_1px_0_0_rgba(255,255,255,0.12)] overflow-hidden">
        {/* Top Specular Mint Rim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#47f59c]/70 to-transparent"
        />

        {/* Modal Header */}
        <div className="p-4 sm:p-6 border-b border-white/[0.07]">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3 sm:gap-3.5 min-w-0">
              <div
                style={{ clipPath: HEX_CLIP }}
                className="flex items-center justify-center w-10 h-11 sm:w-11 sm:h-12 p-[1.5px] bg-gradient-to-b from-[#47f59c] to-[#10b981] shrink-0 mt-0.5"
              >
                <div
                  style={{ clipPath: HEX_CLIP }}
                  className="flex items-center justify-center w-full h-full bg-[#090d0b] text-[#47f59c]"
                >
                  <Layers className="w-5 h-5" />
                </div>
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-widest uppercase text-[#47f59c]">
                    {project.category}
                  </span>

                  {project.featured && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider rounded-full bg-[#47f59c]/15 text-[#7efcc0] border border-[#47f59c]/35 shadow-[0_0_16px_-4px_rgba(71,245,156,0.5)]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#47f59c] animate-pulse" />
                      Core System
                    </span>
                  )}

                  {canPlayVideo && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider rounded-full bg-white/[0.05] text-zinc-200 border border-white/[0.12]">
                      <Film className="w-3 h-3 text-[#47f59c]" />
                      Video Walkthrough
                    </span>
                  )}
                </div>

                <h3 className="text-lg sm:text-2xl font-bold tracking-tight text-white mt-1">
                  {project.title}
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project spider nest"
              className="shrink-0 p-2 rounded-full text-zinc-400 bg-white/[0.04] border border-white/[0.08] hover:text-[#47f59c] hover:border-[#47f59c]/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#47f59c]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Full-Width System Brief & Action Controls Banner */}
          {(project.summary || project.repoUrl || project.liveUrl) && (
            <div className="relative mt-4 rounded-xl bg-gradient-to-r from-[#0f2419]/85 via-[#0c1411]/90 to-[#090c0b]/90 border border-[#47f59c]/25 border-l-2 border-l-[#47f59c] px-3.5 py-3 sm:px-4 sm:py-3.5 shadow-[0_10px_28px_-10px_rgba(71,245,156,0.22),inset_0_1px_0_0_rgba(255,255,255,0.08)] overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-[#47f59c]/65 via-[#7efcc0]/25 to-transparent"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1.5 right-1.5 w-2 h-2 border-b border-r border-[#47f59c]/55"
              />

              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
                {project.summary && (
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3 min-w-0">
                    <span className="inline-flex items-center gap-1.5 self-start sm:self-auto shrink-0 px-2 py-0.5 rounded-md font-mono text-[9px] sm:text-[10px] font-semibold tracking-[0.16em] uppercase bg-[#47f59c]/12 text-[#47f59c] border border-[#47f59c]/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#47f59c] shadow-[0_0_6px_#47f59c]" />
                      System Brief
                    </span>

                    <p className="text-xs sm:text-[14px] font-normal tracking-[-0.01em] leading-relaxed text-zinc-100">
                      {project.summary}
                    </p>
                  </div>
                )}

                {(project.repoUrl || project.liveUrl) && (
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-zinc-200 bg-white/[0.04] border border-white/[0.12] rounded-full hover:text-white hover:border-[#47f59c]/45 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#47f59c]"
                      >
                        <GitHubIcon className="w-3.5 h-3.5 text-[#47f59c]" />
                        <span>Source Code</span>
                      </a>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-zinc-950 bg-[#47f59c] rounded-full shadow-[0_0_24px_-4px_rgba(71,245,156,0.55)] hover:bg-[#5ef9ab] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#47f59c]"
                      >
                        <span>Live Deployment</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Two-Column Body: Video/Image Stage + Architecture Specs + Interactive Stack Spider-Web */}
        <div className="grid lg:grid-cols-12 gap-6 p-5 sm:p-6">
          {/* Left Column: Video Demo / Screenshot Switcher & System Architecture */}
          <div className="lg:col-span-6 flex flex-col space-y-4">
            {(canPlayVideo || project.image) && (
              <div>
                {/* Media Mode Switcher Bar (Shown when both Video & Screenshot exist) */}
                {canPlayVideo && project.image && (
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div
                      role="group"
                      aria-label="Select project media view"
                      className="inline-flex items-center gap-1 p-1 rounded-full bg-[#060807] border border-white/[0.09]"
                    >
                      <button
                        type="button"
                        aria-pressed={activeMediaMode === "video"}
                        onClick={() =>
                          setMediaModeState({
                            forIndex: activeIndex,
                            mode: "video",
                          })
                        }
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[10px] font-semibold uppercase tracking-wider transition-colors ${
                          activeMediaMode === "video"
                            ? "bg-[#47f59c] text-zinc-950"
                            : "text-zinc-400 hover:text-white"
                        }`}
                      >
                        <Film className="w-3 h-3" />
                        <span>Video Demo</span>
                      </button>

                      <button
                        type="button"
                        aria-pressed={activeMediaMode === "image"}
                        onClick={() =>
                          setMediaModeState({
                            forIndex: activeIndex,
                            mode: "image",
                          })
                        }
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[10px] font-semibold uppercase tracking-wider transition-colors ${
                          activeMediaMode === "image"
                            ? "bg-[#47f59c] text-zinc-950"
                            : "text-zinc-400 hover:text-white"
                        }`}
                      >
                        <ImageIcon className="w-3 h-3" />
                        <span>Screenshot</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setZoomedIndex(activeIndex)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[10px] font-medium text-zinc-300 bg-white/[0.04] border border-white/[0.1] hover:text-[#47f59c] hover:border-[#47f59c]/40 transition-colors"
                    >
                      <Maximize2 className="w-3 h-3 text-[#47f59c]" />
                      <span>Fullscreen</span>
                    </button>
                  </div>
                )}

                {/* Main Media Chamber */}
                <div className="relative rounded-2xl overflow-hidden bg-[#060807] border border-[#47f59c]/25 shadow-[inset_0_0_24px_rgba(71,245,156,0.05)]">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2 left-2 z-20 w-2.5 h-2.5 border-t border-l border-[#47f59c]/80"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-2 right-2 z-20 w-2.5 h-2.5 border-b border-r border-[#47f59c]/80"
                  />

                  {activeMediaMode === "video" && canPlayVideo ? (
                    <div className="relative w-full aspect-[16/9] bg-black">
                      <video
                        key={project.video}
                        src={project.video}
                        poster={project.image}
                        controls
                        autoPlay
                        playsInline
                        preload="metadata"
                        onError={() => setFailedVideoIndex(activeIndex)}
                        className="w-full h-full object-contain bg-black"
                      />
                    </div>
                  ) : !hasImageError && project.image ? (
                    <button
                      type="button"
                      onClick={() => setZoomedIndex(activeIndex)}
                      aria-label={`Expand ${project.title} preview image`}
                      className="group/img relative block w-full aspect-[16/9] overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#47f59c]"
                    >
                      <img
                        src={project.image}
                        alt={`${project.title} preview`}
                        width="1600"
                        height="900"
                        loading="lazy"
                        decoding="async"
                        onError={() => setFailedImageIndex(activeIndex)}
                        className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/img:scale-[1.03]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060807]/80 via-transparent to-transparent opacity-70 group-hover/img:opacity-90 transition-opacity"
                      />
                      <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[10px] font-medium text-zinc-100 bg-[#0b0e0d]/90 border border-[#47f59c]/40 backdrop-blur-md group-hover/img:text-[#47f59c] transition-colors">
                        <Maximize2 className="w-3 h-3 text-[#47f59c]" />
                        <span>Expand View</span>
                      </span>
                    </button>
                  ) : (
                    <div className="flex flex-col items-center justify-center w-full h-36 px-4 text-center bg-[radial-gradient(rgba(71,245,156,0.1)_1px,transparent_1px)] [background-size:16px_16px]">
                      <ImageOff className="w-5 h-5 text-[#47f59c]/70 mb-1.5" />
                      <span className="font-mono text-[11px] font-semibold text-zinc-300">
                        Visual Preview Pending
                      </span>
                      <span className="font-mono text-[10px] text-zinc-500 mt-0.5 truncate max-w-full">
                        Path: {project.video || project.image}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {project.architecture?.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#47f59c] shadow-[0_0_8px_#47f59c]" />
                  <h4 className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#47f59c]">
                    System Architecture
                  </h4>
                </div>

                <ul className="space-y-2">
                  {project.architecture.map((point, idx) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white/[0.025] border border-white/[0.06] text-xs sm:text-[13px] leading-relaxed text-zinc-300"
                    >
                      <span className="shrink-0 mt-0.5 font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#47f59c]/10 text-[#47f59c] border border-[#47f59c]/25">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right Column: Interactive Tech-Stack Spider-Nest Canvas */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-zinc-400">
                Tech Stack Constellation
              </span>
              <span className="font-mono text-[10px] text-[#47f59c] shrink-0">
                Hover to trace node connections
              </span>
            </div>

            <div className="relative w-full min-h-[20rem] sm:min-h-[24rem] flex-1 rounded-2xl bg-[#060807] border border-[#47f59c]/20 shadow-[inset_0_0_40px_rgba(71,245,156,0.06)] overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full bg-[#47f59c]/[0.15] blur-2xl"
              />

              <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 w-full h-full"
              >
                <ellipse
                  cx="50"
                  cy="50"
                  rx="14"
                  ry="14"
                  fill="none"
                  stroke="rgba(71, 245, 156, 0.16)"
                  strokeWidth="0.35"
                  strokeDasharray="1.5 1.5"
                />
                <ellipse
                  cx="50"
                  cy="50"
                  rx="29"
                  ry="29"
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.08)"
                  strokeWidth="0.35"
                />

                {innerPolygonPoints && (
                  <polygon
                    points={innerPolygonPoints}
                    fill="rgba(71, 245, 156, 0.035)"
                    stroke="rgba(71, 245, 156, 0.3)"
                    strokeWidth="0.4"
                  />
                )}
                {outerPolygonPoints && (
                  <polygon
                    points={outerPolygonPoints}
                    fill="none"
                    stroke="rgba(71, 245, 156, 0.22)"
                    strokeWidth="0.38"
                    strokeDasharray="2 1.2"
                  />
                )}

                {crossLinks.map((link) => {
                  const isLit =
                    hoveredNode === link.from.index ||
                    hoveredNode === link.to.index;
                  return (
                    <line
                      key={link.key}
                      x1={link.from.x}
                      y1={link.from.y}
                      x2={link.to.x}
                      y2={link.to.y}
                      stroke={
                        isLit
                          ? "rgba(71, 245, 156, 0.75)"
                          : "rgba(255, 255, 255, 0.11)"
                      }
                      strokeWidth={isLit ? "0.55" : "0.32"}
                      className="transition-all duration-300"
                    />
                  );
                })}

                {webNodes.map((node) => {
                  const isLit = hoveredNode === node.index;
                  return (
                    <line
                      key={`spoke-${node.label}`}
                      x1="50"
                      y1="50"
                      x2={node.x}
                      y2={node.y}
                      stroke={
                        isLit
                          ? "#47f59c"
                          : node.isInner
                            ? "rgba(71, 245, 156, 0.48)"
                            : "rgba(71, 245, 156, 0.28)"
                      }
                      strokeWidth={isLit ? "0.75" : "0.42"}
                      className="transition-all duration-300"
                    />
                  );
                })}
              </svg>

              {/* Central Project Core Hub */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-11 h-11 rounded-full bg-[#0b120e] border border-[#47f59c]/65 text-[#47f59c] shadow-[0_0_28px_rgba(71,245,156,0.55),inset_0_1px_0_rgba(255,255,255,0.25)]"
              >
                <span className="absolute inset-0 rounded-full border border-[#47f59c]/40 animate-ping opacity-40 motion-reduce:hidden" />
                <Network className="w-4 h-4 relative z-10" />
              </div>

              {/* Stack Vertex Nodes on Every Point of the Nest */}
              {webNodes.map((node) => {
                const isLit = hoveredNode === node.index;
                return (
                  <button
                    key={node.label}
                    type="button"
                    style={{
                      left: `${node.x}%`,
                      top: `${node.y}%`,
                    }}
                    onMouseEnter={() =>
                      setHoverState({ forIndex: activeIndex, node: node.index })
                    }
                    onMouseLeave={() =>
                      setHoverState({ forIndex: activeIndex, node: null })
                    }
                    onFocus={() =>
                      setHoverState({ forIndex: activeIndex, node: node.index })
                    }
                    onBlur={() =>
                      setHoverState({ forIndex: activeIndex, node: null })
                    }
                    className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 flex items-center gap-1.5 max-w-[148px] sm:max-w-[175px] px-2.5 py-1.5 rounded-full font-mono text-[10px] sm:text-[11px] font-medium border backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#47f59c] ${
                      isLit
                        ? "z-30 scale-105 bg-[#0f2419]/95 text-white border-[#47f59c] shadow-[0_0_22px_rgba(71,245,156,0.6),inset_0_1px_0_rgba(255,255,255,0.3)]"
                        : node.isInner
                          ? "bg-[#121619]/95 text-zinc-100 border-[#47f59c]/40 shadow-[0_8px_20px_rgba(0,0,0,0.85)] hover:border-[#47f59c]"
                          : "bg-[#111316]/90 text-zinc-200 border-white/[0.15] shadow-[0_8px_20px_rgba(0,0,0,0.85)] hover:border-[#47f59c]/70"
                    }`}
                  >
                    <span
                      className={`flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isLit
                          ? "text-[#7efcc0] scale-110 drop-shadow-[0_0_6px_rgba(71,245,156,0.75)]"
                          : "text-[#47f59c]"
                      }`}
                    >
                      <TechNodeIcon
                        label={node.label}
                        className="w-3.5 h-3.5"
                      />
                    </span>
                    <span className="truncate">{node.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer: Quick Orbit Project Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 bg-white/[0.02] border-t border-white/[0.07]">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() =>
                onSelectIndex?.(
                  (activeIndex - 1 + projects.length) % projects.length
                )
              }
              aria-label="Previous project"
              className="p-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-zinc-300 hover:text-[#47f59c] hover:border-[#47f59c]/40 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                onSelectIndex?.((activeIndex + 1) % projects.length)
              }
              aria-label="Next project"
              className="p-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-zinc-300 hover:text-[#47f59c] hover:border-[#47f59c]/40 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <span className="ml-2 hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
              <Sparkles className="w-3 h-3 text-[#47f59c]" />
              Use ← / → keys to cycle shipped builds
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {projects.map((item, idx) => (
              <button
                key={item.id || item.title}
                type="button"
                onClick={() => onSelectIndex?.(idx)}
                className={`px-2.5 py-1 rounded-full font-mono text-[11px] transition-all ${
                  idx === activeIndex
                    ? "bg-[#47f59c] text-zinc-950 font-semibold shadow-[0_0_16px_rgba(71,245,156,0.45)]"
                    : "bg-white/[0.04] text-zinc-400 border border-white/[0.08] hover:text-white"
                }`}
              >
                {String(idx + 1).padStart(2, "0")}
              </button>
            ))}
          </div>
        </div>

        {/* Fullscreen Lightbox Overlay (Supports Both Video Demo & Static Image) */}
        {isMediaZoomed && (canPlayVideo || (project.image && !hasImageError)) && (
          <div
            onClick={() => setZoomedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#050607]/95 backdrop-blur-2xl"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full rounded-2xl overflow-hidden border border-[#47f59c]/40 bg-[#0b0e0d] shadow-[0_0_60px_rgba(0,0,0,0.95)]"
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.08]">
                <span className="font-mono text-xs font-semibold text-white truncate">
                  {project.title}
                  {activeMediaMode === "video" && canPlayVideo
                    ? " — Demo Walkthrough"
                    : ""}
                </span>
                <button
                  type="button"
                  onClick={() => setZoomedIndex(null)}
                  aria-label="Close expanded preview"
                  className="p-1.5 rounded-full text-zinc-400 bg-white/[0.05] hover:text-[#47f59c] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {activeMediaMode === "video" && canPlayVideo ? (
                <video
                  key={`zoom-${project.video}`}
                  src={project.video}
                  poster={project.image}
                  controls
                  autoPlay
                  playsInline
                  className="w-full max-h-[80vh] object-contain bg-[#060708]"
                />
              ) : (
                <img
                  src={project.image}
                  alt={`${project.title} full preview`}
                  width="1600"
                  height="900"
                  loading="lazy"
                  decoding="async"
                  className="w-full max-h-[80vh] object-contain bg-[#060708]"
                />
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}