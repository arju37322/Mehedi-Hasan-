import { ArrowRight, CheckCircle2, Layers, Server, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSettings } from '@/src/context/SettingsContext';
import { HeroAmbientBackdrop } from '@/src/components/common/HeroAmbientBackdrop';

export default function About() {
  const { settings } = useSettings();

  const coreSkills = settings.about_core_skills
    ? settings.about_core_skills.split(',').map((s) => s.trim()).filter(Boolean)
    : [
        'Facebook Ads Manager',
        'Conversion API (CAPI)',
        'Meta Pixel',
        'GTM Server-Side',
        'Event Deduplication',
        'Dynamic Retargeting',
        'ROAS Optimization',
      ];

  return (
    <div className="bg-[#ffffff] text-[#3b0059] min-h-screen">
      {/* 1. Centered White Editorial Header (Zero Portrait Photo) */}
      <section className="relative py-20 sm:py-28 bg-[#ffffff] border-b border-[#d8b4f0]/55 overflow-hidden">
        <HeroAmbientBackdrop variant="hero" />

        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 relative z-10">
          <div className="max-w-[820px] mx-auto text-center flex flex-col items-center">
            <p className="eyebrow mb-4">
              {settings.about_badge || 'Personal Background & Expertise'}
            </p>

            <h1 className="display-l m-0 mb-5">
              {settings.about_title || 'About Mehedi Arju'}
            </h1>

            <h2 className="font-serif-editorial italic text-xl sm:text-2xl text-[#9400d4] font-medium mb-6 m-0">
              {settings.about_subtitle || 'Facebook Ads & Server-Side Conversion API Specialist'}
            </h2>

            <p className="body-lead !text-[#3b0059] max-w-[62ch] mx-auto mb-9 m-0">
              {settings.about_text ||
                'I help e-commerce brands and service businesses stop wasting ad spend by pairing high-converting Facebook Ads with accurate server-side Conversion API (CAPI) tracking.'}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link to="/contact" className="btn-kf btn-kf-primary">
                <span>Book a Free Ad Audit</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/portfolio" className="btn-kf btn-kf-outline">
                <span>Explore Case Studies</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* 3-Column Performance Benchmarks Ledger */}
          <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-[#3b0059] mt-16 sm:mt-20 pt-2">
            {[
              { value: '3.8', suffix: 'x+', label: 'Average Facebook Ads ROAS' },
              { value: '9.4', suffix: '/10', label: 'Target Event Match Quality' },
              { value: '35', suffix: '%+', label: 'Average CPA Reduction After CAPI' },
            ].map((stat, idx) => (
              <div
                key={stat.label}
                className={`py-7 sm:pt-8 sm:pb-2 sm:pr-8 border-b sm:border-b-0 border-[#d8b4f0] ${
                  idx > 0 ? 'sm:border-l sm:pl-10' : ''
                }`}
              >
                <span className="font-display text-[clamp(2.6rem,5.5vw,4.4rem)] leading-[0.92] text-[#3b0059] font-mono-tabular block">
                  {stat.value}
                  <span className="text-[#9400d4]">{stat.suffix}</span>
                </span>
                <span className="text-sm sm:text-base text-[#6d3299] font-medium mt-2 block">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Methodology & Core Technical Stack Matrix (No Image) */}
      <section className="py-20 sm:py-28 bg-[#f8f2fc] border-b border-[#d8b4f0]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <div className="lg:col-span-6 space-y-6">
              <p className="eyebrow m-0">My Approach</p>
              <h2 className="heading-xl m-0">
                Clean conversion architecture before aggressive ad spend.
              </h2>
              <div className="body-lead !text-[#491d6b] space-y-5">
                <p className="m-0">
                  {settings.about_text_2 ||
                    "Ad performance starts with data quality. When browser pixels miss iOS or ad-blocked purchases, Meta optimizes blindly. I configure deduplicated CAPI tracking via GTM & Stape first—then build full-funnel campaigns designed to lower CPA and scale ROAS."}
                </p>
                <p className="m-0">
                  Every engagement combines clean server-side tracking engineering with structured creative testing, Advantage+ shopping campaigns, and transparent weekly reporting tied directly to store revenue.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-[6px] bg-[#280042] text-white p-7 sm:p-9 border border-[#7226a6] kf-halftone overflow-hidden">
                <div className="relative z-10">
                  <div className="pb-5 mb-6 border-b border-[#7226a6]">
                    <span className="font-sans-clean text-xs font-bold text-[#e9d5ff] uppercase tracking-[0.14em] block mb-1.5">
                      Core Competencies
                    </span>
                    <h3 className="heading-lg !text-white !text-2xl m-0">
                      Technical &amp; Media Buying Stack
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {coreSkills.map((skill) => (
                      <div
                        key={skill}
                        className="flex items-center gap-3 p-3.5 rounded-[4px] bg-[#3a005e] border border-[#7226a6]"
                      >
                        <CheckCircle2 size={16} className="text-[#e9d5ff] shrink-0" />
                        <span className="font-sans-clean text-sm font-medium text-white">
                          {skill}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Editorial 3 Pillars */}
      <section className="py-20 sm:py-28 bg-[#ffffff]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
          <div className="mb-12">
            <p className="eyebrow mb-3">How I Work</p>
            <h2 className="heading-xl m-0">Built on Tracking Precision &amp; Profitable Scale</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                index: '01',
                icon: Layers,
                title: 'Facebook Ads Strategy',
                desc: 'No guesswork. Every Facebook & Instagram campaign is backed by disciplined creative testing, audience research, and clear ROAS targets.',
              },
              {
                index: '02',
                icon: Server,
                title: 'Server Conversion API',
                desc: 'Resilient Browser Pixel and Conversion API (CAPI) setup with Event ID deduplication and 9.0+ Event Match Quality.',
              },
              {
                index: '03',
                icon: TrendingUp,
                title: 'Conversion Focused',
                desc: 'Optimizing every ad set around verified Purchases and qualified Leads—feeding clean conversion data back to Meta for lower CPA.',
              },
            ].map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.index}
                  className="kf-service-card p-7 sm:p-8 flex flex-col gap-4 group"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-[4px] bg-[#f8f2fc] border border-[#d8b4f0] text-[#9400d4] flex items-center justify-center group-hover:bg-[#3a005e] group-hover:border-[#7226a6] group-hover:text-white transition-colors">
                      <Icon size={18} />
                    </div>
                    <span className="font-mono-tabular text-xs font-bold text-[#9400d4] kf-sc-meta tracking-widest">
                      {pillar.index}
                    </span>
                  </div>
                  <h3 className="heading-lg !text-2xl kf-sc-title m-0 transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="font-serif-editorial text-[#491d6b] kf-sc-body text-base leading-relaxed m-0 transition-colors">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
