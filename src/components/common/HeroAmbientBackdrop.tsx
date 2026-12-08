import { useEffect, useId, useRef } from 'react';
import { useSettings } from '@/src/context/SettingsContext';

interface HeroAmbientBackdropProps {
  variant?: 'hero' | 'header';
  speedOverride?: number;
}

export function HeroAmbientBackdrop({
  variant = 'hero',
  speedOverride,
}: HeroAmbientBackdropProps) {
  const { settings } = useSettings();
  const containerRef = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/:/g, '');

  const rawSpeed =
    speedOverride !== undefined ? String(speedOverride) : settings.hero_bg_anim_speed;
  const speedPct =
    rawSpeed !== undefined && rawSpeed !== '' && !Number.isNaN(Number(rawSpeed))
      ? Math.min(300, Math.max(0, Number(rawSpeed)))
      : 100;

  const isPaused = speedPct <= 0;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const applyPlaybackRate = () => {
      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const svgs = el.querySelectorAll('svg');
      svgs.forEach((svg) => {
        if (typeof svg.getAnimations !== 'function') return;
        const animations = svg.getAnimations();
        animations.forEach((anim) => {
          if (reducedMotion || speedPct <= 0) {
            anim.pause();
          } else {
            anim.playbackRate = speedPct / 100;
            if (anim.playState === 'paused') {
              anim.play();
            }
          }
        });
      });
    };

    applyPlaybackRate();
    const rafId = requestAnimationFrame(applyPlaybackRate);
    return () => cancelAnimationFrame(rafId);
  }, [speedPct, variant]);

  const gridRightId = `kfGridRight-${uid}`;
  const gridLeftId = `kfGridLeft-${uid}`;

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Top-Right Architectural Diamond Signal Frame */}
      <svg
        viewBox="0 0 280 280"
        className="kf-motif-drift-tr absolute -top-6 right-[1%] sm:top-[2%] sm:right-[4%] w-[140px] sm:w-[225px] h-auto opacity-75 sm:opacity-100"
        style={{
          animationPlayState: isPaused ? 'paused' : 'running',
        }}
      >
        <defs>
          <pattern
            id={gridRightId}
            width="18"
            height="18"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1.2" fill="#9400d4" opacity="0.22" />
          </pattern>
        </defs>
        <rect x="48" y="32" width="168" height="168" rx="18" fill={`url(#${gridRightId})`} opacity="0.55" />
        <g transform="translate(148 136) rotate(45)">
          <rect
            x="-68"
            y="-68"
            width="136"
            height="136"
            rx="16"
            fill="none"
            stroke="#9400d4"
            strokeWidth="1.35"
            strokeDasharray="6 6"
            opacity="0.26"
          />
          <rect
            x="-44"
            y="-44"
            width="88"
            height="88"
            rx="10"
            fill="#f8f2fc"
            fillOpacity="0.65"
            stroke="#3b0059"
            strokeWidth="1.25"
            opacity="0.22"
          />
        </g>
        <path
          d="M52 214 H68 M60 206 V222"
          stroke="#9400d4"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.34"
        />
      </svg>

      {/* Bottom-Right Subtle Attribution Arc (outer right margin) */}
      <svg
        viewBox="0 0 200 120"
        className="kf-motif-drift-br hidden md:block absolute top-[54%] right-[4%] w-[155px] h-auto"
        style={{
          animationPlayState: isPaused ? 'paused' : 'running',
        }}
      >
        <path
          d="M16 92 C58 84, 96 42, 174 22"
          fill="none"
          stroke="#9400d4"
          strokeWidth="1.5"
          strokeDasharray="4 6"
          opacity="0.3"
        />
        <rect
          x="166"
          y="14"
          width="14"
          height="14"
          rx="3"
          transform="rotate(45 173 21)"
          fill="#9400d4"
          opacity="0.28"
        />
        <rect
          x="74"
          y="58"
          width="10"
          height="10"
          rx="2"
          transform="rotate(45 79 63)"
          fill="#3b0059"
          opacity="0.24"
        />
      </svg>

      {/* Left-Margin Precision Lattice & Mini Diamond */}
      {variant === 'hero' && (
        <>
          <svg
            viewBox="0 0 180 180"
            className="kf-motif-drift-tl hidden sm:block absolute top-[12%] left-[2%] sm:left-[3%] w-[125px] sm:w-[150px] h-auto opacity-75 sm:opacity-100"
            style={{
              animationPlayState: isPaused ? 'paused' : 'running',
            }}
          >
            <defs>
              <pattern
                id={gridLeftId}
                width="16"
                height="16"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="2" cy="2" r="1.1" fill="#3b0059" opacity="0.2" />
              </pattern>
            </defs>
            <rect x="14" y="20" width="96" height="96" fill={`url(#${gridLeftId})`} opacity="0.6" />
            <g transform="translate(88 94) rotate(45)">
              <rect
                x="-34"
                y="-34"
                width="68"
                height="68"
                rx="10"
                fill="none"
                stroke="#9400d4"
                strokeWidth="1.35"
                opacity="0.26"
              />
              <rect
                x="-16"
                y="-16"
                width="32"
                height="32"
                rx="5"
                fill="#d8b4f0"
                fillOpacity="0.26"
                stroke="#3b0059"
                strokeWidth="1.1"
                opacity="0.24"
              />
            </g>
          </svg>

          <svg
            viewBox="0 0 120 120"
            className="kf-motif-drift-bl absolute bottom-[12%] left-[1%] sm:top-[56%] sm:bottom-auto sm:left-[4%] w-[82px] sm:w-[105px] h-auto opacity-70 sm:opacity-100"
            style={{
              animationPlayState: isPaused ? 'paused' : 'running',
            }}
          >
            <path
              d="M24 60 H40 M32 52 V68"
              stroke="#3b0059"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.26"
            />
            <g transform="translate(76 62) rotate(45)">
              <rect
                x="-18"
                y="-18"
                width="36"
                height="36"
                rx="6"
                fill="none"
                stroke="#9400d4"
                strokeWidth="1.3"
                strokeDasharray="3 4"
                opacity="0.3"
              />
            </g>
          </svg>
        </>
      )}
    </div>
  );
}
