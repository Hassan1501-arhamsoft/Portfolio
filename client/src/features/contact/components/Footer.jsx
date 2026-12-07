import { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Send,
  Terminal,
} from 'lucide-react';
import {
  GitHubIcon,
  LinkedInIcon,
} from '../../../shared/components/SocialIcons';
import { BRAND, NAV_ITEMS, SOCIAL_LINKS } from '../../navigation/data/nav.data';
import { ParticleCanvas } from '../../../shared/components/ParticleCanvas';

const HEX_CLIP =
  'polygon(50% 0%, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%)';

const CONTACT_EMAIL = 'hassan427726@gmail.com';
const RING_RADIUS = 19;
const RING_CIRCUMFERENCE = +(2 * Math.PI * RING_RADIUS).toFixed(2);

function SocialFooterIcon({ id, className = 'w-4 h-4' }) {
  if (id === 'github') return <GitHubIcon className={className} />;
  if (id === 'linkedin') return <LinkedInIcon className={className} />;
  return null;
}

function formatLocalTime() {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Karachi',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return 'PKT UTC+5';
  }
}

export function Footer() {
  const deckRef = useRef(null);
  const progressCircleRef = useRef(null);
  const percentTextRef = useRef(null);

  const [showScrollTop, setShowScrollTop] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [localTime, setLocalTime] = useState(formatLocalTime);
  const currentYear = new Date().getFullYear();

  // Live PKT telemetry clock (updates every 30s)
  useEffect(() => {
    const timer = window.setInterval(() => {
      setLocalTime(formatLocalTime());
    }, 30000);
    return () => window.clearInterval(timer);
  }, []);

  // Zero-rerender scroll progress ring & visibility toggle
  useEffect(() => {
    let ticking = false;

    const updateScrollTelemetry = () => {
      const scrollTop = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;

      if (progressCircleRef.current) {
        const offset = RING_CIRCUMFERENCE * (1 - ratio);
        progressCircleRef.current.style.strokeDashoffset = offset.toFixed(2);
      }

      if (percentTextRef.current) {
        percentTextRef.current.textContent = `${String(
          Math.round(ratio * 100)
        ).padStart(2, '0')}%`;
      }

      setShowScrollTop((prev) => {
        const next = scrollTop > 280;
        return prev === next ? prev : next;
      });

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScrollTelemetry);
      }
    };

    updateScrollTelemetry();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleMouseMove = (e) => {
    const deck = deckRef.current;
    if (!deck) return;
    const rect = deck.getBoundingClientRect();
    deck.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    deck.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const handleScrollTop = () => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  return (
    <>
      <footer className="relative overflow-hidden bg-[#060708] border-t border-white/[0.07]">
        {/* Ambient Constellation Layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_90%_80%_at_50%_45%,#000_55%,transparent_100%)]"
        >
          <ParticleCanvas linkDistance={140} mouseRadius={200} />
        </div>

        {/* Top Mint Specular Horizon Beam */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#47f59c]/55 to-transparent"
        />

        {/* Bottom Upward Electric-Mint Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 left-1/2 -translate-x-1/2 w-[48rem] h-[18rem] rounded-full bg-[radial-gradient(circle,rgba(71,245,156,0.1)_0%,rgba(16,185,129,0.02)_50%,transparent_75%)] blur-3xl"
        />

        {/* Radial-Masked Mint Micro-Dot Matrix */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(71,245,156,0.12)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_80%_75%_at_50%_60%,#000_30%,transparent_100%)]"
        />

        <div className="relative z-10 max-w-6xl px-4 sm:px-6 pt-14 pb-28 sm:py-16 mx-auto">
          {/* Main Obsidian-Mint Command Deck */}
          <div
            ref={deckRef}
            onMouseMove={handleMouseMove}
            className="group relative p-5 sm:p-8 rounded-3xl bg-[#0b0e0d]/92 backdrop-blur-2xl border border-white/[0.09] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.95),inset_0_1px_0_0_rgba(255,255,255,0.09)] overflow-hidden"
          >
            {/* Top Inner Specular Highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-14 top-0 h-px bg-gradient-to-r from-transparent via-[#47f59c]/55 to-transparent"
            />

            {/* 4-Corner Aerospace HUD Brackets */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-3 left-3 w-3.5 h-3.5 border-t-2 border-l-2 border-[#47f59c]/60 rounded-tl-sm"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-3 right-3 w-3.5 h-3.5 border-t-2 border-r-2 border-[#47f59c]/30 rounded-tr-sm"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 left-3 w-3.5 h-3.5 border-b-2 border-l-2 border-[#47f59c]/30 rounded-bl-sm"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 right-3 w-3.5 h-3.5 border-b-2 border-r-2 border-[#47f59c]/60 rounded-br-sm"
            />

            {/* Cursor-Tracking Mint Spotlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:hidden"
              style={{
                background:
                  'radial-gradient(480px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(71, 245, 156, 0.09), transparent 50%)',
              }}
            />

            {/* Tier 1: Brand Core Hub + Direct Action Console */}
            <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              {/* Brand Identity */}
              <div className="flex items-center gap-4 min-w-0">
                <div className="relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 shrink-0">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full border border-dashed border-[#47f59c]/45 animate-[spin_20s_linear_infinite] motion-reduce:animate-none"
                  />
                  <div
                    style={{ clipPath: HEX_CLIP }}
                    className="flex items-center justify-center w-10 h-11 sm:w-11 sm:h-12 p-[1.5px] bg-gradient-to-b from-[#47f59c] to-[#10b981] shadow-[0_0_24px_rgba(71,245,156,0.35)]"
                  >
                    <span
                      style={{ clipPath: HEX_CLIP }}
                      className="flex items-center justify-center w-full h-full bg-[#090d0b] font-mono text-sm font-bold tracking-wider text-[#47f59c] overflow-hidden"
                    >
                      {BRAND.avatarUrl && !avatarError ? (
                        <img
                          src={BRAND.avatarUrl}
                          alt={BRAND.name}
                          onError={() => setAvatarError(true)}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        BRAND.monogram
                      )}
                    </span>
                  </div>
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-base sm:text-lg font-bold tracking-tight text-white">
                      {BRAND.name}
                    </p>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-mono text-[9px] font-semibold tracking-widest uppercase bg-[#47f59c]/12 text-[#47f59c] border border-[#47f59c]/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#47f59c] animate-pulse shadow-[0_0_8px_#47f59c]" />
                      System Online
                    </span>
                  </div>
                  <p className="mt-1 text-xs sm:text-sm text-zinc-400 line-clamp-2">
                    {BRAND.tagline}
                  </p>
                </div>
              </div>

              {/* Direct Uplink Actions (Copy Email + Start a Build) */}
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  data-cursor-label={copiedEmail ? 'COPIED' : 'COPY'}
                  aria-label={`Copy email address ${CONTACT_EMAIL}`}
                  className="group/email inline-flex items-center gap-2 px-3.5 py-2 rounded-full font-mono text-xs text-zinc-200 bg-[#070908]/95 border border-white/[0.1] hover:text-white hover:bg-[#0f2419]/85 hover:border-[#47f59c]/50 hover:shadow-[0_0_20px_-6px_rgba(71,245,156,0.45)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#47f59c]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#47f59c]" />
                      <span className="text-[#47f59c] font-semibold">
                        Copied to Clipboard
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#47f59c]" />
                      <span className="truncate max-w-[200px] sm:max-w-none">
                        {CONTACT_EMAIL}
                      </span>
                    </>
                  )}
                </button>

                <a
                  href="#contact"
                  data-cursor-label="DISPATCH"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-mono text-xs font-semibold text-zinc-950 bg-[#47f59c] shadow-[0_0_24px_-4px_rgba(71,245,156,0.55)] hover:bg-[#5ef9ab] hover:shadow-[0_0_28px_-2px_rgba(71,245,156,0.8)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#47f59c]"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Initiate Build</span>
                </a>
              </div>
            </div>

            {/* Tier 2: Tethered Orbital Waypoint Bus */}
            <div className="relative z-10 mt-6 pt-6 border-t border-white/[0.07]">
              <nav aria-label="Footer navigation" className="relative">
                {/* Horizontal Circuit Bus Line (Desktop) */}
                <div
                  aria-hidden="true"
                  className="hidden md:block pointer-events-none absolute inset-x-4 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-[#47f59c]/25 via-[#47f59c]/15 to-transparent"
                />

                <ul className="relative z-10 flex flex-wrap items-center gap-2">
                  {NAV_ITEMS.map((item, idx) => (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        data-cursor-label="JUMP"
                        className="group/link inline-flex items-center gap-2 px-3 py-1.5 rounded-full font-mono text-xs text-zinc-300 bg-[#070908]/95 border border-white/[0.09] hover:text-white hover:border-[#47f59c]/50 hover:shadow-[0_0_16px_-4px_rgba(71,245,156,0.45)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#47f59c]"
                      >
                        <span className="text-[10px] text-[#47f59c]/75 group-hover/link:text-[#47f59c]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="w-1 h-1 rounded-full bg-zinc-600 group-hover/link:bg-[#47f59c] group-hover/link:shadow-[0_0_8px_#47f59c] transition-all" />
                        <span>{item.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>

          {/* Bottom Telemetry & External Uplinks Bar */}
          <div className="flex flex-col gap-4 pt-7 mt-7 border-t border-white/[0.06] md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs text-zinc-500">
              <span>
                © {currentYear}{' '}
                <strong className="font-semibold text-zinc-300">
                  {BRAND.name}
                </strong>
              </span>
              <span className="text-zinc-700">·</span>
              <span className="inline-flex items-center gap-1.5 text-zinc-400">
                <Terminal className="w-3.5 h-3.5 text-[#47f59c]" />
                <span>MERN · RAG · REAL-TIME</span>
              </span>
              <span className="text-zinc-700">·</span>
              <span className="inline-flex items-center gap-1.5 text-zinc-400">
                <Clock className="w-3.5 h-3.5 text-[#47f59c]" />
                <span>LHE {localTime}</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-label="OPEN ↗"
                  aria-label={social.label}
                  className="group/social inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono text-xs text-zinc-300 bg-white/[0.03] border border-white/[0.09] hover:text-white hover:bg-[#0f2419]/80 hover:border-[#47f59c]/45 hover:shadow-[0_0_18px_-6px_rgba(71,245,156,0.45)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#47f59c]"
                >
                  <span className="text-[#47f59c]">
                    <SocialFooterIcon id={social.id} className="w-3.5 h-3.5" />
                  </span>
                  <span>{social.label}</span>
                  <ArrowUpRight className="w-3 h-3 text-zinc-500 group-hover/social:text-[#47f59c] group-hover/social:translate-x-0.5 group-hover/social:-translate-y-0.5 transition-transform" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Advanced Scroll-Progress HUD Thruster Dock */}
      <button
        type="button"
        onClick={handleScrollTop}
        tabIndex={showScrollTop ? 0 : -1}
        data-cursor-label="ASCEND"
        aria-label="Scroll smoothly back to top"
        title="Return to top"
        className={`group/top fixed bottom-5 right-4 sm:bottom-8 sm:right-8 z-40 flex items-center gap-2.5 p-1.5 sm:pr-3.5 rounded-full bg-[#090d0b]/92 backdrop-blur-2xl border border-[#47f59c]/35 shadow-[0_14px_34px_rgba(0,0,0,0.9),0_0_26px_-6px_rgba(71,245,156,0.45),inset_0_1px_0_rgba(255,255,255,0.12)] hover:border-[#47f59c] hover:shadow-[0_16px_38px_rgba(0,0,0,0.95),0_0_32px_-2px_rgba(71,245,156,0.75)] transition-all duration-300 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#47f59c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060708] ${
          showScrollTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-5 pointer-events-none'
        }`}
      >
        {/* Radial SVG Scroll-Progress Ring + Hexagonal Thruster Core */}
        <span className="relative flex items-center justify-center w-10 h-10 shrink-0">
          <svg
            aria-hidden="true"
            viewBox="0 0 44 44"
            className="w-full h-full -rotate-90 overflow-visible"
          >
            {/* Dim Orbital Track */}
            <circle
              cx="22"
              cy="22"
              r={RING_RADIUS}
              fill="none"
              stroke="rgba(71, 245, 156, 0.16)"
              strokeWidth="2"
            />
            {/* Live Mint Scroll Progress Arc */}
            <circle
              ref={progressCircleRef}
              cx="22"
              cy="22"
              r={RING_RADIUS}
              fill="none"
              stroke="#47f59c"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={RING_CIRCUMFERENCE}
              className="drop-shadow-[0_0_6px_rgba(71,245,156,0.85)]"
            />
          </svg>

          {/* Inner Hexagonal Thruster Core */}
          <span
            style={{ clipPath: HEX_CLIP }}
            className="absolute flex items-center justify-center w-6 h-7 bg-[#0f2419] text-[#47f59c] group-hover/top:bg-[#47f59c] group-hover/top:text-zinc-950 transition-colors duration-200"
          >
            <ArrowUp className="w-3.5 h-3.5 stroke-[2.5] transition-transform duration-200 group-hover/top:-translate-y-0.5" />
          </span>
        </span>

        {/* Telemetry Readout (Desktop / Tablet) */}
        <span className="hidden sm:flex flex-col items-start text-left leading-none font-mono">
          <span className="text-[9px] font-semibold tracking-[0.18em] uppercase text-zinc-400 group-hover/top:text-[#7efcc0] transition-colors">
            Ascend
          </span>
          <span
            ref={percentTextRef}
            className="mt-0.5 text-[11px] font-bold tracking-wider text-[#47f59c]"
          >
            00%
          </span>
        </span>
      </button>
    </>
  );
}