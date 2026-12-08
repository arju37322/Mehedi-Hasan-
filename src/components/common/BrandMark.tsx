import { useEffect, useState } from 'react';
import { getLogoMaskUrl } from '@/src/lib/logoProcessor';

const DEFAULT_LOGO = '/assets/aistudio/Mehedi_Hasan_Logo_c2de9ed7.png';

interface BrandMarkProps {
  brandName?: string;
  logoUrl?: string;
  variant?: 'header' | 'footer';
  size?: 'sm' | 'md' | 'lg';
  heightPx?: number;
  logoScalePct?: number;
  logoGapPx?: number;
  logoOffsetY?: number;
  displayMode?: 'unified' | 'image_only';
  colorMode?: 'theme' | 'original';
}

export function BrandMark({
  brandName = 'Mehedi Arju',
  logoUrl,
  variant = 'header',
  size = 'md',
  heightPx,
  logoScalePct = 100,
  logoGapPx,
  logoOffsetY = 0,
  displayMode = 'unified',
  colorMode = 'theme',
}: BrandMarkProps) {
  const effectiveLogo =
    !logoUrl || logoUrl === '/my-pic-website.png' ? DEFAULT_LOGO : logoUrl;

  const [maskData, setMaskData] = useState<{ url: string; aspect: number }>({
    url: '',
    aspect: 1,
  });

  useEffect(() => {
    let cancelled = false;

    const loadDimensions = (src: string): Promise<number> =>
      new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          if (img.naturalWidth > 0 && img.naturalHeight > 0) {
            resolve(img.naturalWidth / img.naturalHeight);
          } else {
            resolve(1);
          }
        };
        img.onerror = () => resolve(1);
        img.src = src;
      });

    Promise.all([getLogoMaskUrl(effectiveLogo), loadDimensions(effectiveLogo)]).then(
      ([processedUrl, aspect]) => {
        if (!cancelled) {
          setMaskData({ url: processedUrl, aspect });
        }
      }
    );

    return () => {
      cancelled = true;
    };
  }, [effectiveLogo]);

  const fallbackHeight = size === 'lg' ? 42 : size === 'sm' ? 28 : 34;
  const resolvedHeight = Math.min(120, Math.max(18, Number(heightPx) || fallbackHeight));
  const clampedScalePct = Math.min(200, Math.max(50, Number(logoScalePct) || 100));
  const graphicHeight = Math.max(12, Math.round(resolvedHeight * (clampedScalePct / 100)));
  const computedWidth = Math.max(
    graphicHeight,
    Math.round(graphicHeight * (maskData.aspect || 1))
  );

  // Match all page headline color (#3b0059) on header, white on dark purple footer
  const colorClass = variant === 'footer' ? 'text-white' : 'text-[#3b0059]';

  const defaultGapPx = Math.max(6, Math.round(resolvedHeight * 0.24));
  const resolvedGapPx =
    logoGapPx !== undefined && !Number.isNaN(Number(logoGapPx))
      ? Math.min(32, Math.max(-12, Number(logoGapPx)))
      : defaultGapPx;
  const resolvedOffsetY =
    logoOffsetY !== undefined && !Number.isNaN(Number(logoOffsetY))
      ? Math.min(16, Math.max(-16, Number(logoOffsetY)))
      : 0;

  const textFontSizePx = Math.max(14, Math.round(resolvedHeight * 0.78));

  const renderGraphicMark = () => {
    if (colorMode === 'original') {
      return (
        <img
          src={effectiveLogo}
          alt={brandName}
          style={{
            height: `${graphicHeight}px`,
            width: 'auto',
            maxWidth: displayMode === 'image_only' ? '280px' : '220px',
          }}
          className="object-contain shrink-0 transition-transform duration-200 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
      );
    }

    if (maskData.url) {
      return (
        <span
          role="img"
          aria-label={displayMode === 'image_only' ? `${brandName} Logo` : undefined}
          aria-hidden={displayMode === 'unified' ? true : undefined}
          className="inline-block shrink-0 bg-current transition-transform duration-200 group-hover:scale-105"
          style={{
            height: `${graphicHeight}px`,
            width: `${computedWidth}px`,
            WebkitMaskImage: `url("${maskData.url}")`,
            maskImage: `url("${maskData.url}")`,
            WebkitMaskRepeat: 'no-repeat',
            maskRepeat: 'no-repeat',
            WebkitMaskPosition: 'center',
            maskPosition: 'center',
            WebkitMaskSize: 'contain',
            maskSize: 'contain',
          }}
        />
      );
    }

    return (
      <span
        style={{ height: `${graphicHeight}px`, width: `${graphicHeight}px` }}
        className="inline-block shrink-0"
        aria-hidden="true"
      />
    );
  };

  if (displayMode === 'image_only') {
    return (
      <span
        className={`inline-flex items-center select-none ${colorClass}`}
        style={{
          transform: resolvedOffsetY ? `translateY(${resolvedOffsetY}px)` : undefined,
        }}
        title={brandName}
      >
        {renderGraphicMark()}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center select-none ${colorClass}`}>
      <span
        className="inline-flex items-center shrink-0"
        style={{
          marginRight: `${resolvedGapPx}px`,
          transform: resolvedOffsetY ? `translateY(${resolvedOffsetY}px)` : undefined,
        }}
      >
        {renderGraphicMark()}
      </span>
      <span
        className="font-display uppercase whitespace-nowrap leading-none tracking-[0.03em]"
        style={{ fontSize: `${textFontSizePx}px` }}
      >
        {brandName}
      </span>
    </span>
  );
}
