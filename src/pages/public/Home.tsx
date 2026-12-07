import { apiFetch } from '../../lib/api';
import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Star,
  ChevronDown,
  Image as ImageIcon,
  ZoomIn,
  CheckCircle2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { IntroVideoSection } from '@/src/components/home/IntroVideoSection';
import { FeedbackScreenshotModal } from '@/src/components/common/FeedbackScreenshotModal';
import { ClientLogoMark } from '@/src/components/common/ClientLogoMark';
import { useSettings } from '@/src/context/SettingsContext';

const DEFAULT_CYCLING_WORDS = ['Facebook Ads', 'Conversion API', 'Meta Tracking', 'Ad Funnels'];
const DEFAULT_PORTRAIT = '/assets/aistudio/MY_pic_b5cc58a7.jpeg';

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
      className="flex flex-row sm:flex-col items-baseline sm:items-start justify-between gap-2.5 py-5 sm:py-8 sm:pr-8 border-b sm:border-b-0 border-[#a9bddd] sm:not-first:pl-10 sm:not-first:border-l"
    >
      <span className="font-display text-[clamp(2.8rem,7vw,5.6rem)] leading-[0.9] text-[#1e3a6e] tracking-[-0.01em] font-mono-tabular">
        {decimals > 0 ? val.toFixed(decimals) : Math.round(val)}
        {suffix && <span className="text-[#e8552e]">{suffix}</span>}
      </span>
      <span className="text-sm sm:text-base text-[#5b7cb8] font-medium">{label}</span>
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
  const [wordVisible, setWordVisible] = useState(true);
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
        if (Array.isArray(data)) setProjects(data.slice(0, 3));
      })
      .catch(console.error);

    apiFetch('/api/testimonials')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setTestimonials(data.slice(0, 3));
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

  // Exact khalidfarhan.com 3rd-line fade animation: 2200ms cycle, 200ms opacity fade out -> swap -> fade in
  useEffect(() => {
    if (effectiveWords.length <= 1) return;
    let swapTimeout: ReturnType<typeof setTimeout> | undefined;
    const interval = setInterval(() => {
      setWordVisible(false);
      swapTimeout = setTimeout(() => {
        setWordIndex((prev) => (prev + 1) % effectiveWords.length);
        setWordVisible(true);
      }, 200);
    }, 2200);
    return () => {
      clearInterval(interval);
      if (swapTimeout) clearTimeout(swapTimeout);
    };
  }, [effectiveWords.length]);

  // Scroll trigger for Bento Results SVG draw animations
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
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const rawPortrait = settings.hero_image;
  const ctaAvatar =
    !rawPortrait || rawPortrait === '/my-pic-website.png' ? DEFAULT_PORTRAIT : rawPortrait;

  const heroLine1 = settings.hero_line_1?.trim() || 'Scale revenue';
  const heroLine2 = settings.hero_line_2?.trim() || 'with smarter';
  const activeCyclingWord = effectiveWords[wordIndex % effectiveWords.length];

  const featuredClients = clients.filter((c) => Number(c.featured) === 1 || c.featured === true);
  const standardClients = clients.filter((c) => Number(c.featured) !== 1 && c.featured !== true);

  return (
    <div className="flex flex-col min-h-screen bg-[#ffffff] text-[#1e3a6e]">
      {/* 1. HERO SECTION (Exact khalidfarhan.com centered typographic hero with blinking dot, 200ms fade word cycle, & avatar inside primary button) */}
      <section className="relative bg-[#ffffff] pt-16 pb-14 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-22 overflow-hidden border-b border-[#a9bddd]/45">
        {/* Drifting Blobs matching khalidfarhan.com */}
        <span
          className="kf-blob"
          style={{
            width: '220px',
            height: '220px',
            background: 'var(--ink-faint)',
            top: '8%',
            right: '8%',
            animationDuration: '9s',
          }}
        />
        <span
          className="kf-blob"
          style={{
            width: '120px',
            height: '120px',
            background: 'var(--wave)',
            bottom: '16%',
            right: '18%',
            animationDuration: '7s',
            animationDelay: '1.5s',
          }}
        />
        <span
          className="kf-blob"
          style={{
            width: '86px',
            height: '86px',
            background: 'var(--gold)',
            top: '36%',
            left: '7%',
            animationDuration: '11s',
            animationDelay: '2.5s',
          }}
        />

        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 relative z-10">
          {/* Centered Single-Column Core matching khalidfarhan.com */}
          <div className="max-w-[820px] mx-auto flex flex-col items-center text-center gap-6 sm:gap-7">
            {/* Location / Role Kicker with brisk blinking status dot matching khalidfarhan.com */}
            <div className="inline-flex items-center justify-center gap-2">
              <span
                className="kf-live-dot"
                style={{
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                  background: 'var(--ink-soft)',
                  display: 'inline-block',
                  flexShrink: 0,
                  animation: 'kf-live-blink 1.1s ease-in-out infinite',
                }}
                aria-hidden="true"
              />
              <span
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontSize: '1.05rem',
                  color: 'var(--ink-soft)',
                }}
              >
                {settings.hero_badge || 'Facebook Ads & Conversion API Specialist'}
              </span>
            </div>

            {/* 3-line stacked Anton headline with exact khalidfarhan.com 200ms opacity transition */}
            <h1 style={{ margin: 0 }}>
              <span className="display-l" style={{ display: 'block' }}>
                {heroLine1}
              </span>
              <span className="display-l" style={{ display: 'block' }}>
                {heroLine2}
              </span>
              <span
                className="display-l accent"
                style={{
                  display: 'block',
                  color: 'var(--ink-soft)',
                  opacity: wordVisible ? 1 : 0,
                  transition: 'opacity 200ms',
                }}
              >
                {activeCyclingWord}
              </span>
            </h1>

            <p className="body-lead !text-[#1e3a6e] max-w-[560px] mx-auto">
              {settings.hero_description ||
                'I help e-commerce brands and service businesses cut wasted ad spend and scale profitable sales with Facebook Ads powered by accurate server-side Conversion API (CAPI) tracking.'}
            </p>

            {/* Centered Dual Pill CTAs with small circular portrait inside Primary CTA */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
              <Link
                to={settings.hero_cta_1_link || '/contact'}
                className="btn-kf btn-kf-primary !pl-2.5"
              >
                <span className="w-[30px] h-[30px] rounded-full bg-[#a9bddd] shrink-0 overflow-hidden flex items-center justify-center">
                  <img
                    src={ctaAvatar}
                    alt={settings.site_name || 'Mehedi Arju'}
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                </span>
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
          </div>

          {/* Hero Bottom Infinite Marquee Strip matching khalidfarhan.com */}
          <div className="mt-16 sm:mt-20 pt-6 border-t border-[#a9bddd]/40">
            <div className="relative w-full overflow-hidden hpm-mask">
              <div className="marquee-inner gap-10 sm:gap-14 py-1">
                {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-10 sm:gap-14 shrink-0 text-sm sm:text-base font-medium text-[#5b7cb8]"
                  >
                    <span className="whitespace-nowrap">{item}</span>
                    <span className="text-[#e8552e]" aria-hidden="true">
                      ·
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUR CLIENTS LOGO WALL SECTION ("oc halftone" from khalidfarhan.com, manageable from Admin Dashboard) */}
      <section className="py-16 sm:py-24 bg-[#0e1f4a] text-white border-b border-[#2e4f8c]/55 kf-halftone overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 relative z-10">
          {/* Two-column editorial header matching khalidfarhan.com */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-12 items-end pb-8 border-b border-[#a9bddd]/25">
            <div className="md:col-span-6">
              <h2 className="heading-xl !text-white m-0">
                {settings.clients_section_title || 'Our clients'}
              </h2>
            </div>
            <div className="md:col-span-6 md:text-right">
              <p className="body-lead !text-[#a9bddd] text-base sm:text-lg max-w-[44ch] md:ml-auto m-0">
                {settings.clients_section_subtitle ||
                  'Trusted by ambitious brands and businesses worldwide.'}
              </p>
            </div>
          </div>

          {clients.length > 0 ? (
            <div className="pt-10 sm:pt-12 space-y-10">
              {/* Featured Top Row (.oc-lead) */}
              {featuredClients.length > 0 && (
                <div
                  className={`flex flex-wrap items-center justify-center sm:justify-between gap-x-10 gap-y-8 ${
                    standardClients.length > 0 ? 'pb-10 border-b border-[#a9bddd]/20' : ''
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

              {/* Standard Logo Wall (.oc-rest) */}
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
                  className="py-4 px-3 rounded-lg border border-[#2e4f8c] bg-[#14264f]/70 text-xs font-medium tracking-wide text-[#a9bddd]"
                >
                  {platform}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. AUTHORITY POSITIONING & ANIMATED LEDGER */}
      <section className="py-20 sm:py-28 bg-[#ffffff] border-b border-[#a9bddd]/45">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7"
            >
              <p className="eyebrow mb-4">Why Ads + CAPI Together</p>
              <h2 className="heading-xl max-w-[16ch]">
                Great creatives fail without clean conversion data.
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-5 flex flex-col items-start gap-7 pt-1"
            >
              <p className="body-lead">
                {settings.about_text ||
                  "Most ad accounts waste 25–35% of their budget because browser pixels miss iOS and ad-blocked purchases. I rebuild your tracking foundation with server-side Conversion API (CAPI) first—then launch and scale Facebook Ads trained on real revenue."}
              </p>
              <Link to="/services" className="btn-kf btn-kf-primary">
                Explore Ad &amp; CAPI Services <ArrowRight size={16} />
              </Link>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 mt-14 sm:mt-20 border-t border-[#1e3a6e]">
            <AnimatedLedgerStat target={3.8} decimals={1} suffix="x+" label="Average Facebook Ads ROAS" />
            <AnimatedLedgerStat target={9.4} decimals={1} suffix="/10" label="Target Event Match Quality" />
            <AnimatedLedgerStat target={35} suffix="%+" label="Lower CPA After CAPI Fix" />
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE 3-STEP SYSTEM ("wwd" section) */}
      <section className="py-20 sm:py-28 bg-[#f2f5fa] border-b border-[#a9bddd]/45 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            {/* Left Interactive Display Tabs */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="eyebrow mb-4">My 3-Step Growth System</p>
              <ol className="list-none m-0 p-0 border-t border-[#1e3a6e]">
                {WWD_PILLARS.map((pillar, idx) => {
                  const isActive = activeWwd === idx;
                  return (
                    <li key={pillar.id}>
                      <button
                        type="button"
                        onClick={() => setActiveWwd(idx)}
                        className="w-full text-left py-7 border-b border-[#a9bddd] cursor-pointer group focus:outline-none"
                      >
                        <span
                          className={`block font-display uppercase text-[clamp(2.2rem,4.4vw,3.7rem)] leading-[0.94] transition-all duration-300 ${
                            isActive
                              ? 'text-[#1e3a6e] translate-x-2.5'
                              : 'text-[#a9bddd] group-hover:text-[#1e3a6e]'
                          }`}
                        >
                          {pillar.title}
                        </span>
                        <span
                          className={`block text-[1.02rem] leading-relaxed text-[#4a66a0] max-w-[40ch] overflow-hidden transition-all duration-300 ${
                            isActive ? 'max-h-36 opacity-100 mt-3.5' : 'max-h-0 opacity-0 mt-0'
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

            {/* Right Animated Stage & Live Services List */}
            <div className="lg:col-span-6 flex flex-col">
              <div className="bg-[#ffffff] border border-[#a9bddd] p-6 sm:p-8 shadow-[0_24px_48px_-32px_rgba(14,31,74,0.35)] flex flex-col gap-7 flex-1">
                {/* Dark Abyss Animated Vector Stage */}
                <div
                  key={activeWwd}
                  className="aspect-[16/10] bg-[#0e1f4a] rounded overflow-hidden flex items-center justify-center p-5 wwd-anim-in"
                >
                  {activeWwd === 0 && (
                    <svg viewBox="0 0 360 210" className="w-full h-full" aria-hidden="true">
                      <line x1="30" y1="176" x2="330" y2="176" stroke="#2e4f8c" strokeWidth="1.5" />
                      <line x1="30" y1="130" x2="330" y2="130" stroke="#2e4f8c" strokeWidth="1" strokeDasharray="3 4" />
                      <line x1="30" y1="84" x2="330" y2="84" stroke="#2e4f8c" strokeWidth="1" strokeDasharray="3 4" />
                      <rect x="48" y="138" width="28" height="38" rx="3" fill="#3d6bb5" className="d-bar" style={{ animationDelay: '60ms' }} />
                      <rect x="98" y="114" width="28" height="62" rx="3" fill="#3d6bb5" className="d-bar" style={{ animationDelay: '140ms' }} />
                      <rect x="148" y="96" width="28" height="80" rx="3" fill="#3d6bb5" className="d-bar" style={{ animationDelay: '220ms' }} />
                      <rect x="198" y="72" width="28" height="104" rx="3" fill="#5b7cb8" className="d-bar" style={{ animationDelay: '300ms' }} />
                      <rect x="248" y="48" width="28" height="128" rx="3" fill="#e8552e" className="d-bar" style={{ animationDelay: '380ms' }} />
                      <path
                        d="M 62 132 L 112 108 L 162 90 L 212 64 L 262 36 L 308 26"
                        className="d-line"
                      />
                      <circle cx="308" cy="26" r="6" fill="#e9b85c" className="d-dot" />
                    </svg>
                  )}

                  {activeWwd === 1 && (
                    <svg viewBox="0 0 360 210" className="w-full h-full" aria-hidden="true">
                      <rect x="28" y="24" width="304" height="162" rx="8" fill="#14264f" stroke="#2e4f8c" strokeWidth="1.5" />
                      <circle cx="48" cy="42" r="4" fill="#e8552e" />
                      <circle cx="62" cy="42" r="4" fill="#e9b85c" />
                      <circle cx="76" cy="42" r="4" fill="#5b7cb8" />
                      <g className="wwd-anim-in">
                        <rect x="46" y="66" width="130" height="12" rx="3" fill="#3d6bb5" />
                        <rect x="190" y="66" width="76" height="12" rx="3" fill="#e9b85c" />
                      </g>
                      <g className="wwd-anim-in" style={{ animationDelay: '140ms' }}>
                        <rect x="46" y="92" width="160" height="12" rx="3" fill="#5b7cb8" />
                        <rect x="220" y="92" width="54" height="12" rx="3" fill="#e8552e" />
                      </g>
                      <g className="wwd-anim-in" style={{ animationDelay: '260ms' }}>
                        <rect x="46" y="118" width="110" height="12" rx="3" fill="#3d6bb5" />
                        <rect x="168" y="118" width="90" height="12" rx="3" fill="#ffffff" opacity="0.85" />
                        <rect x="266" y="118" width="7" height="12" className="d-cursor" />
                      </g>
                      <circle cx="294" cy="146" r="18" fill="#e8552e" className="d-sale" style={{ transformOrigin: '294px 146px' }} />
                      <path d="M 286 146 L 292 152 L 303 140" className="d-check" />
                    </svg>
                  )}

                  {activeWwd === 2 && (
                    <svg viewBox="0 0 360 210" className="w-full h-full" aria-hidden="true">
                      <path
                        d="M 55 34 L 305 34 L 245 100 L 115 100 Z"
                        className="d-funnel"
                      />
                      <path
                        d="M 115 108 L 245 108 L 205 162 L 155 162 Z"
                        className="d-funnel"
                        style={{ animationDelay: '220ms' }}
                      />
                      <circle cx="110" cy="60" r="6" fill="#e9b85c" className="d-dot" style={{ animationDelay: '350ms' }} />
                      <circle cx="180" cy="68" r="7" fill="#5b7cb8" className="d-dot" style={{ animationDelay: '480ms' }} />
                      <circle cx="245" cy="58" r="6" fill="#e9b85c" className="d-dot" style={{ animationDelay: '600ms' }} />
                      <circle cx="180" cy="134" r="20" fill="#e8552e" className="d-sale" style={{ transformOrigin: '180px 134px' }} />
                      <path d="M 171 134 L 177 140 L 190 127" className="d-check" />
                    </svg>
                  )}
                </div>

                {/* Live Services Directory Links with Rotating Circular Arrows */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="eyebrow">
                      {settings.home_services_title || 'Services & Capabilities'}
                    </span>
                    <Link
                      to="/services"
                      className="text-xs font-semibold text-[#e8552e] hover:underline"
                    >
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
                          className={`flex items-center justify-between gap-4 py-4 px-1 border-b border-[#a9bddd] text-[#1e3a6e] hover:pl-3 hover:text-[#e8552e] transition-all duration-200 group ${
                            idx === 0 ? 'border-t border-t-[#1e3a6e]' : ''
                          }`}
                        >
                          <span className="text-lg sm:text-xl font-medium leading-tight">
                            {service.title}
                          </span>
                          <span className="w-10 h-10 rounded-full border border-[#a9bddd] inline-flex items-center justify-center text-[#1e3a6e] shrink-0 transition-all duration-200 group-hover:bg-[#e8552e] group-hover:border-[#e8552e] group-hover:text-white group-hover:rotate-45">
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

      {/* 5. INTRO VIDEO SECTION */}
      {settings.intro_video_enabled !== 'false' && (
        <IntroVideoSection
          title={settings.intro_video_title || 'Watch My Intro'}
          subtitle={
            settings.intro_video_subtitle || 'Learn more about how I can help your business grow'
          }
          videoUrl={settings.intro_video_url}
          posterUrl={settings.intro_video_poster}
        />
      )}

      {/* 6. RESULTS THAT SPEAK FOR THEMSELVES ("rw" Dark Abyss Bento Grid from khalidfarhan.com) */}
      <section
        ref={resultsRef}
        className="py-20 sm:py-28 bg-[#0e1f4a] text-white border-b border-[#2e4f8c]/55 kf-halftone overflow-hidden"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p className="eyebrow !text-[#e9b85c] mb-3">Proof & Impact</p>
              <h2 className="heading-xl !text-white m-0">
                {settings.home_portfolio_title || 'Results that speak for themselves'}
              </h2>
            </div>
            <Link to="/portfolio" className="btn-kf btn-kf-outline-white self-start sm:self-auto">
              All case studies <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* Tile A: Animated SVG Line Chart */}
            <Link
              to="/portfolio"
              className={`rw-tile ${resultsVisible ? 'in' : ''} md:col-span-6 bg-[#14264f] border border-[#2e4f8c] hover:border-[#e9b85c] rounded-md overflow-hidden flex flex-col transition-all duration-500 ${
                resultsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
            >
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div className="flex justify-between items-baseline mb-4">
                  <span className="text-xs uppercase tracking-widest text-[#a9bddd]">
                    Attributed Purchases
                  </span>
                  <strong className="font-display font-normal text-3xl text-white">+180%</strong>
                </div>
                <svg viewBox="0 0 320 130" className="w-full h-auto block" aria-hidden="true">
                  <line x1="10" x2="310" y1="32" y2="32" stroke="#2e4f8c" strokeDasharray="2 4" />
                  <line x1="10" x2="310" y1="65" y2="65" stroke="#2e4f8c" strokeDasharray="2 4" />
                  <line x1="10" x2="310" y1="98" y2="98" stroke="#2e4f8c" strokeDasharray="2 4" />
                  <path
                    d="M10,110 L60,102 L110,88 L160,72 L210,54 L260,36 L310,18 L310,130 L10,130 Z"
                    fill="#3d6bb5"
                    opacity="0.22"
                  />
                  <path
                    d="M10,110 L60,102 L110,88 L160,72 L210,54 L260,36 L310,18"
                    fill="none"
                    stroke="#e9b85c"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="rw-draw"
                  />
                  <circle cx="310" cy="18" r="5" fill="#e9b85c" />
                </svg>
                <div className="flex justify-between text-[11px] text-[#a9bddd] mt-2">
                  <span>Month 1</span>
                  <span>Month 6</span>
                </div>
              </div>
              <div className="px-5 py-3.5 border-t border-[#2e4f8c] flex items-center justify-between text-sm">
                <span className="text-white">E-Commerce Apparel Brand</span>
                <span className="text-[#e9b85c] inline-flex items-center gap-1">
                  Facebook Ads + CAPI <ArrowUpRight size={14} />
                </span>
              </div>
            </Link>

            {/* Tile B: ROAS Before vs After */}
            <Link
              to="/portfolio"
              style={{ transitionDelay: '90ms' }}
              className={`rw-tile ${resultsVisible ? 'in' : ''} md:col-span-3 bg-[#14264f] border border-[#2e4f8c] hover:border-[#e9b85c] rounded-md overflow-hidden flex flex-col transition-all duration-500 ${
                resultsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
            >
              <div className="p-6 flex-1 flex flex-col items-center justify-center text-center">
                <span className="text-xs uppercase tracking-widest text-[#a9bddd] mb-4">
                  Facebook Ads ROAS
                </span>
                <div className="flex items-center gap-3">
                  <span className="font-display text-3xl text-[#a9bddd] line-through decoration-[#e8552e] decoration-[3px]">
                    1.4x
                  </span>
                  <ArrowRight size={22} className="text-[#e9b85c]" />
                  <span className="font-display text-5xl text-white leading-none">4.2x</span>
                </div>
                <p className="text-sm text-[#a9bddd] mt-4 max-w-[20ch]">
                  Creative testing & CAPI attribution in 60 days.
                </p>
              </div>
              <div className="px-5 py-3.5 border-t border-[#2e4f8c] flex items-center justify-between text-sm">
                <span className="text-white">ROAS Lift</span>
                <span className="text-[#e9b85c] inline-flex items-center gap-1">
                  Facebook Ads <ArrowUpRight size={14} />
                </span>
              </div>
            </Link>

            {/* Tile C: Animated Bar Match Quality */}
            <Link
              to="/portfolio"
              style={{ transitionDelay: '160ms' }}
              className={`rw-tile ${resultsVisible ? 'in' : ''} md:col-span-3 bg-[#14264f] border border-[#2e4f8c] hover:border-[#e9b85c] rounded-md overflow-hidden flex flex-col transition-all duration-500 ${
                resultsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
            >
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div className="flex justify-between items-baseline mb-4">
                  <span className="text-xs uppercase tracking-widest text-[#a9bddd]">
                    Event Match Quality
                  </span>
                  <strong className="font-display font-normal text-3xl text-white">9.4/10</strong>
                </div>
                <div className="rw-bars flex items-end gap-2 h-28 pt-2">
                  {[35, 48, 60, 74, 86, 100].map((h, i) => (
                    <span
                      key={i}
                      style={{
                        height: `${h}%`,
                        animationDelay: `${i * 75}ms`,
                      }}
                      className={`flex-1 rounded-t-sm ${
                        i === 5 ? 'bg-[#e8552e]' : 'bg-[#3d6bb5]'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div className="px-5 py-3.5 border-t border-[#2e4f8c] flex items-center justify-between text-sm">
                <span className="text-white">Purchase Event</span>
                <span className="text-[#e9b85c] inline-flex items-center gap-1">
                  Conversion API <ArrowUpRight size={14} />
                </span>
              </div>
            </Link>

            {/* Dynamic Case Studies from API */}
            {projects.map((project, idx) => (
              <Link
                key={project.id}
                to={`/portfolio/${project.slug}`}
                style={{ transitionDelay: `${(idx + 3) * 70}ms` }}
                className={`rw-tile ${resultsVisible ? 'in' : ''} md:col-span-4 bg-[#14264f] border border-[#2e4f8c] hover:border-[#e9b85c] rounded-md overflow-hidden flex flex-col group transition-all duration-500 ${
                  resultsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                }`}
              >
                <div className="p-6 flex-1 flex flex-col justify-between gap-3">
                  {project.category && (
                    <span className="text-xs uppercase tracking-widest text-[#e9b85c]">
                      {project.category}
                    </span>
                  )}
                  <h3 className="text-xl font-semibold text-white group-hover:text-[#e9b85c] transition-colors leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#a9bddd] line-clamp-2">
                    {project.description || project.subtitle || project.client}
                  </p>
                </div>
                <div className="px-5 py-3.5 border-t border-[#2e4f8c] flex items-center justify-between text-sm">
                  <span className="text-white truncate pr-2">{project.client || 'Case Study'}</span>
                  <span className="text-[#e9b85c] inline-flex items-center gap-1 shrink-0">
                    Read <ArrowUpRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CLIENT FEEDBACK SECTION */}
      {testimonials.length > 0 && (
        <section className="py-20 sm:py-28 bg-[#ffffff] border-b border-[#a9bddd]/45">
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
              <p className="body-lead max-w-md">
                {settings.home_testimonials_desc ||
                  'Trusted by founders and business owners worldwide.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((testimonial, idx) => (
                <motion.div
                  key={testimonial.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="bg-[#f2f5fa] p-6 sm:p-7 rounded-xl border border-[#a9bddd]/50 flex flex-col justify-between hover:border-[#1e3a6e] transition-colors group"
                >
                  <div>
                    <div className="flex items-center gap-3.5 mb-5 pb-4 border-b border-[#a9bddd]/40">
                      {testimonial.photo ? (
                        <img
                          src={testimonial.photo}
                          alt={testimonial.client_name}
                          className="w-12 h-12 rounded-full object-cover border border-[#a9bddd] shrink-0"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-[#1e3a6e] text-white font-bold flex items-center justify-center shrink-0">
                          {testimonial.client_name
                            ? testimonial.client_name.charAt(0).toUpperCase()
                            : 'C'}
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-[#1e3a6e] text-base leading-snug truncate">
                            {testimonial.client_name}
                          </h4>
                          {testimonial.feedback_image && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#e8552e] shrink-0">
                              <CheckCircle2 size={12} /> Proof
                            </span>
                          )}
                        </div>
                        {testimonial.company && (
                          <p className="text-xs text-[#5b7cb8] truncate mt-0.5">
                            {testimonial.company}
                          </p>
                        )}
                        <div className="flex items-center gap-0.5 mt-1">
                          {[1, 2, 3, 4, 5].map((starVal) => (
                            <Star
                              key={starVal}
                              size={13}
                              className={
                                starVal <=
                                (testimonial.rating !== undefined ? testimonial.rating : 5)
                                  ? 'text-[#e9b85c] fill-[#e9b85c]'
                                  : 'text-[#a9bddd]'
                              }
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    <p className="text-[#1e3a6e] leading-relaxed italic text-base mb-4">
                      "{testimonial.feedback}"
                    </p>
                  </div>

                  {testimonial.feedback_image && (
                    <div className="pt-3 border-t border-[#a9bddd]/40">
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
                        className="text-xs font-semibold text-[#e8552e] hover:underline inline-flex items-center gap-1.5"
                      >
                        <ImageIcon size={13} />
                        <span>View Proof Screenshot</span>
                        <ZoomIn size={12} />
                      </button>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. FAQ ACCORDION (Dashed Editorial Style matching khalidfarhan.com) */}
      {faqs.length > 0 && (
        <section className="py-20 sm:py-28 bg-[#f2f5fa] border-b border-[#a9bddd]/45">
          <div className="max-w-[820px] mx-auto px-5 sm:px-6">
            <div className="mb-12">
              <p className="eyebrow mb-3">Questions & Answers</p>
              <h2 className="heading-xl mb-3">
                {settings.home_faqs_title || 'Frequently Asked Questions'}
              </h2>
              <p className="body-lead">
                {settings.home_faqs_desc || 'Everything you need to know about working together.'}
              </p>
            </div>

            <div className="border-b border-dashed border-[#a9bddd]">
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
                        className={`shrink-0 text-[#5b7cb8] transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-[#e8552e]' : ''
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
                          <div className="pb-6 text-[#5b7cb8] text-base leading-relaxed">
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

      {/* 9. BOTTOM CTA SECTION */}
      <section className="py-20 sm:py-28 bg-[#0e1f4a] text-center px-5 sm:px-6 kf-halftone relative overflow-hidden">
        <div className="max-w-3xl mx-auto relative z-10">
          <p className="eyebrow !text-[#e9b85c] mb-4">Free Ad Account &amp; CAPI Audit</p>
          <h2 className="display-l !text-white mb-6">
            {settings.cta_headline || 'Ready to Scale Your Facebook Ads With Reliable Data?'}
          </h2>
          <p className="body-lead !text-[#a9bddd] mb-10 max-w-xl mx-auto">
            {settings.cta_text ||
              "Book a free consultation. I'll review your Pixel, Conversion API setup, and ad account structure to uncover lost revenue and map your scaling plan."}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to={settings.cta_btn_1_link || '/contact'} className="btn-kf btn-kf-ember">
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
