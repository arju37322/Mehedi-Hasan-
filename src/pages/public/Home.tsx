import { apiFetch } from '../../lib/api';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, Target, ShieldCheck, Zap, Star, TrendingUp, MousePointerClick, Activity, ChevronDown, Image as ImageIcon, ZoomIn, CheckCircle2 } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { motion } from 'framer-motion';
import { IntroVideoSection } from '@/src/components/home/IntroVideoSection';
import { FeedbackScreenshotModal } from '@/src/components/common/FeedbackScreenshotModal';
import { useSettings } from '@/src/context/SettingsContext';

export default function Home() {
  const { settings } = useSettings();
  const [services, setServices] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [faqs, setFaqs] = useState<any[]>([]);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [selectedScreenshot, setSelectedScreenshot] = useState<any | null>(null);

  useEffect(() => {
    apiFetch('/api/services').then(res => res.json()).then(data => setServices(data.slice(0, 4)));
    apiFetch('/api/testimonials').then(res => res.json()).then(data => setTestimonials(data.slice(0, 3)));
    apiFetch('/api/faqs').then(res => res.json()).then(setFaqs);
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-16 pb-20 sm:pt-24 sm:pb-32 md:pt-36 md:pb-40 overflow-hidden bg-[#0B0F19]">
        {/* Digital Marketing / Analytics Background Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)] opacity-40" />
        
        {/* Glowing Data/Growth Nodes */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full bg-emerald-600/20 blur-[100px] sm:blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] rounded-full bg-cyan-500/20 blur-[80px] sm:blur-[100px] pointer-events-none" />
        
        {/* Decorative Growth Chart SVG */}
        <div className="absolute right-[10%] top-[20%] opacity-20 pointer-events-none hidden lg:block">
           <svg width="400" height="300" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
             <path d="M0 250 L100 150 L200 180 L350 50" stroke="#10b981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
             <circle cx="100" cy="150" r="5" fill="#0B0F19" stroke="#10b981" strokeWidth="3"/>
             <circle cx="200" cy="180" r="5" fill="#0B0F19" stroke="#10b981" strokeWidth="3"/>
             <circle cx="350" cy="50" r="6" fill="#10b981" className="animate-pulse" />
           </svg>
        </div>

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center max-w-6xl mx-auto">
            <div className="text-left">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center space-x-2 bg-slate-800/60 backdrop-blur-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-slate-700/80 shadow-sm mb-5 sm:mb-7 max-w-full"
              >
                <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse shrink-0"></span>
                <span className="text-xs sm:text-sm font-semibold text-slate-200 font-heading truncate">
                  {settings.hero_badge || "ROI-Driven Performance Marketing & Web Analytics"}
                </span>
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-3xl sm:text-4xl md:text-4xl lg:text-6xl xl:text-7xl font-extrabold text-white tracking-tight leading-tight mb-4 sm:mb-6 break-words font-heading"
              >
                {settings.hero_headline || "Turn Ad Spend Into Measurable Business Growth"}
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-base sm:text-lg md:text-base lg:text-xl text-slate-300 mb-6 sm:mb-8 md:mb-10 max-w-2xl leading-relaxed font-sans"
              >
                {settings.hero_description || "I help businesses grow with high-performance Meta Ads, accurate conversion tracking, retargeting and data-driven optimization."}
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col sm:flex-row md:flex-col lg:flex-row items-stretch sm:items-center md:items-stretch lg:items-center gap-3 sm:gap-4 font-heading"
              >
                <Button size="lg" className="w-full sm:w-auto md:w-full lg:w-auto text-sm sm:text-base bg-emerald-600 hover:bg-emerald-700 text-white border-0 py-3 sm:py-2.5 whitespace-nowrap font-semibold shadow-lg shadow-emerald-900/30" asChild>
                  <Link to={settings.hero_cta_1_link || "/contact"}>{settings.hero_cta_1_text || "Book a Free Consultation"}</Link>
                </Button>
                <Button size="lg" variant="outline" className="w-full sm:w-auto md:w-full lg:w-auto text-sm sm:text-base border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white py-3 sm:py-2.5 whitespace-nowrap font-semibold" asChild>
                  <Link to={settings.hero_cta_2_link || "/portfolio"}>{settings.hero_cta_2_text || "View My Portfolio"}</Link>
                </Button>
              </motion.div>
            </div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="relative hidden md:flex justify-center mt-0"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-cyan-400/20 rounded-[2rem] blur-2xl transform rotate-3 pointer-events-none" />
              
              {/* Floating Element 1 - ROAS */}
              <motion.div 
                animate={{ y: [0, -12, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute top-6 sm:top-10 -left-2 sm:-left-4 lg:-left-8 z-20 bg-slate-800/85 backdrop-blur-md border border-slate-700 p-2.5 sm:p-3.5 lg:p-4 rounded-xl sm:rounded-2xl shadow-xl flex items-center gap-2.5 sm:gap-3.5"
              >
                <div className="bg-green-500/20 p-2 rounded-xl">
                  <TrendingUp className="text-green-400" size={20} />
                </div>
                <div>
                  <div className="text-[10px] sm:text-xs text-slate-400 font-medium uppercase tracking-wider mb-0.5">Avg. ROAS</div>
                  <div className="text-lg sm:text-xl lg:text-2xl font-bold text-white">3.5x<span className="text-green-400 text-sm sm:text-base lg:text-lg">+</span></div>
                </div>
              </motion.div>

              {/* Floating Element 2 - Conversions */}
              <motion.div 
                animate={{ y: [0, 12, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                className="absolute bottom-6 sm:bottom-12 -right-2 sm:-right-4 lg:-right-8 z-20 bg-slate-800/85 backdrop-blur-md border border-slate-700 p-2.5 sm:p-3.5 lg:p-4 rounded-xl sm:rounded-2xl shadow-xl flex items-center gap-2.5 sm:gap-3.5"
              >
                <div className="bg-cyan-500/20 p-2 rounded-xl">
                  <MousePointerClick className="text-cyan-400" size={20} />
                </div>
                <div>
                  <div className="text-[10px] sm:text-xs text-slate-400 font-medium uppercase tracking-wider mb-0.5">Conversions</div>
                  <div className="text-lg sm:text-xl lg:text-2xl font-bold text-white">+42<span className="text-cyan-400 text-sm sm:text-base lg:text-lg">%</span></div>
                </div>
              </motion.div>

              {/* Floating Element 3 - Background Icon */}
              <motion.div 
                animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 1 }}
                className="absolute top-1/3 -right-6 sm:-right-10 z-0 hidden lg:block"
              >
                 <Activity className="text-cyan-500/20" size={80} />
              </motion.div>

              <img 
                src={settings.hero_image || "/my-pic-website.png"} 
                alt={settings.site_name || "Mehedi Hasan - Digital Marketing Expert"} 
                className="relative z-10 w-full max-w-[280px] sm:max-w-xs md:max-w-[320px] lg:max-w-md mx-auto object-contain drop-shadow-[0_0_30px_rgba(6,182,212,0.15)]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-10 sm:py-16 bg-white border-y border-slate-200">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 text-center">
            {[
              { icon: Target, label: "Meta Ads Strategy" },
              { icon: BarChart3, label: "Conversion Tracking" },
              { icon: Zap, label: "Data-Driven Optimization" },
              { icon: ShieldCheck, label: "Performance Focused" }
            ].map((item, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex flex-col items-center p-2 sm:p-0 group"
              >
                <div className="h-11 w-11 sm:h-12 sm:w-12 bg-emerald-50 group-hover:bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 mb-3 sm:mb-4 border border-emerald-100/80 transition-colors">
                  <item.icon size={22} className="group-hover:scale-110 transition-transform" />
                </div>
                <h4 className="font-bold text-xs sm:text-sm md:text-base text-slate-900 break-words font-heading">{item.label}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Intro Video Section matching Screenshot 1 */}
      {settings.intro_video_enabled !== 'false' && (
        <IntroVideoSection 
          title={settings.intro_video_title || "Watch My Intro"}
          subtitle={settings.intro_video_subtitle || "Learn more about how I can help your business grow"}
          videoUrl={settings.intro_video_url}
          posterUrl={settings.intro_video_poster}
        />
      )}

      {/* Services Section */}
      <section className="py-14 sm:py-20 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-3 sm:mb-4">
              {settings.home_services_title || 'How I Can Help You Grow'}
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              {settings.home_services_desc || 'Comprehensive digital marketing solutions focused on maximizing your return on investment.'}
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {services.map((service, i) => (
              <motion.div 
                key={service.id} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-2xs hover:shadow-lg hover:border-emerald-300 transition-all group flex flex-col justify-between overflow-hidden"
              >
                {service.image_url ? (
                  <div className="w-full h-40 overflow-hidden bg-slate-100">
                    <img 
                      src={service.image_url} 
                      alt={service.title} 
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" 
                    />
                  </div>
                ) : null}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    {!service.image_url && (
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4 font-mono font-bold text-sm border border-emerald-100 group-hover:bg-emerald-100 transition-colors">
                        {String(i + 1).padStart(2, '0')}
                      </div>
                    )}
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2.5 group-hover:text-emerald-700 transition-colors">
                      <Link to={`/services/${service.slug || service.id}`}>
                        {service.title}
                      </Link>
                    </h3>
                    <p className="text-slate-600 mb-5 text-sm leading-relaxed line-clamp-3">
                      {service.description || service.short_description}
                    </p>
                  </div>
                  <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between">
                    <Link 
                      to={`/contact?service=${encodeURIComponent(service.title)}`} 
                      className="text-xs font-bold text-emerald-700 hover:text-emerald-800"
                    >
                      Get Started
                    </Link>
                    <Link 
                      to={`/services/${service.slug || service.id}`} 
                      className="inline-flex items-center text-xs font-semibold text-slate-500 hover:text-slate-800"
                    >
                      Details <ArrowRight size={13} className="ml-1 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      {testimonials.length > 0 && (
        <section className="py-14 sm:py-20 md:py-24 bg-slate-50 border-t border-slate-200 relative overflow-hidden">
          <div className="container mx-auto px-4 sm:px-6 relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center max-w-2xl mx-auto mb-10 sm:mb-16"
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100/70 border border-emerald-300/60 text-emerald-800 text-xs font-semibold mb-2">
                <CheckCircle2 size={13} className="text-emerald-600" />
                <span>{settings.home_testimonials_badge || 'Verified Client Reviews'}</span>
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-3 sm:mb-4">
                {settings.home_testimonials_title || 'Client Feedback'}
              </h2>
              <p className="text-base sm:text-lg text-slate-600">
                {settings.home_testimonials_desc || 'See what business owners say about working with me.'}
              </p>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-start">
              {testimonials.map((testimonial, idx) => (
                <motion.div 
                  key={testimonial.id} 
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="bg-white p-5 sm:p-6 md:p-7 rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-emerald-200/80 flex flex-col transition-all overflow-hidden w-full group"
                >
                  {/* Top: Client Identity & Star Rating Stack */}
                  <div className="flex items-center gap-3.5 sm:gap-4 mb-4 pb-4 border-b border-slate-100">
                    {testimonial.photo ? (
                      <img 
                        src={testimonial.photo} 
                        alt={testimonial.client_name} 
                        className="w-12 h-12 rounded-full object-cover border border-slate-200 shrink-0 shadow-xs group-hover:border-emerald-400 transition-colors" 
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 font-bold border border-emerald-100 flex items-center justify-center shrink-0">
                        {testimonial.client_name ? testimonial.client_name.charAt(0).toUpperCase() : 'C'}
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-slate-900 text-sm sm:text-base leading-snug break-words">
                          {testimonial.client_name}
                        </h4>
                        {testimonial.feedback_image && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/60 px-2 py-0.5 rounded-full shrink-0">
                            <CheckCircle2 size={10} /> Proof
                          </span>
                        )}
                      </div>
                      {testimonial.company && (
                        <p className="text-xs text-slate-500 font-medium break-words mt-0.5">
                          {testimonial.company}
                        </p>
                      )}
                      <div className="flex items-center gap-0.5 text-yellow-400 mt-1.5" title={`${testimonial.rating !== undefined ? testimonial.rating : 5} stars`}>
                        {[1, 2, 3, 4, 5].map((starVal) => (
                          <Star
                            key={starVal}
                            size={14}
                            className={starVal <= (testimonial.rating !== undefined ? testimonial.rating : 5) ? "text-yellow-400 fill-yellow-400" : "text-slate-200"}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Feedback Quote */}
                  <p className="text-slate-700 leading-relaxed italic text-sm md:text-base flex-1 break-words mb-3">
                    "{testimonial.feedback}"
                  </p>

                  {/* Optional Feedback Screenshot Preview */}
                  {testimonial.feedback_image && (
                    <div className="mt-2 pt-3 border-t border-slate-100">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-1 text-xs font-semibold text-slate-700">
                          <ImageIcon size={13} className="text-emerald-600" />
                          <span>Proof Screenshot</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectedScreenshot({
                            imageUrl: testimonial.feedback_image,
                            clientName: testimonial.client_name,
                            company: testimonial.company,
                            rating: testimonial.rating
                          })}
                          className="text-xs font-semibold text-emerald-600 hover:text-emerald-800 inline-flex items-center gap-1 hover:underline transition-colors"
                        >
                          <ZoomIn size={12} /> View Screenshot
                        </button>
                      </div>

                      <div 
                        onClick={() => setSelectedScreenshot({
                          imageUrl: testimonial.feedback_image,
                          clientName: testimonial.client_name,
                          company: testimonial.company,
                          rating: testimonial.rating
                        })}
                        className="relative rounded-xl overflow-hidden border border-slate-200 bg-slate-900 group/shot cursor-pointer max-h-36 flex items-center justify-center transition-all hover:border-emerald-400"
                      >
                        <img 
                          src={testimonial.feedback_image} 
                          alt={`Feedback proof screenshot from ${testimonial.client_name}`}
                          className="w-full h-auto max-h-36 object-cover object-top opacity-95 group-hover/shot:opacity-100 group-hover/shot:scale-102 transition-all duration-300"
                        />
                        <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover/shot:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-white bg-slate-900/80 backdrop-blur-xs px-2.5 py-1 rounded-full border border-white/20">
                            <ZoomIn size={12} /> Click to enlarge
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Process Section */}
      <section className="py-14 sm:py-20 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto mb-10 sm:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-3 sm:mb-4">Proven Workflow</h2>
            <p className="text-base sm:text-lg text-slate-600">A systematic approach to building and scaling profitable ad campaigns.</p>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              { num: "01", title: "Discovery", desc: "Understand your business, goals, offer, and target audience." },
              { num: "02", title: "Strategy", desc: "Develop a custom advertising and comprehensive tracking strategy." },
              { num: "03", title: "Launch", desc: "Build campaigns, implement tracking, and deploy creatives." },
              { num: "04", title: "Optimize", desc: "Analyze performance data and continuously improve results." }
            ].map((step, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className="relative group p-4 rounded-2xl transition-all hover:bg-slate-50"
              >
                <div className="text-5xl sm:text-6xl font-black text-slate-100 group-hover:text-emerald-100 transition-colors mb-2 sm:mb-4">{step.num}</div>
                <h4 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">{step.title}</h4>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      {faqs.length > 0 && (
        <section className="py-14 sm:py-20 md:py-24 bg-slate-50 border-t border-slate-200">
          <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-10 sm:mb-16"
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-3 sm:mb-4">
                {settings.home_faqs_title || 'Frequently Asked Questions'}
              </h2>
              <p className="text-base sm:text-lg text-slate-600">
                {settings.home_faqs_desc || "Got questions? I've got answers."}
              </p>
            </motion.div>
            
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={faq.id} className="bg-white rounded-xl sm:rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                  <button 
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full px-5 py-4 sm:px-6 sm:py-5 text-left flex justify-between items-center focus:outline-none focus:bg-slate-50 hover:bg-slate-50 transition-colors"
                  >
                    <span className="font-bold text-slate-900 pr-4 text-sm sm:text-base">{faq.question}</span>
                    <ChevronDown className={`shrink-0 text-slate-400 transition-transform duration-300 ${openFaq === index ? 'rotate-180' : ''}`} />
                  </button>
                  {openFaq === index && (
                    <div className="px-5 pb-4 sm:px-6 sm:pb-5 text-slate-600 text-sm sm:text-base">
                      <div className="pt-2 border-t border-slate-100 mt-2 leading-relaxed">
                        {faq.answer}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-14 sm:py-20 md:py-24 bg-slate-900 text-center px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
            {settings.cta_headline || "Ready to Grow Your Business With Smarter Digital Marketing?"}
          </h2>
          <p className="text-base sm:text-lg text-slate-300 mb-8 sm:mb-10 leading-relaxed">
            {settings.cta_text || "Let's discuss your goals and find the right advertising and tracking strategy for your business."}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 font-heading">
            <Button size="lg" className="w-full sm:w-auto bg-white text-slate-900 hover:bg-slate-100 font-semibold py-3 sm:py-2.5 shadow-md" asChild>
              <Link to={settings.cta_btn_1_link || "/contact"}>
                {settings.cta_btn_1_text || "Book a Free Consultation"}
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto text-white border-slate-700 hover:bg-slate-800 font-semibold py-3 sm:py-2.5" asChild>
              <Link to={settings.cta_btn_2_link || "/contact"}>
                {settings.cta_btn_2_text || "Send a Message"}
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Screenshot Lightbox Modal */}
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
