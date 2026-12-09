import { useEffect, useId, useRef } from 'react';
import { useSettings } from '@/src/context/SettingsContext';

interface HeroAmbientBackdropProps {
  variant?: 'hero' | 'header';
  speedOverride?: number;
  previewMode?: boolean;
}

export function HeroAmbientBackdrop({
  variant = 'hero',
  speedOverride,
  previewMode = false,
}: HeroAmbientBackdropProps) {
  const { settings } = useSettings();
  const uid = useId().replace(/:/g, '');

  const refTR = useRef<SVGSVGElement>(null);
  const refBR = useRef<SVGSVGElement>(null);
  const refTL = useRef<SVGSVGElement>(null);
  const refBL = useRef<SVGSVGElement>(null);

  const rawSpeed =
    speedOverride !== undefined ? String(speedOverride) : settings.hero_bg_anim_speed;
  const speedPct =
    rawSpeed !== undefined && rawSpeed !== '' && !Number.isNaN(Number(rawSpeed))
      ? Math.min(300, Math.max(0, Number(rawSpeed)))
      : 100;

  const speedRef = useRef(speedPct);
  speedRef.current = speedPct;

  const phaseRef = useRef(0);

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const applyTransforms = (t: number) => {
      const scale = previewMode ? 0.65 : 1;

      if (refTR.current) {
        const x = Math.sin(t * 0.42) * 28 * scale;
        const y = Math.cos(t * 0.31) * 26 * scale + 12 * scale;
        const rot = Math.sin(t * 0.25) * 10;
        refTR.current.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`;
      }
      if (refBR.current) {
        const x = Math.cos(t * 0.34 + 1.1) * 32 * scale;
        const y = Math.sin(t * 0.45 + 0.5) * 24 * scale;
        const rot = Math.cos(t * 0.28) * 9;
        refBR.current.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`;
      }
      if (refTL.current) {
        const x = Math.sin(t * 0.38 + 2.0) * 30 * scale;
        const y = Math.cos(t * 0.29 + 0.8) * 26 * scale;
        const rot = Math.sin(t * 0.24 + 1.0) * 11;
        refTL.current.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`;
      }
      if (refBL.current) {
        const x = Math.cos(t * 0.4 + 2.7) * 28 * scale;
        const y = Math.sin(t * 0.33 + 1.4) * 24 * scale;
        const rot = Math.cos(t * 0.26 + 0.6) * 12;
        refBL.current.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`;
      }
    };

    applyTransforms(phaseRef.current);

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (speedRef.current > 0) {
        phaseRef.current += dt * (speedRef.current / 100);
        applyTransforms(phaseRef.current);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [variant, previewMode]);

  const gridRightId = `kfGridRight-${uid}`;
  const gridLeftId = `kfGridLeft-${uid}`;

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Top-Right Architectural Diamond Signal Frame */}
      <svg
        ref={refTR}
        viewBox="0 0 280 280"
        className={`absolute will-change-transform ${
          previewMode
            ? 'top-2 right-[3%] w-[125px] sm:w-[160px] opacity-95'
            : '-top-4 right-[2%] sm:top-[4%] sm:right-[4%] w-[140px] sm:w-[220px] opacity-85 sm:opacity-100'
        } h-auto`}
      >
        <defs>
          <pattern
            id={gridRightId}
            width="18"
            height="18"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1.25" fill="#9400d4" opacity="0.28" />
          </pattern>
        </defs>
        <rect x="48" y="32" width="168" height="168" rx="18" fill={`url(#${gridRightId})`} opacity="0.65" />
        <g transform="translate(148 136) rotate(45)">
          <rect
            x="-68"
            y="-68"
            width="136"
            height="136"
            rx="16"
            fill="none"
            stroke="#9400d4"
            strokeWidth="1.5"
            strokeDasharray="6 6"
            opacity="0.34"
          />
          <rect
            x="-44"
            y="-44"
            width="88"
            height="88"
            rx="10"
            fill="#f8f2fc"
            fillOpacity="0.7"
            stroke="#3b0059"
            strokeWidth="1.35"
            opacity="0.28"
          />
        </g>
        <path
          d="M52 214 H68 M60 206 V222"
          stroke="#9400d4"
          strokeWidth="1.75"
          strokeLinecap="round"
          opacity="0.42"
        />
      </svg>

      {/* Bottom-Right Subtle Attribution Arc (outer right margin) */}
      <svg
        ref={refBR}
        viewBox="0 0 200 120"
        className={`absolute will-change-transform ${
          previewMode
            ? 'bottom-[18%] right-[3%] w-[110px] sm:w-[135px] opacity-95'
            : 'hidden md:block top-[54%] right-[4%] w-[155px]'
        } h-auto`}
      >
        <path
          d="M16 92 C58 84, 96 42, 174 22"
          fill="none"
          stroke="#9400d4"
          strokeWidth="1.65"
          strokeDasharray="4 6"
          opacity="0.38"
        />
        <rect
          x="166"
          y="14"
          width="14"
          height="14"
          rx="3"
          transform="rotate(45 173 21)"
          fill="#9400d4"
          opacity="0.36"
        />
        <rect
          x="74"
          y="58"
          width="10"
          height="10"
          rx="2"
          transform="rotate(45 79 63)"
          fill="#3b0059"
          opacity="0.3"
        />
      </svg>

      {/* Left-Margin Precision Lattice & Mini Diamond */}
      {variant === 'hero' && (
        <>
          <svg
            ref={refTL}
            viewBox="0 0 180 180"
            className={`absolute will-change-transform ${
              previewMode
                ? 'top-[8%] left-[3%] w-[100px] sm:w-[130px] opacity-95'
                : 'hidden sm:block top-[12%] left-[2%] sm:left-[3%] w-[125px] sm:w-[150px] opacity-85 sm:opacity-100'
            } h-auto`}
          >
            <defs>
              <pattern
                id={gridLeftId}
                width="16"
                height="16"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="2" cy="2" r="1.15" fill="#3b0059" opacity="0.25" />
              </pattern>
            </defs>
            <rect x="14" y="20" width="96" height="96" fill={`url(#${gridLeftId})`} opacity="0.65" />
            <g transform="translate(88 94) rotate(45)">
              <rect
                x="-34"
                y="-34"
                width="68"
                height="68"
                rx="10"
                fill="none"
                stroke="#9400d4"
                strokeWidth="1.5"
                opacity="0.34"
              />
              <rect
                x="-16"
                y="-16"
                width="32"
                height="32"
                rx="5"
                fill="#d8b4f0"
                fillOpacity="0.34"
                stroke="#3b0059"
                strokeWidth="1.2"
                opacity="0.3"
              />
            </g>
          </svg>

          <svg
            ref={refBL}
            viewBox="0 0 120 120"
            className={`absolute will-change-transform ${
              previewMode
                ? 'bottom-[18%] left-[3%] w-[74px] sm:w-[95px] opacity-95'
                : 'bottom-[14%] left-[2%] sm:top-[56%] sm:bottom-auto sm:left-[4%] w-[84px] sm:w-[108px] opacity-80 sm:opacity-100'
            } h-auto`}
          >
            <path
              d="M24 60 H40 M32 52 V68"
              stroke="#3b0059"
              strokeWidth="1.65"
              strokeLinecap="round"
              opacity="0.34"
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
                strokeWidth="1.45"
                strokeDasharray="3 4"
                opacity="0.38"
              />
            </g>
          </svg>
        </>
      )}
    </div>
  );
}
