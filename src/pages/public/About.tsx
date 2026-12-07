import { Target, BarChart, Settings, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSettings } from '@/src/context/SettingsContext';

const DEFAULT_PORTRAIT = '/assets/aistudio/MY_pic_b5cc58a7.jpeg';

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

  const rawPortrait = settings.about_image;
  const aboutPortrait =
    !rawPortrait || rawPortrait === '/my-pic-website.png' ? DEFAULT_PORTRAIT : rawPortrait;

  return (
    <div className="bg-[#ffffff] min-h-screen">
      {/* Main Bio Split */}
      <section className="py-16 sm:py-24 bg-[#ffffff] border-b border-[#a9bddd]/45 relative overflow-hidden">
        <span
          className="kf-blob"
          style={{
            width: '170px',
            height: '170px',
            background: 'var(--ink-faint)',
            top: '8%',
            right: '6%',
            animationDuration: '10s',
          }}
        />
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column: Portrait */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, x: -16 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-5"
            >
              <div className="w-full max-w-md mx-auto aspect-[4/5] bg-[#f2f5fa] rounded-2xl overflow-hidden border border-[#a9bddd]/60 relative shadow-[0_24px_50px_-22px_rgba(14,31,74,0.3)] group">
                <img
                  src={aboutPortrait}
                  alt={settings.about_title || 'About Mehedi Hasan'}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>

            {/* Right Column: Bio Content */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="lg:col-span-7 space-y-6"
            >
              <p className="eyebrow">
                {settings.about_badge || 'Personal Background & Expertise'}
              </p>

              <h1 className="display-l">
                {settings.about_title || 'About Mehedi Arju'}
              </h1>

              <h2 className="text-xl sm:text-2xl font-medium italic text-[#e8552e]">
                {settings.about_subtitle || 'Facebook Ads & Server-Side Conversion API Specialist'}
              </h2>

              <div className="text-base sm:text-lg text-[#4a66a0] leading-[1.78] space-y-4 max-w-2xl">
                <p>
                  {settings.about_text ||
                    'I help e-commerce brands and service businesses stop wasting ad spend by pairing high-converting Facebook Ads with accurate server-side Conversion API (CAPI) tracking.'}
                </p>
                <p>
                  {settings.about_text_2 ||
                    "Ad performance starts with data quality. When browser pixels miss iOS or ad-blocked purchases, Meta optimizes blindly. I configure deduplicated CAPI tracking via GTM & Stape first—then build full-funnel campaigns designed to lower CPA and scale ROAS."}
                </p>
              </div>

              {/* Unboxed Competencies List with Typographic Separators */}
              <div className="pt-6 border-t border-dashed border-[#a9bddd]">
                <h3 className="eyebrow mb-3">Core Competencies</h3>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm sm:text-base font-medium text-[#1e3a6e]">
                  {coreSkills.map((skill, idx) => (
                    <span key={skill} className="inline-flex items-center gap-3">
                      <span>{skill}</span>
                      {idx < coreSkills.length - 1 && (
                        <span className="text-[#e8552e]" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4">
                <Link to="/contact" className="btn-kf btn-kf-primary">
                  Book a Free Ad Audit <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3 Pillars */}
      <section className="py-16 sm:py-24 bg-[#f2f5fa]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                icon: Target,
                title: 'Facebook Ads Strategy',
                desc: 'No guesswork. Every Facebook & Instagram campaign is backed by disciplined creative testing, audience research, and clear ROAS targets.',
              },
              {
                icon: Settings,
                title: 'Server Conversion API',
                desc: 'Resilient Browser Pixel and Conversion API (CAPI) setup with Event ID deduplication and 9.0+ Event Match Quality.',
              },
              {
                icon: BarChart,
                title: 'Conversion Focused',
                desc: 'Optimizing every ad set around verified Purchases and qualified Leads—feeding clean conversion data back to Meta for lower CPA.',
              },
            ].map((pillar, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className="bg-[#ffffff] p-7 sm:p-8 rounded-xl border border-[#a9bddd]/60 hover:border-[#1e3a6e] transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#0e1f4a] text-[#e9b85c] flex items-center justify-center mb-5 group-hover:bg-[#e8552e] group-hover:text-white transition-colors">
                  <pillar.icon className="h-6 w-6" />
                </div>
                <h3 className="heading-lg !text-2xl mb-3 group-hover:text-[#e8552e] transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-[#5b7cb8] text-sm sm:text-base leading-relaxed">
                  {pillar.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
