import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';

interface IntroVideoSectionProps {
  title?: string;
  subtitle?: string;
  videoUrl?: string;
  posterUrl?: string;
}

const DEFAULT_POSTER = '/assets/aistudio/MY_pic_b5cc58a7.jpeg';

const VIDEO_TOPICS = [
  {
    index: '01',
    title: 'Server-Side Conversion API Architecture',
    detail: 'How GTM server containers & Event ID deduplication restore lost iOS conversion signals.',
    to: '/services',
  },
  {
    index: '02',
    title: 'Full-Funnel Facebook Ads Structure',
    detail: 'Structuring Advantage+ shopping, creative testing, and retargeting around real profit.',
    to: '/portfolio',
  },
  {
    index: '03',
    title: '9.0+ Event Match Quality Audits',
    detail: 'What I inspect in the first 15 minutes inside your Meta Events Manager & Ads Manager.',
    to: '/contact',
  },
];

export const IntroVideoSection: React.FC<IntroVideoSectionProps> = ({
  title = 'Watch My Intro',
  subtitle = 'Learn how Facebook Ads and server-side Conversion API work together to scale your sales.',
  videoUrl,
  posterUrl,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const getEmbedUrl = (url?: string) => {
    if (!url) return null;
    try {
      if (url.includes('youtube.com/watch')) {
        const urlObj = new URL(url);
        const v = urlObj.searchParams.get('v');
        if (v) return `https://www.youtube-nocookie.com/embed/${v}?autoplay=1&rel=0`;
      }
      if (url.includes('youtu.be/')) {
        const id = url.split('youtu.be/')[1]?.split('?')[0];
        if (id) return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
      }
      if (url.includes('youtube.com/embed/')) {
        return url.includes('?') ? `${url}&autoplay=1` : `${url}?autoplay=1`;
      }
      if (url.includes('vimeo.com/')) {
        const id = url.split('vimeo.com/')[1]?.split('?')[0];
        if (id) return `https://player.vimeo.com/video/${id}?autoplay=1`;
      }
    } catch (e) {
      console.error(e);
    }
    return null;
  };

  const embedUrl = getEmbedUrl(videoUrl);
  const isDirectVideo =
    videoUrl &&
    (videoUrl.endsWith('.mp4') || videoUrl.endsWith('.webm') || videoUrl.includes('/uploads/'));

  const effectivePoster =
    !posterUrl || posterUrl === '/my-pic-website.png' ? DEFAULT_POSTER : posterUrl;

  return (
    <section className="py-20 sm:py-28 bg-[#3b0059] text-white border-b border-[#7226a6]/50 relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="eyebrow !text-[#e9d5ff] mb-3">Introduction</p>
            <h2 className="heading-xl !text-white m-0">{title}</h2>
            <p className="text-[#e9d5ff] text-base sm:text-lg mt-3 max-w-xl m-0 leading-relaxed">
              {subtitle}
            </p>
          </div>
          <Link to="/contact" className="btn-kf btn-kf-outline-white self-start sm:self-auto">
            Book Strategy Call <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left 7fr: Featured 16:9 Video Stage */}
          <div className="lg:col-span-7">
            <div className="relative w-full aspect-video rounded-[4px] overflow-hidden bg-[#280042] border border-[#7226a6] shadow-[0_24px_48px_-20px_rgba(30,0,50,0.65)] group">
              {embedUrl ? (
                isPlaying ? (
                  <iframe
                    src={embedUrl}
                    title={title}
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsPlaying(true)}
                    aria-label={`Play ${title}`}
                    className="w-full h-full cursor-pointer relative flex items-center justify-center bg-[#280042] border-0 p-0"
                  >
                    <img
                      src={effectivePoster}
                      alt={title}
                      className="w-full h-full object-cover object-top opacity-80 group-hover:opacity-95 group-hover:scale-[1.03] transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-[#280042]/35 group-hover:bg-[#280042]/20 transition-colors" />
                    <span className="relative z-10 w-[76px] h-[76px] rounded-full bg-[#9400d4] text-white flex items-center justify-center shadow-[0_10px_24px_-8px_rgba(0,0,0,0.55)] group-hover:scale-110 transition-transform duration-200 border border-white/30">
                      <Play size={28} className="fill-white translate-x-0.5" />
                    </span>
                  </button>
                )
              ) : isDirectVideo && videoUrl ? (
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster={effectivePoster}
                  src={videoUrl}
                  className="w-full h-full object-cover"
                >
                  Your browser does not support the video tag.
                </video>
              ) : (
                <Link
                  to="/contact"
                  className="w-full h-full relative flex flex-col justify-between p-6 sm:p-9 bg-[#280042] kf-halftone group"
                >
                  <div className="flex items-center justify-between relative z-10">
                    <span className="font-mono-tabular text-xs font-semibold uppercase tracking-widest text-[#e9d5ff]">
                      1-on-1 Strategy Walkthrough
                    </span>
                    <span className="text-xs font-medium text-[#d8b4f0]">
                      20-Min Ad &amp; CAPI Audit
                    </span>
                  </div>

                  <div className="my-auto py-4 relative z-10">
                    <h3 className="heading-lg !text-white !text-2xl sm:!text-3xl mb-3">
                      Book a Live Ad Account &amp; Conversion API Audit
                    </h3>
                    <p className="text-sm sm:text-base text-[#e9d5ff] max-w-md leading-relaxed m-0">
                      See how server-side CAPI deduplication &amp; structured creative testing eliminate wasted ad spend.
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-[#7226a6] relative z-10">
                    <span className="text-sm font-semibold text-white group-hover:text-[#e9d5ff] transition-colors">
                      Schedule Your Walkthrough
                    </span>
                    <span className="w-11 h-11 rounded-full bg-[#9400d4] text-white flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform border border-white/25">
                      <ArrowRight size={18} />
                    </span>
                  </div>
                </Link>
              )}
            </div>
          </div>

          {/* Right 5fr: Editorial Topic Breakdown */}
          <div className="lg:col-span-5 flex flex-col">
            {VIDEO_TOPICS.map((topic, idx) => (
              <Link
                key={topic.index}
                to={topic.to}
                className={`group py-6 border-b border-[#7226a6] flex items-start gap-5 transition-colors ${
                  idx === 0 ? 'border-t border-t-[#7226a6]' : ''
                }`}
              >
                <span className="font-mono-tabular text-xs font-semibold text-[#e9d5ff] pt-1 shrink-0">
                  {topic.index}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg sm:text-xl font-medium text-white group-hover:text-[#e9d5ff] transition-colors leading-snug mb-1.5">
                    {topic.title}
                  </h3>
                  <p className="text-sm text-[#d8b4f0] leading-relaxed m-0">{topic.detail}</p>
                </div>
                <ArrowRight
                  size={16}
                  className="text-[#d8b4f0] group-hover:text-white group-hover:translate-x-1 transition-all shrink-0 mt-1"
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
