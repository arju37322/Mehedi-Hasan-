import { Target, BarChart, Settings, ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/src/components/ui/Button';
import { motion } from 'framer-motion';
import { useSettings } from '@/src/context/SettingsContext';

export default function About() {
  const { settings } = useSettings();

  const coreSkills = settings.about_core_skills 
    ? settings.about_core_skills.split(',').map(s => s.trim()).filter(Boolean) 
    : ['Meta Ads Manager', 'Conversion API', 'Meta Pixel', 'Google Analytics 4', 'Google Tag Manager', 'Retargeting', 'ROAS Optimization'];

  return (
    <div className="py-12 sm:py-16 md:py-24 bg-white min-h-screen relative overflow-hidden">
      {/* Subtle background ambient gradients */}
      <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-emerald-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 max-w-6xl relative z-10">
        <div className="flex flex-col lg:flex-row gap-8 sm:gap-12 lg:gap-16 items-center mb-16 sm:mb-20 md:mb-24">
          
          {/* Left Column: Profile Photo with entrance effect */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.92, x: -20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2"
          >
            <div className="w-full max-w-md mx-auto aspect-square bg-slate-100 rounded-2xl sm:rounded-[2rem] overflow-hidden border border-slate-200 relative flex items-center justify-center shadow-lg group">
              {settings.about_image ? (
                <img 
                  src={settings.about_image} 
                  alt="About Mehedi Hasan" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              ) : (
                <div className="text-slate-400 text-center p-6 sm:p-8">
                  <p className="font-medium text-lg mb-2">Profile Image</p>
                  <p className="text-sm">Configure About Image URL in Admin Settings.</p>
                </div>
              )}
            </div>
          </motion.div>
          
          {/* Right Column: Bio Content */}
          <motion.div 
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="w-full lg:w-1/2 space-y-5 sm:space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-semibold shadow-xs">
              <Sparkles size={14} className="text-emerald-600" />
              <span>{settings.about_badge || "Personal Background & Expertise"}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 break-words leading-tight tracking-tight">
              {settings.about_title || "About Mehedi Hasan"}
            </h1>
            <h2 className="text-lg sm:text-xl font-semibold text-emerald-700">
              {settings.about_subtitle || "Digital Marketer & Meta Ads Tracking Specialist"}
            </h2>
            
            <div className="text-base sm:text-lg text-slate-600 leading-relaxed space-y-4">
              <p>
                {settings.about_text || "I help businesses generate better results through strategic Meta Ads, accurate tracking, and data-driven digital marketing."}
              </p>
              <p>
                {settings.about_text_2 || "My approach is centered around measurable business growth. Traffic and clicks are meaningless without conversions and a strong return on ad spend (ROAS)."}
              </p>
            </div>
            
            <div className="pt-4 sm:pt-6 border-t border-slate-100">
              <h3 className="text-xs sm:text-sm font-bold text-slate-900 uppercase tracking-wider mb-3 sm:mb-4">
                Core Competencies
              </h3>
              <div className="flex flex-wrap gap-2">
                {coreSkills.map((skill, idx) => (
                  <motion.span 
                    key={skill}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35, delay: 0.2 + idx * 0.04 }}
                    whileHover={{ scale: 1.05 }}
                    className="bg-slate-100 hover:bg-emerald-50 hover:text-emerald-800 hover:border-emerald-200 text-slate-700 border border-slate-200/80 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
            
            <div className="pt-4 sm:pt-6">
              <Button size="lg" className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white font-semibold" asChild>
                <Link to="/contact">
                  Let's Work Together <ArrowRight size={18} className="ml-2" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* 3 Pillars with Scroll Animations */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {[
            {
              icon: Target,
              title: "Data-Driven Strategy",
              desc: "No guesswork. Every campaign decision is backed by solid data and aligned with your core business objectives."
            },
            {
              icon: Settings,
              title: "Accurate Tracking",
              desc: "Flawless pixel and Conversion API setup ensuring you measure what matters and feed quality data to the ad algorithms."
            },
            {
              icon: BarChart,
              title: "Conversion Focused",
              desc: "Optimizing for high-intent actions—purchases and qualified leads—rather than just cheap vanity metrics."
            }
          ].map((pillar, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="bg-slate-50 p-5 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl border border-slate-200/80 hover:border-emerald-200 hover:shadow-lg transition-all group"
            >
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 group-hover:bg-emerald-100 flex items-center justify-center text-emerald-600 mb-4 transition-colors border border-emerald-100/70">
                <pillar.icon className="h-6 w-6 group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="text-base sm:text-lg lg:text-xl font-bold text-slate-900 mb-2 sm:mb-3 group-hover:text-emerald-700 transition-colors">
                {pillar.title}
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm lg:text-base leading-relaxed">
                {pillar.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
