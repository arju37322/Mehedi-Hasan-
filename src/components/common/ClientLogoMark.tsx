import { useEffect, useState } from 'react';
import { getLogoMaskUrl, stripLogoBackground } from '@/src/lib/logoProcessor';

interface ClientLogoMarkProps {
  name: string;
  logoUrl: string;
  logoStyle?: string;
  featured?: boolean;
}

export function ClientLogoMark({
  name,
  logoUrl,
  logoStyle = 'invert',
  featured = false,
}: ClientLogoMarkProps) {
  const [processedUrl, setProcessedUrl] = useState<string>('');
  const isMonochrome = logoStyle !== 'original';

  useEffect(() => {
    let cancelled = false;
    const task = isMonochrome
      ? getLogoMaskUrl(logoUrl)
      : stripLogoBackground(logoUrl);

    task.then((result) => {
      if (!cancelled) {
        setProcessedUrl(result);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [logoUrl, isMonochrome]);

  const sizeClass = featured
    ? 'h-11 sm:h-13 w-[150px] sm:w-[190px]'
    : 'h-9 sm:h-10 w-[130px] sm:w-[155px]';

  if (isMonochrome) {
    const maskSrc = processedUrl || logoUrl;
    return (
      <span
        role="img"
        aria-label={name}
        title={name}
        className={`oc-mark block ${sizeClass}`}
        style={{
          WebkitMaskImage: `url("${maskSrc}")`,
          maskImage: `url("${maskSrc}")`,
        }}
      />
    );
  }

  return (
    <img
      src={processedUrl || logoUrl}
      alt={name}
      title={name}
      className={`oc-logo-original ${
        featured
          ? 'h-10 sm:h-12 md:h-14 w-auto max-w-[190px]'
          : 'h-8 sm:h-10 w-auto max-w-[155px]'
      } object-contain`}
      referrerPolicy="no-referrer"
    />
  );
}
