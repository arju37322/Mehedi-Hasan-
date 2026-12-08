import { useEffect, useRef } from 'react';

export type MarqueeEntry =
  | { kind: 'text'; label: string }
  | { kind: 'logo'; id: string; name: string; logo_url: string };

interface MarqueeStripProps {
  entries: MarqueeEntry[];
  speedPct: number;
  logoHeight?: number;
  tintPurple?: boolean;
  className?: string;
}

const BASE_PX_PER_SEC = 34;

export function MarqueeStrip({
  entries,
  speedPct,
  logoHeight = 30,
  tintPurple = false,
  className = '',
}: MarqueeStripProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const firstHalfRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const speedRef = useRef(speedPct);
  const hoveredRef = useRef(false);
  const halfWidthRef = useRef(0);

  speedRef.current = Math.min(300, Math.max(0, Number.isFinite(speedPct) ? speedPct : 100));

  useEffect(() => {
    const measure = () => {
      if (firstHalfRef.current) {
        halfWidthRef.current = firstHalfRef.current.offsetWidth;
      }
    };
    measure();

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && firstHalfRef.current) {
      ro = new ResizeObserver(measure);
      ro.observe(firstHalfRef.current);
    }
    window.addEventListener('resize', measure);
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [entries.length, logoHeight]);

  useEffect(() => {
    if (entries.length === 0) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      const halfWidth = halfWidthRef.current || firstHalfRef.current?.offsetWidth || 0;
      halfWidthRef.current = halfWidth;

      if (!hoveredRef.current && speedRef.current > 0 && halfWidth > 0) {
        const pxPerSec = (BASE_PX_PER_SEC * speedRef.current) / 100;
        offsetRef.current += pxPerSec * dt;
        if (offsetRef.current >= halfWidth) {
          offsetRef.current = offsetRef.current % halfWidth;
        }
        if (trackRef.current) {
          trackRef.current.style.transform = `translate3d(${-offsetRef.current.toFixed(3)}px, 0, 0)`;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [entries.length]);

  if (entries.length === 0) return null;

  const renderHalf = (keyPrefix: string) =>
    entries.map((entry, idx) => (
      <div
        key={`${keyPrefix}-${idx}`}
        className="flex items-center gap-12 sm:gap-16 shrink-0 text-sm font-medium text-[#6d3299]"
      >
        {entry.kind === 'logo' ? (
          <img
            src={entry.logo_url}
            alt={entry.name}
            title={entry.name}
            style={{ height: `${logoHeight}px` }}
            className={`w-auto max-w-[150px] object-contain shrink-0 transition-opacity duration-200 ${
              tintPurple ? 'brightness-0 opacity-75 hover:opacity-100' : 'opacity-90 hover:opacity-100'
            }`}
            referrerPolicy="no-referrer"
          />
        ) : (
          <span className="whitespace-nowrap">{entry.label}</span>
        )}
        <span className="text-[#9400d4]" aria-hidden="true">
          ·
        </span>
      </div>
    ));

  return (
    <div
      className={`w-full overflow-hidden hpm-mask ${className}`}
      onMouseEnter={() => {
        hoveredRef.current = true;
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
      }}
    >
      <div ref={trackRef} className="marquee-inner py-1.5 items-center">
        <div ref={firstHalfRef} className="flex items-center gap-12 sm:gap-16 pr-12 sm:pr-16 shrink-0">
          {renderHalf('a')}
        </div>
        <div className="flex items-center gap-12 sm:gap-16 pr-12 sm:pr-16 shrink-0" aria-hidden="true">
          {renderHalf('b')}
        </div>
      </div>
    </div>
  );
}
