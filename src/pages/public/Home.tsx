import { apiFetch } from '../../lib/api';
import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Star,
  ChevronDown,
  Image as ImageIcon,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { IntroVideoSection } from '@/src/components/home/IntroVideoSection';
import { FeedbackScreenshotModal } from '@/src/components/common/FeedbackScreenshotModal';
import { ClientLogoMark } from '@/src/components/common/ClientLogoMark';
import { HeroAmbientBackdrop } from '@/src/components/common/HeroAmbientBackdrop';
import { MarqueeStrip, MarqueeEntry } from '@/src/components/common/MarqueeStrip';
import { useSettings } from '@/src/context/SettingsContext';

const DEFAULT_CYCLING_WORDS = ['Facebook Ads', 'Conversion API', 'Meta Tracking', 'Ad Funnels'];

const MARQUEE_ITEMS = [
  'Facebook Ads Manager',
  'Server-Side Conversion API',
  'Meta Pixel & GTM',
  'Event ID Deduplication',
  '9.0+ Event Match Quality',
  'Advantage+ Shopping',
  'Dynamic Product Retargeting',
  'Profitable ROAS Scaling',
];

const WWD_PILLARS = [
  {
    id: 'tracking',
    title: '01. Fix Tracking & CAPI',
    description:
      'Complete Meta Pixel and Server-Side Conversion API (CAPI) setup via GTM & Stape with Event ID deduplication—recovering lost iOS & ad-blocked conversions.',
  },
  {
    id: 'ads',
    title: '02. Launch Winning Ads',
    description:
      'Full-funnel Facebook & Instagram campaign architecture built around winning creative hooks, Advantage+ shopping, and high-intent buyer targeting.',
  },
  {
    id: 'scale',
    title: '03. Optimize & Scale ROAS',
    description:
      'Dynamic retargeting sequences, weekly creative fatigue rotation, and disciplined budget scaling that lowers CPA while compounding net revenue.',
  },
];

function AnimatedLedgerStat({
  target,
  decimals = 0,
  suffix = '',
  label,
}: {
  target: number;
  decimals?: number;
  suffix?: string;
  label: string;
}) {
  const [val, setVal] = useState(target);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 1100;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(target * eased);
            if (p < 1) requestAnimationFrame(tick);
            else setVal(target);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, hasAnimated]);

  return (
    <div
      ref={ref}
      className="flex flex-row sm:flex-col items-baseline sm:items-start justify-between gap-2.5 py-6 sm:pt-8 sm:pb-0 sm:pr-8 border-b sm:border-b-0 border-[#d8b4f0] sm:not-first:pl-10 sm:not-first:border-l"
    >
      <span className="font-display text-[clamp(2.8rem,7vw,5.8rem)] leading-[0.9] text-[#3b0059] tracking-[-0.01em] font-mono-tabular">
        {decimals > 0 ? val.toFixed(decimals) : Math.round(val)}
        {suffix && <span className="text-[#9400d4]">{suffix}</span>}
      </span>
      <span className="text-sm sm:text-base text-[#6d3299] font-medium">{label}</span>
    </div>
  );
}

export default function Home() {
  const { settings } = useSettings();
  const [clients, setClients] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [faqs, setFaqs] = useState<any[]>([]);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [selectedScreenshot, setSelectedScreenshot] = useState<any | null>(null);
  const [wordIndex, setWordIndex] = useState(0);
  const [activeWwd, setActiveWwd] = useState(0);
  const [resultsVisible, setResultsVisible] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    apiFetch('/api/clients')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setClients(data);
      })
      .catch(console.error);

    apiFetch('/api/services')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setServices(data.slice(0, 4));
      })
      .catch(console.error);

    apiFetch('/api/portfolio')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setProjects(data);
      })
      .catch(console.error);

    apiFetch('/api/testimonials')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setTestimonials(data.slice(0, 4));
      })
      .catch(console.error);

    apiFetch('/api/faqs')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setFaqs(data);
      })
      .catch(console.error);
  }, []);

  const cyclingWordsRaw = settings.hero_cycling_words?.trim();
  const cyclingWords = cyclingWordsRaw
    ? cyclingWordsRaw
        .split(',')
        .map((w) => w.trim())
        .filter(Boolean)
    : DEFAULT_CYCLING_WORDS;
  const effectiveWords = cyclingWords.length > 0 ? cyclingWords : DEFAULT_CYCLING_WORDS;

  // Direct instant word swap without fade/transition animation
  useEffect(() => {
    if (effectiveWords.length <= 1) return;
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % effectiveWords.length);
    }, 3600);
    return () => clearInterval(interval);
  }, [effectiveWords.length]);

  useEffect(() => {
    const el = resultsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setResultsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const heroLine1 = settings.hero_line_1?.trim() || 'Scale revenue';
  const heroLine2 = settings.hero_line_2?.trim() || 'with smarter';
  const activeCyclingWord = effectiveWords[wordIndex % effectiveWords.length];

  // Dynamic Hero Bottom Marquee (Text / Partner Logos / Both + Admin Speed)
  const marqueeTextItems = (() => {
    const raw = settings.hero_marquee_items?.trim();
    if (!raw) return MARQUEE_ITEMS;
    const parsed = raw
      .split(/[\n,]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    return parsed.length > 0 ? parsed : MARQUEE_ITEMS;
  })();

  const marqueeLogos = (() => {
    const list: Array<{ id: string; name: string; logo_url: string }> = [];
    if (settings.hero_marquee_logos?.trim()) {
      try {
        const parsed = JSON.parse(settings.hero_marquee_logos);
        if (Array.isArray(parsed)) {
          parsed.forEach((l: any, idx: number) => {
            if (l && l.logo_url) {
              list.push({
                id: String(l.id || `m-logo-${idx}`),
                name: String(l.name || 'Partner'),
                logo_url: String(l.logo_url),
              });
            }
          });
        }
      } catch (e) {}
    }
    if (settings.hero_marquee_use_clients === 'true') {
      clients.forEach((c: any) => {
        if (c.logo_url) {
          list.push({
            id: `client-${c.id}`,
            name: String(c.name || 'Client'),
            logo_url: String(c.logo_url),
          });
        }
      });
    }
    return list;
  })();

  const rawMarqueeMode = settings.hero_marquee_mode || 'text';
  const effectiveMarqueeMode: 'text' | 'logos' | 'both' =
    rawMarqueeMode === 'logos' && marqueeLogos.length > 0
      ? 'logos'
      : rawMarqueeMode === 'both' && marqueeLogos.length > 0
        ? 'both'
        : 'text';

  const rawMarqueeSpeed = settings.hero_marquee_speed;
  const marqueeSpeedPct =
    rawMarqueeSpeed !== undefined && rawMarqueeSpeed !== '' && !Number.isNaN(Number(rawMarqueeSpeed))
      ? Math.min(300, Math.max(0, Number(rawMarqueeSpeed)))
      : 100;
  const marqueePaused = marqueeSpeedPct <= 0;
  const marqueeDuration = marqueePaused
    ? '110s'
    : `${Math.round((110 / Math.max(0.15, marqueeSpeedPct / 100)) * 10) / 10}s`;
  const marqueeLogoHeight = Math.min(
    64,
    Math.max(18, Number(settings.hero_marquee_logo_height) || 30)
  );
  const marqueeLogoTintPurple = settings.hero_marquee_logo_style === 'purple';

  type MarqueeEntry =
    | { kind: 'text'; label: string }
    | { kind: 'logo'; id: string; name: string; logo_url: string };

  const marqueeEntriesBase: MarqueeEntry[] = (() => {
    const entries: MarqueeEntry[] = [];
    if (effectiveMarqueeMode === 'text') {
      marqueeTextItems.forEach((t) => entries.push({ kind: 'text', label: t }));
    } else if (effectiveMarqueeMode === 'logos') {
      marqueeLogos.forEach((l) => entries.push({ kind: 'logo', ...l }));
    } else {
      const maxLen = Math.max(marqueeTextItems.length, marqueeLogos.length);
      for (let i = 0; i < maxLen; i++) {
        if (marqueeLogos[i]) entries.push({ kind: 'logo', ...marqueeLogos[i] });
        if (marqueeTextItems[i]) entries.push({ kind: 'text', label: marqueeTextItems[i] });
      }
    }
    if (entries.length === 0) return [];
    const repeat = Math.max(1, Math.ceil(6 / entries.length));
    const expanded: MarqueeEntry[] = [];
    for (let r = 0; r < repeat; r++) {
      expanded.push(...entries);
    }
    return expanded;
  })();

  const featuredClients = clients.filter((c) => Number(c.featured) === 1 || c.featured === true);
  const standardClients = clients.filter((c) => Number(c.featured) !== 1 && c.featured !== true);

  const projectLink = (index: number) =>
    projects[index]?.slug ? `/portfolio/${projects[index].slug}` : '/portfolio';

  const leadTestimonial = testimonials[0];
  const sideTestimonials = testimonials.slice(1, 4);

  return (
    <div className="flex flex-col min-h-screen bg-[#ffffff] text-[#3b0059]">
      {/* 1. CENTERED WHITE HERO SECTION (Purple & White, zero hero images) */}
      <section className="relative bg-[#ffffff] min-h-[84vh] flex flex-col justify-center pt-14 pb-14 sm:pt-20 sm:pb-20 overflow-hidden border-b border-[#d8b4f0]/55">
        <HeroAmbientBackdrop variant="hero" />

        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 w-full relative z-10">
          <div className="max-w-[820px] mx-auto flex flex-col items-center text-center gap-6 sm:gap-7">
            <div className="inline-flex items-center justify-center gap-2.5">
              <span
                className="kf-live-dot"
                style={{
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                  background: '#9400d4',
                  display: 'inline-block',
                  flexShrink: 0,
                }}
                aria-hidden="true"
              />
              <span
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontSize: '1.05rem',
                  color: '#9400d4',
                }}
              >
                {settings.hero_badge || 'Facebook Ads & Conversion API Specialist'}
              </span>
            </div>

            <h1 style={{ margin: 0 }}>
              <span className="display-l" style={{ display: 'block' }}>
                {heroLine1}
              </span>
              <span className="display-l" style={{ display: 'block' }}>
                {heroLine2}
              </span>
              <span
                className="display-l"
                style={{
                  display: 'block',
                  color: '#9400d4',
                }}
              >
                {activeCyclingWord}
              </span>
            </h1>

            <p className="body-lead !text-[#3b0059] max-w-[560px] mx-auto m-0">
              {settings.hero_description ||
                'I help e-commerce brands and service businesses cut wasted ad spend and scale profitable sales with Facebook Ads powered by accurate server-side Conversion API (CAPI) tracking.'}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
              <Link
                to={settings.hero_cta_1_link || '/contact'}
                className="btn-kf btn-kf-primary"
              >
                <span>{settings.hero_cta_1_text || 'Book a Free Ad Audit'}</span>
                <ArrowRight size={16} />
              </Link>

              <Link
                to={settings.hero_cta_2_link || '/portfolio'}
                className="btn-kf btn-kf-outline"
              >
                <span>{settings.hero_cta_2_text || 'See Case Studies'}</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            {/* Integrated Center Marquee (Text / Logos / Both + Admin Speed Control) */}
            {marqueeEntriesBase.length > 0 && (
              <div className="w-full max-w-[920px] mx-auto mt-6 sm:mt-8 overflow-hidden hpm-mask">
                <div
                  className="marquee-inner gap-12 sm:gap-16 py-1.5 items-center"
                  style={{
                    animationDuration: marqueeDuration,
                    animationPlayState: marqueePaused ? 'paused' : 'running',
                  }}
                >
                  {[...marqueeEntriesBase, ...marqueeEntriesBase].map((entry, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-12 sm:gap-16 shrink-0 text-sm font-medium text-[#6d3299]"
                    >
                      {entry.kind === 'logo' ? (
                        <img
                          src={entry.logo_url}
                          alt={entry.name}
                          title={entry.name}
                          style={{ height: `${marqueeLogoHeight}px` }}
                          className={`w-auto max-w-[150px] object-contain shrink-0 transition-opacity duration-200 ${
                            marqueeLogoTintPurple
                              ? 'brightness-0 opacity-75 hover:opacity-100'
                              : 'opacity-90 hover:opacity-100'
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
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. OUR CLIENTS LOGO WALL (.oc halftone) */}
      <section className="py-20 sm:py-24 bg-[#280042] text-white border-b border-[#3a005e] kf-halftone overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-12 items-end pb-9 border-b border-[#d8b4f0]/25">
            <div className="md:col-span-6">
              <h2 className="heading-xl !text-white m-0">
                {settings.clients_section_title || 'Our clients'}
              </h2>
            </div>
            <div className="md:col-span-6 md:text-right">
              <p className="body-lead !text-[#e9d5ff] text-base sm:text-lg max-w-[44ch] md:ml-auto m-0">
                {settings.clients_section_subtitle ||
                  'Trusted by ambitious brands and businesses scaling through Facebook Ads & Conversion API.'}
              </p>
            </div>
          </div>

          {clients.length > 0 ? (
            <div className="pt-10 sm:pt-12 space-y-10">
              {featuredClients.length > 0 && (
                <div
                  className={`flex flex-wrap items-center justify-center sm:justify-between gap-x-10 gap-y-8 ${
                    standardClients.length > 0 ? 'pb-10 border-b border-[#d8b4f0]/20' : ''
                  }`}
                >
                  {featuredClients.map((client) => (
                    <div key={client.id} className="oc-logo-item inline-flex items-center justify-center px-2 py-1">
                      {client.website_url ? (
                        <a
                          href={client.website_url}
                          target="_blank"
                          rel="noreferrer"
                          title={client.name}
                          className="inline-flex items-center justify-center"
                        >
                          <ClientLogoMark
                            name={client.name}
                            logoUrl={client.logo_url}
                            logoStyle={client.logo_style}
                            featured={true}
                          />
                        </a>
                      ) : (
                        <ClientLogoMark
                          name={client.name}
                          logoUrl={client.logo_url}
                          logoStyle={client.logo_style}
                          featured={true}
                        />
                      )}
                    </div>
                  ))}
                </div>
              )}

              {standardClients.length > 0 && (
                <div className="flex flex-wrap items-center justify-center gap-x-12 sm:gap-x-16 gap-y-10">
                  {standardClients.map((client) => (
                    <div key={client.id} className="oc-logo-item inline-flex items-center justify-center p-1">
                      {client.website_url ? (
                        <a
                          href={client.website_url}
                          target="_blank"
                          rel="noreferrer"
                          title={client.name}
                          className="inline-flex items-center justify-center"
                        >
                          <ClientLogoMark
                            name={client.name}
                            logoUrl={client.logo_url}
                            logoStyle={client.logo_style}
                            featured={false}
                          />
                        </a>
                      ) : (
                        <ClientLogoMark
                          name={client.name}
                          logoUrl={client.logo_url}
                          logoStyle={client.logo_style}
                          featured={false}
                        />
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="pt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
              {[
                'Meta Ads Manager',
                'Conversions API',
                'Google Tag Manager',
                'Stape Server Cloud',
                'Shopify & WooCommerce',
                'GA4 Attribution',
              ].map((platform) => (
                <div
                  key={platform}
                  className="py-4 px-3 rounded-[4px] border border-[#7226a6] bg-[#3a005e]/80 text-xs font-medium tracking-wide text-[#e9d5ff]"
                >
                  {platform}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. AUTHORITY POSITIONING & 3-STAT LEDGER (.ap) */}
      <section className="py-24 sm:py-32 bg-[#ffffff] border-b border-[#d8b4f0]/50">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            <div className="lg:col-span-7">
              <p className="eyebrow mb-4">Why Ads + CAPI Together</p>
              <h2 className="heading-xl max-w-[16ch]">
                Great creatives fail without clean conversion data.
              </h2>
            </div>

            <div className="lg:col-span-5 flex flex-col items-start gap-7 pt-1">
              <p className="body-lead m-0">
                {settings.about_text ||
                  "Most ad accounts waste 25–35% of their budget because browser pixels miss iOS and ad-blocked purchases. I rebuild your tracking foundation with server-side Conversion API (CAPI) first—then launch and scale Facebook Ads trained on real revenue."}
              </p>
              <Link to="/services" className="btn-kf btn-kf-primary">
                Explore Ad &amp; CAPI Services <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 mt-16 sm:mt-20 border-t border-[#3b0059]">
            <AnimatedLedgerStat target={3.8} decimals={1} suffix="x+" label="Average Facebook Ads ROAS" />
            <AnimatedLedgerStat target={9.4} decimals={1} suffix="/10" label="Target Event Match Quality" />
            <AnimatedLedgerStat target={35} suffix="%+" label="Lower CPA After CAPI Fix" />
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE 3-STEP GROWTH SYSTEM (.wwd) */}
      <section className="py-20 sm:py-28 bg-[#f8f2fc] border-b border-[#d8b4f0] overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            {/* Left Interactive Tabs */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="eyebrow mb-4">My 3-Step Growth System</p>
              <ol className="list-none m-0 p-0 border-t border-[#3b0059]">
                {WWD_PILLARS.map((pillar, idx) => {
                  const isActive = activeWwd === idx;
                  return (
                    <li key={pillar.id}>
                      <button
                        type="button"
                        onClick={() => setActiveWwd(idx)}
                        className="w-full text-left py-7 border-b border-[#d8b4f0] cursor-pointer group focus:outline-none"
                      >
                        <span
                          className={`block font-display uppercase text-[clamp(2.2rem,4.4vw,3.7rem)] leading-[0.94] transition-all duration-300 ${
                            isActive
                              ? 'text-[#9400d4] translate-x-2.5'
                              : 'text-[#d8b4f0] group-hover:text-[#3b0059]'
                          }`}
                        >
                          {pillar.title}
                        </span>
                        <span
                          className={`block text-[1.02rem] leading-relaxed text-[#582380] max-w-[40ch] overflow-hidden transition-all duration-300 ${
                            isActive
                              ? 'max-h-36 opacity-100 mt-3.5'
                              : 'max-h-36 lg:max-h-0 opacity-100 lg:opacity-0 mt-2.5 lg:mt-0'
                          }`}
                        >
                          {pillar.description}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Right Sharp Architectural Panel (.wwd-panel) */}
            <div className="lg:col-span-6 flex flex-col">
              <div className="bg-[#ffffff] border border-[#d8b4f0] p-6 sm:p-8 shadow-[0_24px_48px_-32px_rgba(59,0,89,0.28)] flex flex-col gap-7 flex-1">
                <div
                  key={activeWwd}
                  className="aspect-[16/10] bg-[#280042] rounded-[4px] overflow-hidden flex items-center justify-center p-5 wwd-anim-in"
                >
                  {activeWwd === 0 && (
                    <svg viewBox="0 0 360 210" className="w-full h-full" aria-hidden="true">
                      <line x1="30" y1="176" x2="330" y2="176" stroke="#7226a6" strokeWidth="1.5" />
                      <line x1="30" y1="130" x2="330" y2="130" stroke="#7226a6" strokeWidth="1" strokeDasharray="3 4" />
                      <line x1="30" y1="84" x2="330" y2="84" stroke="#7226a6" strokeWidth="1" strokeDasharray="3 4" />
                      <rect x="48" y="138" width="28" height="38" rx="3" fill="#7e22ce" className="d-bar" style={{ animationDelay: '60ms' }} />
                      <rect x="98" y="114" width="28" height="62" rx="3" fill="#7e22ce" className="d-bar" style={{ animationDelay: '140ms' }} />
                      <rect x="148" y="96" width="28" height="80" rx="3" fill="#7e22ce" className="d-bar" style={{ animationDelay: '220ms' }} />
                      <rect x="198" y="72" width="28" height="104" rx="3" fill="#a855f7" className="d-bar" style={{ animationDelay: '300ms' }} />
                      <rect x="248" y="48" width="28" height="128" rx="3" fill="#9400d4" className="d-bar" style={{ animationDelay: '380ms' }} />
                      <path
                        d="M 62 132 L 112 108 L 162 90 L 212 64 L 262 36 L 308 26"
                        className="d-line"
                      />
                      <circle cx="308" cy="26" r="6" fill="#ffffff" className="d-dot" />
                    </svg>
                  )}

                  {activeWwd === 1 && (
                    <svg viewBox="0 0 360 210" className="w-full h-full" aria-hidden="true">
                      <rect x="28" y="24" width="304" height="162" rx="6" fill="#3a005e" stroke="#7226a6" strokeWidth="1.5" />
                      <circle cx="48" cy="42" r="4" fill="#9400d4" />
                      <circle cx="62" cy="42" r="4" fill="#e9d5ff" />
                      <circle cx="76" cy="42" r="4" fill="#a855f7" />
                      <g className="wwd-anim-in">
                        <rect x="46" y="66" width="130" height="12" rx="3" fill="#7e22ce" />
                        <rect x="190" y="66" width="76" height="12" rx="3" fill="#e9d5ff" />
                      </g>
                      <g className="wwd-anim-in" style={{ animationDelay: '140ms' }}>
                        <rect x="46" y="92" width="160" height="12" rx="3" fill="#a855f7" />
                        <rect x="220" y="92" width="54" height="12" rx="3" fill="#9400d4" />
                      </g>
                      <g className="wwd-anim-in" style={{ animationDelay: '260ms' }}>
                        <rect x="46" y="118" width="110" height="12" rx="3" fill="#7e22ce" />
                        <rect x="168" y="118" width="90" height="12" rx="3" fill="#ffffff" opacity="0.9" />
                        <rect x="266" y="118" width="7" height="12" className="d-cursor" />
                      </g>
                      <circle cx="294" cy="146" r="18" fill="#9400d4" className="d-sale" style={{ transformOrigin: '294px 146px' }} />
                      <path d="M 286 146 L 292 152 L 303 140" className="d-check" />
                    </svg>
                  )}

                  {activeWwd === 2 && (
                    <svg viewBox="0 0 360 210" className="w-full h-full" aria-hidden="true">
                      <path d="M 55 34 L 305 34 L 245 100 L 115 100 Z" className="d-funnel" />
                      <path
                        d="M 115 108 L 245 108 L 205 162 L 155 162 Z"
                        className="d-funnel"
                        style={{ animationDelay: '220ms' }}
                      />
                      <circle cx="110" cy="60" r="6" fill="#e9d5ff" className="d-dot" style={{ animationDelay: '350ms' }} />
                      <circle cx="180" cy="68" r="7" fill="#a855f7" className="d-dot" style={{ animationDelay: '480ms' }} />
                      <circle cx="245" cy="58" r="6" fill="#e9d5ff" className="d-dot" style={{ animationDelay: '600ms' }} />
                      <circle cx="180" cy="134" r="20" fill="#9400d4" className="d-sale" style={{ transformOrigin: '180px 134px' }} />
                      <path d="M 171 134 L 177 140 L 190 127" className="d-check" />
                    </svg>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="eyebrow">
                      {settings.home_services_title || 'Services & Capabilities'}
                    </span>
                    <Link to="/services" className="text-xs font-semibold text-[#9400d4] hover:underline">
                      View all →
                    </Link>
                  </div>
                  <ul className="list-none m-0 p-0 flex flex-col">
                    {services.map((service, idx) => (
                      <li
                        key={service.id}
                        className="wwd-anim-in"
                        style={{ animationDelay: `${idx * 70}ms` }}
                      >
                        <Link
                          to={`/services/${service.slug || service.id}`}
                          className={`flex items-center justify-between gap-4 py-4 px-1 border-b border-[#d8b4f0] text-[#3b0059] hover:pl-3 hover:text-[#9400d4] transition-all duration-200 group ${
                            idx === 0 ? 'border-t border-t-[#3b0059]' : ''
                          }`}
                        >
                          <span className="text-lg sm:text-xl font-medium leading-tight">
                            {service.title}
                          </span>
                          <span className="w-10 h-10 rounded-full border border-[#d8b4f0] inline-flex items-center justify-center text-[#3b0059] shrink-0 transition-all duration-200 group-hover:bg-[#9400d4] group-hover:border-[#9400d4] group-hover:text-white group-hover:rotate-45">
                            <ArrowUpRight size={18} />
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. RESULTS THAT SPEAK FOR THEMSELVES (8-Tile Asymmetric 12-Col Bento Grid) */}
      <section
        ref={resultsRef}
        className="py-20 sm:py-28 bg-[#280042] text-white border-b border-[#3a005e] kf-halftone overflow-hidden"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p className="eyebrow !text-[#e9d5ff] mb-3">Proof &amp; Impact</p>
              <h2 className="heading-xl !text-white m-0">
                {settings.home_portfolio_title || 'Results that speak for themselves'}
              </h2>
            </div>
            <Link to="/portfolio" className="btn-kf btn-kf-outline-white self-start sm:self-auto">
              All case studies <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Tile A (5 cols): Line Chart */}
            <Link
              to={projectLink(0)}
              style={{ transitionDelay: '0ms' }}
              className={`rw-tile ${resultsVisible ? 'in' : ''} md:col-span-5 bg-[#3a005e] border border-[#7226a6] hover:border-[#e9d5ff] rounded-[6px] overflow-hidden flex flex-col group`}
            >
              <div className="p-5 sm:p-6 flex-1 min-h-[230px] flex flex-col justify-between">
                <div className="flex justify-between items-baseline mb-3.5">
                  <span className="text-xs uppercase tracking-widest text-[#e9d5ff]">
                    Attributed Purchases
                  </span>
                  <strong className="font-display font-normal text-3xl text-white font-mono-tabular">
                    +180%
                  </strong>
                </div>
                <svg viewBox="0 0 320 140" className="w-full h-auto block" aria-hidden="true">
                  <line x1="10" x2="310" y1="35" y2="35" stroke="#7226a6" strokeDasharray="2 4" />
                  <line x1="10" x2="310" y1="70" y2="70" stroke="#7226a6" strokeDasharray="2 4" />
                  <line x1="10" x2="310" y1="105" y2="105" stroke="#7226a6" strokeDasharray="2 4" />
                  <path
                    d="M10,122 L60,114 L110,96 L160,78 L210,56 L260,36 L310,20 L310,140 L10,140 Z"
                    fill="#9400d4"
                    opacity="0.28"
                  />
                  <path
                    d="M10,122 L60,114 L110,96 L160,78 L210,56 L260,36 L310,20"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="rw-draw"
                  />
                  <circle cx="310" cy="20" r="5" fill="#e9d5ff" />
                </svg>
                <div className="flex justify-between text-[11px] text-[#e9d5ff] mt-1.5">
                  <span>Month 1</span>
                  <span>Month 6</span>
                </div>
              </div>
              <div className="px-5 py-3.5 border-t border-[#7226a6] flex items-center justify-between text-sm">
                <span className="text-white truncate pr-2">
                  {projects[0]?.client || 'E-Commerce Apparel Brand'}
                </span>
                <span className="text-[#e9d5ff] group-hover:text-white inline-flex items-center gap-1 shrink-0 transition-colors">
                  Facebook Ads + CAPI <ArrowUpRight size={14} />
                </span>
              </div>
            </Link>

            {/* Tile B (4 cols): Event Match Quality Table */}
            <Link
              to={projectLink(1)}
              style={{ transitionDelay: '70ms' }}
              className={`rw-tile ${resultsVisible ? 'in' : ''} md:col-span-4 bg-[#3a005e] border border-[#7226a6] hover:border-[#e9d5ff] rounded-[6px] overflow-hidden flex flex-col group`}
            >
              <div className="p-5 sm:p-6 flex-1 min-h-[230px] flex flex-col justify-between">
                <div className="flex justify-between items-baseline mb-3.5">
                  <span className="text-xs uppercase tracking-widest text-[#e9d5ff]">
                    Match Quality, 30 days
                  </span>
                  <strong className="font-display font-normal text-3xl text-white font-mono-tabular">
                    9.4/10
                  </strong>
                </div>
                <ul className="list-none m-0 p-0">
                  {[
                    { event: 'Purchase', from: '5.8', to: '9.4' },
                    { event: 'InitiateCheckout', from: '5.4', to: '9.1' },
                    { event: 'AddToCart', from: '4.9', to: '8.9' },
                    { event: 'Lead / Form', from: '6.0', to: '9.2' },
                  ].map((row) => (
                    <li
                      key={row.event}
                      className="grid grid-cols-[1fr_2.4rem_1.2rem_2.4rem] items-center gap-1.5 py-2 border-t border-[#7226a6] text-sm"
                    >
                      <span className="text-white truncate">{row.event}</span>
                      <span className="text-[#d8b4f0] line-through text-right font-mono-tabular">
                        {row.from}
                      </span>
                      <span className="text-[#d8b4f0] text-center" aria-hidden="true">
                        →
                      </span>
                      <span className="text-[#ffffff] font-display text-lg text-right font-mono-tabular">
                        {row.to}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="px-5 py-3.5 border-t border-[#7226a6] flex items-center justify-between text-sm">
                <span className="text-white truncate pr-2">
                  {projects[1]?.client || 'D2C Skincare Store'}
                </span>
                <span className="text-[#e9d5ff] group-hover:text-white inline-flex items-center gap-1 shrink-0 transition-colors">
                  CAPI Deduplication <ArrowUpRight size={14} />
                </span>
              </div>
            </Link>

            {/* Tile C (3 cols): Signal Map Card */}
            <Link
              to={projectLink(2)}
              style={{ transitionDelay: '140ms' }}
              className={`rw-tile ${resultsVisible ? 'in' : ''} md:col-span-3 bg-[#3a005e] border border-[#7226a6] hover:border-[#e9d5ff] rounded-[6px] overflow-hidden flex flex-col group`}
            >
              <div className="flex-1 min-h-[230px] relative bg-[#280042] overflow-hidden flex">
                <svg viewBox="0 0 320 180" className="w-full h-full object-cover" aria-hidden="true">
                  <path d="M0 40 Q80 20 160 60 T320 50" fill="none" stroke="#7226a6" strokeWidth="9" strokeLinecap="round" opacity="0.75" />
                  <path d="M35 0 Q65 90 25 180" fill="none" stroke="#7226a6" strokeWidth="9" strokeLinecap="round" opacity="0.75" />
                  <path d="M205 0 Q185 100 265 180" fill="none" stroke="#7226a6" strokeWidth="9" strokeLinecap="round" opacity="0.75" />
                  <path d="M0 130 Q120 110 320 150" fill="none" stroke="#7226a6" strokeWidth="9" strokeLinecap="round" opacity="0.75" />
                  <g className="rw-pin" style={{ animationDelay: '160ms' }}>
                    <path d="M160 56 c-14 0 -22 10 -22 22 c0 16 22 38 22 38 s22 -22 22 -38 c0 -12 -8 -22 -22 -22z" fill="#9400d4" />
                    <circle cx="160" cy="78" r="7" fill="#ffffff" />
                  </g>
                  <g className="rw-pin">
                    <path d="M88 106 c-10 0 -16 7 -16 16 c0 12 16 28 16 28 s16 -16 16 -28 c0 -9 -6 -16 -16 -16z" fill="#d8b4f0" />
                  </g>
                  <g className="rw-pin">
                    <path d="M242 96 c-10 0 -16 7 -16 16 c0 12 16 28 16 28 s16 -16 16 -28 c0 -9 -6 -16 -16 -16z" fill="#d8b4f0" />
                  </g>
                </svg>
                <div className="absolute left-3.5 bottom-3.5 bg-[#ffffff] text-[#3b0059] rounded-[6px] px-3.5 py-2.5 shadow-[0_12px_28px_-12px_rgba(0,0,0,0.6)]">
                  <strong className="block text-sm leading-tight">96% Signal Recovery</strong>
                  <span className="text-[11px] text-[#6d3299]">Browser Pixel · Server CAPI</span>
                </div>
              </div>
              <div className="px-5 py-3.5 border-t border-[#7226a6] flex items-center justify-between text-sm">
                <span className="text-white truncate pr-2">
                  {projects[2]?.client || 'Multi-Geo E-Commerce'}
                </span>
                <span className="text-[#e9d5ff] group-hover:text-white inline-flex items-center gap-1 shrink-0 transition-colors">
                  GTM Server <ArrowUpRight size={14} />
                </span>
              </div>
            </Link>

            {/* Tile D (4 cols): Decreasing CPA Bar Chart */}
            <Link
              to={projectLink(0)}
              style={{ transitionDelay: '210ms' }}
              className={`rw-tile ${resultsVisible ? 'in' : ''} md:col-span-4 bg-[#3a005e] border border-[#7226a6] hover:border-[#e9d5ff] rounded-[6px] overflow-hidden flex flex-col group`}
            >
              <div className="p-5 sm:p-6 flex-1 min-h-[230px] flex flex-col justify-between">
                <div className="flex justify-between items-baseline mb-4">
                  <span className="text-xs uppercase tracking-widest text-[#e9d5ff]">
                    Cost per purchase, 90 days
                  </span>
                  <strong className="font-display font-normal text-3xl text-white font-mono-tabular">
                    −42%
                  </strong>
                </div>
                <div className="rw-bars flex items-end gap-2 h-[112px]" aria-hidden="true">
                  {[100, 93, 86, 78, 70, 64, 58].map((h, i) => (
                    <span
                      key={i}
                      style={{ height: `${h}%`, animationDelay: `${i * 70}ms` }}
                      className={`flex-1 rounded-t-[3px] ${
                        i === 6 ? 'bg-[#ffffff]' : 'bg-[#9400d4]'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-4 pt-3 border-t border-[#7226a6]/70 text-xs text-[#e9d5ff]">
                  <span>
                    Purchases <strong className="text-white font-semibold">+145%</strong>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    ROAS <strong className="text-white font-semibold">4.2x</strong>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    Wasted spend <strong className="text-white font-semibold">−38%</strong>
                  </span>
                </div>
              </div>
              <div className="px-5 py-3.5 border-t border-[#7226a6] flex items-center justify-between text-sm">
                <span className="text-white truncate pr-2">Shopify Fashion Brand</span>
                <span className="text-[#e9d5ff] group-hover:text-white inline-flex items-center gap-1 shrink-0 transition-colors">
                  Ad Account Rebuild <ArrowUpRight size={14} />
                </span>
              </div>
            </Link>

            {/* Tile E (5 cols): Browser Tracking & Landing Conversion Frame */}
            <Link
              to={projectLink(1)}
              style={{ transitionDelay: '0ms' }}
              className={`rw-tile ${resultsVisible ? 'in' : ''} md:col-span-5 bg-[#3a005e] border border-[#7226a6] hover:border-[#e9d5ff] rounded-[6px] overflow-hidden flex flex-col group`}
            >
              <div className="flex-1 min-h-[230px] flex flex-col bg-[#ffffff] relative">
                <div className="flex items-center gap-1.5 px-3 py-2.5 bg-[#f8f2fc] border-b border-[#d8b4f0]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#d8b4f0]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#d8b4f0]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#d8b4f0]" />
                  <span className="ml-2.5 text-[11px] text-[#6d3299] bg-[#ffffff] rounded px-2.5 py-0.5 flex-1 truncate font-mono-tabular">
                    yourbrand.com/checkout · Purchase Verified
                  </span>
                </div>
                <div className="flex-1 relative p-4 sm:p-5 flex flex-col gap-3.5">
                  <div className="flex items-center gap-2.5">
                    <span className="w-12 h-2.5 bg-[#3b0059] rounded-sm mr-auto" />
                    <span className="w-7 h-1.5 bg-[#d8b4f0] rounded-sm" />
                    <span className="w-7 h-1.5 bg-[#d8b4f0] rounded-sm" />
                    <span className="w-7 h-1.5 bg-[#d8b4f0] rounded-sm" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className="h-3.5 w-[72%] bg-[#3b0059] rounded-sm block" />
                    <span className="h-3.5 w-[54%] bg-[#3b0059] rounded-sm block" />
                    <span className="h-1.5 w-[60%] bg-[#d8b4f0] rounded-sm block mt-1" />
                    <span className="h-1.5 w-[45%] bg-[#d8b4f0] rounded-sm block" />
                    <span className="mt-2 self-start bg-[#9400d4] text-white text-[11px] font-semibold px-3 py-1.5 rounded-full">
                      Complete Order · CAPI Fired
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <span className="flex-1 h-10 bg-[#f8f2fc] border border-[#d8b4f0] rounded-sm" />
                    <span className="flex-1 h-10 bg-[#f8f2fc] border border-[#d8b4f0] rounded-sm" />
                    <span className="flex-1 h-10 bg-[#f8f2fc] border border-[#d8b4f0] rounded-sm" />
                  </div>
                  <div className="absolute right-3.5 bottom-3.5 bg-[#3b0059] text-white text-xs font-semibold px-3 py-1.5 rounded-[4px] shadow-[0_12px_28px_-12px_rgba(0,0,0,0.5)]">
                    0% Duplicate Purchases
                  </div>
                </div>
              </div>
              <div className="px-5 py-3.5 border-t border-[#7226a6] flex items-center justify-between text-sm">
                <span className="text-white truncate pr-2">WooCommerce &amp; Shopify Funnel</span>
                <span className="text-[#e9d5ff] group-hover:text-white inline-flex items-center gap-1 shrink-0 transition-colors">
                  Pixel + CAPI Sync <ArrowUpRight size={14} />
                </span>
              </div>
            </Link>

            {/* Tile F (3 cols): Client Rating Score */}
            <Link
              to="/feedback"
              style={{ transitionDelay: '70ms' }}
              className={`rw-tile ${resultsVisible ? 'in' : ''} md:col-span-3 bg-[#3a005e] border border-[#7226a6] hover:border-[#e9d5ff] rounded-[6px] overflow-hidden flex flex-col group`}
            >
              <div className="p-5 sm:p-6 flex-1 min-h-[230px] flex flex-col items-center justify-center text-center">
                <div className="text-[#e9d5ff] text-xl tracking-[0.12em]" aria-hidden="true">
                  ★★★★★
                </div>
                <div className="font-display text-white text-7xl leading-[0.9] mt-2 font-mono-tabular">
                  4.9<span className="text-[#e9d5ff] text-4xl">/5</span>
                </div>
                <p className="text-sm text-[#e9d5ff] mt-3 max-w-[22ch] leading-relaxed m-0">
                  Average rating across managed Meta Ads &amp; CAPI clients
                </p>
              </div>
              <div className="px-5 py-3.5 border-t border-[#7226a6] flex items-center justify-between text-sm">
                <span className="text-white truncate pr-2">Verified Reviews</span>
                <span className="text-[#e9d5ff] group-hover:text-white inline-flex items-center gap-1 shrink-0 transition-colors">
                  Client Proof <ArrowUpRight size={14} />
                </span>
              </div>
            </Link>

            {/* Tile G (7 cols): 3-Step Retargeting Sequence */}
            <Link
              to={projectLink(2)}
              style={{ transitionDelay: '140ms' }}
              className={`rw-tile ${resultsVisible ? 'in' : ''} md:col-span-7 bg-[#3a005e] border border-[#7226a6] hover:border-[#e9d5ff] rounded-[6px] overflow-hidden flex flex-col group`}
            >
              <div className="p-5 sm:p-6 flex-1 min-h-[220px] flex flex-col justify-between">
                <div className="flex justify-between items-baseline mb-4">
                  <span className="text-xs uppercase tracking-widest text-[#e9d5ff]">
                    Dynamic Retargeting Flow
                  </span>
                  <strong className="font-display font-normal text-3xl text-white font-mono-tabular">
                    +34% revenue
                  </strong>
                </div>
                <ol className="list-none m-0 p-0 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {[
                    {
                      time: 'Day 1–3',
                      subject: 'Product Reminder + Social Proof Video',
                      metric: '4.1% CTR',
                      delay: '0ms',
                    },
                    {
                      time: 'Day 4–7',
                      subject: 'Objection Handling & Buyer Reviews',
                      metric: '3.6x ROAS',
                      delay: '120ms',
                    },
                    {
                      time: 'Day 8–14',
                      subject: 'Dynamic Catalog Offer + CAPI Match',
                      metric: '9.4% conv.',
                      delay: '240ms',
                    },
                  ].map((step) => (
                    <li
                      key={step.time}
                      style={{ animationDelay: step.delay }}
                      className="rw-flow-item bg-[#280042] border border-[#7226a6] rounded-[6px] p-3.5 flex flex-col gap-1.5"
                    >
                      <span className="text-[#e9d5ff] text-[11px] uppercase tracking-wider">
                        {step.time}
                      </span>
                      <span className="text-white text-sm leading-snug">{step.subject}</span>
                      <span className="text-[#d8b4f0] text-xs mt-auto pt-2 font-mono-tabular">
                        {step.metric}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="px-5 py-3.5 border-t border-[#7226a6] flex items-center justify-between text-sm">
                <span className="text-white truncate pr-2">Full-Funnel Retargeting</span>
                <span className="text-[#e9d5ff] group-hover:text-white inline-flex items-center gap-1 shrink-0 transition-colors">
                  Meta DPA Flows <ArrowUpRight size={14} />
                </span>
              </div>
            </Link>

            {/* Tile H (5 cols): Before vs After ROAS Lift */}
            <Link
              to={projectLink(0)}
              style={{ transitionDelay: '210ms' }}
              className={`rw-tile ${resultsVisible ? 'in' : ''} md:col-span-5 bg-[#3a005e] border border-[#7226a6] hover:border-[#e9d5ff] rounded-[6px] overflow-hidden flex flex-col group`}
            >
              <div className="p-5 sm:p-6 flex-1 min-h-[220px] flex flex-col items-center justify-center text-center">
                <span className="text-xs uppercase tracking-widest text-[#e9d5ff] mb-4">
                  Facebook Ads ROAS
                </span>
                <div className="flex items-center gap-3.5">
                  <span className="font-display text-4xl text-[#d8b4f0] line-through decoration-[#9400d4] decoration-[3px] font-mono-tabular">
                    1.4x
                  </span>
                  <svg viewBox="0 0 60 24" className="w-14 h-6" aria-hidden="true">
                    <path
                      d="M4 12 H50 M40 4 l12 8 -12 8"
                      fill="none"
                      stroke="#e9d5ff"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="font-display text-6xl text-white leading-none font-mono-tabular">
                    4.2x
                  </span>
                </div>
                <p className="text-sm text-[#e9d5ff] mt-4 max-w-[26ch] m-0">
                  Meta ROAS in 60 days on the same monthly budget after CAPI &amp; creative testing.
                </p>
              </div>
              <div className="px-5 py-3.5 border-t border-[#7226a6] flex items-center justify-between text-sm">
                <span className="text-white truncate pr-2">Growth Scaling Campaign</span>
                <span className="text-[#e9d5ff] group-hover:text-white inline-flex items-center gap-1 shrink-0 transition-colors">
                  Facebook Ads <ArrowUpRight size={14} />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 6. INTRO VIDEO SHOWCASE */}
      {settings.intro_video_enabled !== 'false' && (
        <IntroVideoSection
          title={settings.intro_video_title || 'Watch My Intro'}
          subtitle={
            settings.intro_video_subtitle ||
            'Learn how Facebook Ads and server-side Conversion API work together to scale your sales.'
          }
          videoUrl={settings.intro_video_url}
          posterUrl={settings.intro_video_poster}
        />
      )}

      {/* 7. CLIENT FEEDBACK EDITORIAL SPLIT (.li 7fr / 5fr) */}
      {testimonials.length > 0 && (
        <section className="py-20 sm:py-28 bg-[#ffffff] border-b border-[#d8b4f0]/50">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
              <div>
                <p className="eyebrow mb-3">
                  {settings.home_testimonials_badge || 'Verified Client Reviews'}
                </p>
                <h2 className="heading-xl m-0">
                  {settings.home_testimonials_title || 'Client Feedback'}
                </h2>
              </div>
              <Link to="/feedback" className="btn-kf btn-kf-outline self-start sm:self-auto">
                All client reviews <ArrowRight size={16} />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-stretch">
              {leadTestimonial && (
                <div className="lg:col-span-7 flex">
                  <div className="w-full bg-[#280042] hover:bg-[#3b0059] transition-colors duration-200 p-8 sm:p-12 rounded-[4px] flex flex-col justify-between text-white">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#d8b4f0] mb-4">
                        <span className="text-[#e9d5ff] font-semibold">
                          {leadTestimonial.service || 'Facebook Ads & CAPI'}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {leadTestimonial.rating !== undefined ? leadTestimonial.rating : 5}.0 / 5 Rating
                        </span>
                        {leadTestimonial.company && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{leadTestimonial.company}</span>
                          </>
                        )}
                      </div>

                      <h3 className="text-2xl sm:text-3xl lg:text-[2.2rem] font-normal text-white leading-[1.18] mb-6">
                        "{leadTestimonial.feedback}"
                      </h3>
                    </div>

                    <div className="pt-6 border-t border-[#7226a6] flex flex-wrap items-center justify-between gap-4 mt-auto">
                      <div className="flex items-center gap-3">
                        {leadTestimonial.photo ? (
                          <img
                            src={leadTestimonial.photo}
                            alt={leadTestimonial.client_name}
                            className="w-10 h-10 rounded-full object-cover border border-[#9400d4] shrink-0"
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-[#9400d4] border border-white/25 text-white font-semibold flex items-center justify-center shrink-0">
                            {leadTestimonial.client_name?.charAt(0)?.toUpperCase() || 'C'}
                          </div>
                        )}
                        <div>
                          <div className="text-sm font-semibold text-white">
                            {leadTestimonial.client_name}
                          </div>
                          {leadTestimonial.company && (
                            <div className="text-xs text-[#d8b4f0]">{leadTestimonial.company}</div>
                          )}
                        </div>
                      </div>

                      {leadTestimonial.feedback_image ? (
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedScreenshot({
                              imageUrl: leadTestimonial.feedback_image,
                              clientName: leadTestimonial.client_name,
                              company: leadTestimonial.company,
                              rating: leadTestimonial.rating,
                            })
                          }
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#e9d5ff] hover:text-white transition-colors cursor-pointer"
                        >
                          <ImageIcon size={15} />
                          <span>View Proof Screenshot</span>
                          <ArrowRight size={15} />
                        </button>
                      ) : (
                        <Link
                          to="/feedback"
                          className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#e9d5ff] transition-colors"
                        >
                          <span>Read client stories</span>
                          <ArrowRight size={15} />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="lg:col-span-5 flex flex-col">
                <ul className="list-none m-0 p-0 flex flex-col flex-1 border-t border-[#ebdcf7]">
                  {(sideTestimonials.length > 0 ? sideTestimonials : [leadTestimonial]).map(
                    (testimonial, idx) => (
                      <li
                        key={testimonial.id || idx}
                        className="flex-1 border-b border-[#ebdcf7] py-6 flex flex-col justify-center"
                      >
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#6d3299] mb-2">
                          <span className="text-[#9400d4] font-semibold">
                            {testimonial.client_name}
                          </span>
                          {testimonial.company && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>{testimonial.company}</span>
                            </>
                          )}
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-0.5 text-[#9400d4]">
                            <Star size={11} className="fill-[#9400d4]" />
                            <span className="text-[#3b0059] font-medium">
                              {testimonial.rating !== undefined ? testimonial.rating : 5}.0
                            </span>
                          </span>
                        </div>

                        <p className="text-lg sm:text-xl text-[#3b0059] leading-snug mb-3 m-0">
                          "{testimonial.feedback}"
                        </p>

                        <div className="flex items-center justify-between gap-4">
                          {testimonial.feedback_image ? (
                            <button
                              type="button"
                              onClick={() =>
                                setSelectedScreenshot({
                                  imageUrl: testimonial.feedback_image,
                                  clientName: testimonial.client_name,
                                  company: testimonial.company,
                                  rating: testimonial.rating,
                                })
                              }
                              className="text-xs font-semibold text-[#6d3299] hover:text-[#9400d4] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                            >
                              <ImageIcon size={13} />
                              <span>View proof screenshot</span>
                            </button>
                          ) : (
                            <Link
                              to="/feedback"
                              className="text-xs font-semibold text-[#6d3299] hover:text-[#9400d4] inline-flex items-center gap-1 transition-colors"
                            >
                              <span>Read full feedback</span>
                              <ArrowRight size={13} />
                            </Link>
                          )}
                        </div>
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 8. FAQ ACCORDION */}
      {faqs.length > 0 && (
        <section className="py-20 sm:py-28 bg-[#f8f2fc] border-b border-[#d8b4f0]/50">
          <div className="max-w-[820px] mx-auto px-5 sm:px-6">
            <div className="mb-12">
              <p className="eyebrow mb-3">Questions &amp; Answers</p>
              <h2 className="heading-xl mb-3">
                {settings.home_faqs_title || 'Frequently Asked Questions'}
              </h2>
              <p className="body-lead">
                {settings.home_faqs_desc || 'Everything you need to know about working together.'}
              </p>
            </div>

            <div className="border-b border-dashed border-[#d8b4f0]">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="kf-accordion-trigger"
                    >
                      <span className="pr-4">{faq.question}</span>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 text-[#6d3299] transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-[#9400d4]' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <div className="pb-6 text-[#582380] text-base leading-relaxed">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 9. BOTTOM CONVERSION CTA SECTION */}
      <section className="py-20 sm:py-28 bg-[#9400d4] text-center px-5 sm:px-6 relative overflow-hidden">
        <div className="max-w-3xl mx-auto relative z-10 flex flex-col items-center gap-6">
          <p className="eyebrow !text-[#f8f2fc] m-0">Free Ad Account &amp; CAPI Audit</p>
          <h2 className="display-l !text-white max-w-[16ch] m-0">
            {settings.cta_headline || 'Ready to Scale Your Facebook Ads With Reliable Data?'}
          </h2>
          <p className="body-lead !text-[#f3e8ff] max-w-xl mx-auto m-0">
            {settings.cta_text ||
              "Book a free consultation. I'll review your Pixel, Conversion API setup, and ad account structure to uncover lost revenue and map your scaling plan."}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link to={settings.cta_btn_1_link || '/contact'} className="btn-kf btn-kf-white">
              {settings.cta_btn_1_text || 'Book Free Ad Audit'} <ArrowRight size={16} />
            </Link>
            <Link
              to={settings.cta_btn_2_link || '/portfolio'}
              className="btn-kf btn-kf-outline-white"
            >
              {settings.cta_btn_2_text || 'View Case Studies'}
            </Link>
          </div>
        </div>
      </section>

      <FeedbackScreenshotModal
        isOpen={Boolean(selectedScreenshot)}
        onClose={() => setSelectedScreenshot(null)}
        imageUrl={selectedScreenshot?.imageUrl || ''}
        clientName={selectedScreenshot?.clientName}
        company={selectedScreenshot?.company}
        rating={selectedScreenshot?.rating}
      />
    </div>
  );
}
