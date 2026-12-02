import { useEffect, useState } from 'react';
import { getLogoMaskUrl } from '@/src/lib/logoProcessor';

const DEFAULT_LOGO = '/assets/aistudio/Mehedi_Hasan_Logo_c2de9ed7.png';

interface BrandMarkProps {
  brandName?: string;
  logoUrl?: string;
  variant?: 'header' | 'footer';
  size?: 'sm' | 'md' | 'lg';
}

export function BrandMark({
  brandName = 'Mehedi Hasan',
  logoUrl,
  variant = 'header',
  size = 'md',
}: BrandMarkProps) {
  const effectiveLogo =
    !logoUrl || logoUrl === '/my-pic-website.png' ? DEFAULT_LOGO : logoUrl;

  const [maskUrl, setMaskUrl] = useState<string>('');

  useEffect(() => {
    let cancelled = false;
    getLogoMaskUrl(effectiveLogo).then((processed) => {
      if (!cancelled) {
        setMaskUrl(processed);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [effectiveLogo]);

  const iconSizeClass =
    size === 'lg'
      ? 'w-9 h-9 sm:w-10 sm:h-10'
      : size === 'sm'
        ? 'w-7 h-7'
        : 'w-8 h-8 sm:w-9 sm:h-9';

  const textClass =
    variant === 'footer'
      ? 'font-serif-editorial font-semibold text-xl sm:text-[23px] tracking-[-0.025em] text-white whitespace-nowrap leading-none'
      : 'font-serif-editorial font-semibold text-lg sm:text-[21px] tracking-[-0.025em] text-[#1e3a6e] whitespace-nowrap leading-none';

  const colorClass = variant === 'footer' ? 'text-white' : 'text-[#1e3a6e]';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${colorClass}`}>
      {maskUrl ? (
        <span
          role="img"
          aria-label={`${brandName} Logo`}
          className={`${iconSizeClass} inline-block shrink-0 bg-current transition-transform duration-300 group-hover:scale-105`}
          style={{
            WebkitMaskImage: `url("${maskUrl}")`,
            maskImage: `url("${maskUrl}")`,
            WebkitMaskRepeat: 'no-repeat',
            maskRepeat: 'no-repeat',
            WebkitMaskPosition: 'center',
            maskPosition: 'center',
            WebkitMaskSize: 'contain',
            maskSize: 'contain',
          }}
        />
      ) : (
        <span className={`${iconSizeClass} inline-block shrink-0`} aria-hidden="true" />
      )}
      <span className={textClass}>{brandName}</span>
    </span>
  );
}
