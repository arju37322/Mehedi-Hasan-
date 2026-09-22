import { apiFetch } from '../../lib/api';
import { useEffect, useState } from 'react';
import { 
  ArrowRight, Sparkles, Target, Activity, Server, 
  Repeat, Layers, CheckCircle2, MessageCircle 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSettings } from '../../context/SettingsContext';

const getServiceIcon = (title: string = '') => {
  const t = title.toLowerCase();
  if (t.includes('meta') || t.includes('ad')) return Target;
  if (t.includes('capi') || t.includes('api') || t.includes('server')) return Server;
  if (t.includes('retarget') || t.includes('repeat')) return Repeat;
  if (t.includes('track') || t.includes('pixel')) return Activity;
  return Layers;
};

export default function Services() {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { settings } = useSettings();

  useEffect(() => {
    apiFetch('/api/services')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setServices(data);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load services:', err);
        setLoading(false);
      });
  }, []);

  const whatsappNumber = (settings.contact_phone || '+8801895424172').replace(/[^0-9]/g, '');
  const customWhatsappUrl = settings.header_whatsapp_url?.trim();
  const whatsappUrl = customWhatsappUrl
    ? (customWhatsappUrl.startsWith('http') ? customWhatsappUrl : `https://wa.me/${customWhatsappUrl.replace(/[^0-9]/g, '')}`)
    : (settings.whatsapp_url || `https://wa.me/${whatsappNumber}`);

  return (
    <div className="py-12 sm:py-16 md:py-20 bg-slate-50 min-h-screen relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-12 left-1/4 w-96 h-96 rounded-full bg-emerald-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-16 right-10 w-96 h-96 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 max-w-6xl relative z-10">
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-semibold mb-3.5 shadow-2xs"
          >
            <Sparkles size={14} className="text-emerald-600" />
            <span>{settings.services_badge || 'What I Offer'}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight"
          >
            {settings.services_title || 'Digital Marketing & Tracking Services'}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-600 leading-relaxed"
          >
            {settings.services_description || 'Simple, transparent, results-driven solutions designed to help your business acquire customers and maximize return on ad spend.'}
          </motion.p>
        </div>

        {/* Loading Spinner */}
        {loading && (
          <div className="py-20 text-center flex flex-col items-center justify-center">
            <div className="w-10 h-10 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-slate-500 font-medium">Loading services...</p>
          </div>
        )}

        {/* Services Grid */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {services.map((service, i) => {
              const Icon = getServiceIcon(service.title);
              const targetDetailUrl = `/services/${service.slug || service.id}`;
              const contactUrl = `/contact?service=${encodeURIComponent(service.title)}`;
              const mainDesc = service.description || service.short_description || '';

              // Parse optional bullet points
              let highlights: string[] = [];
              if (service.benefits) {
                highlights = service.benefits
                  .split(/,|\n/)
                  .map((b: string) => b.trim())
                  .filter(Boolean)
                  .slice(0, 3);
              }

              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-2xs hover:shadow-lg hover:border-emerald-300 transition-all duration-300 flex flex-col justify-between overflow-hidden group"
                >
                  {/* Top Image if provided */}
                  {service.image_url ? (
                    <div className="w-full h-48 sm:h-56 overflow-hidden bg-slate-100 border-b border-slate-100 relative">
                      <img 
                        src={service.image_url} 
                        alt={service.title} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-mono font-bold text-slate-700 shadow-2xs border border-white">
                        {String(i + 1).padStart(2, '0')}
                      </div>
                    </div>
                  ) : null}

                  {/* Card Body */}
                  <div className="p-6 sm:p-7 md:p-8 flex-1 flex flex-col">
                    {/* Header Row when no image */}
                    {!service.image_url && (
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-100 group-hover:bg-emerald-100 group-hover:scale-105 transition-all">
                          <Icon size={24} />
                        </div>
                        <span className="font-mono text-xs font-bold text-slate-400 bg-slate-100/90 px-2.5 py-1 rounded-full border border-slate-200/60">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                      </div>
                    )}

                    {/* Headline */}
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors mb-3 leading-snug break-words">
                      <Link to={targetDetailUrl} className="hover:underline">
                        {service.title}
                      </Link>
                    </h2>

                    {/* Description */}
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-5 whitespace-pre-line flex-1">
                      {mainDesc}
                    </p>

                    {/* Optional key highlights if available */}
                    {highlights.length > 0 && (
                      <div className="space-y-2 mb-6 pt-3 border-t border-slate-100">
                        {highlights.map((h, idx) => (
                          <div key={idx} className="flex items-start text-xs sm:text-sm text-slate-700 font-medium">
                            <CheckCircle2 size={16} className="text-emerald-600 mr-2 shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Actions Row */}
                    <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 mt-auto">
                      <Link
                        to={contactUrl}
                        className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-xs transition-colors"
                      >
                        <span>Get Started</span>
                        <ArrowRight size={15} className="ml-1.5" />
                      </Link>

                      <Link
                        to={targetDetailUrl}
                        className="inline-flex items-center text-sm font-semibold text-slate-500 hover:text-emerald-700 transition-colors"
                      >
                        <span>View Details</span>
                        <ArrowRight size={14} className="ml-1 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Friendly Consultation Bottom Box */}
        <div className="mt-14 sm:mt-18 bg-white p-6 sm:p-10 rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
              Need a Custom Solution for Your Business?
            </h3>
            <p className="text-slate-600 text-sm sm:text-base mt-1.5 max-w-xl">
              Have unique marketing requirements or want to discuss the best strategy before getting started? Feel free to reach out directly.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 px-5 py-3 rounded-xl transition-colors shadow-xs"
              >
                <MessageCircle size={17} className="mr-2" />
                Chat on WhatsApp
              </a>
            )}
            <Link
              to="/contact"
              className="inline-flex items-center text-sm font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 px-5 py-3 rounded-xl transition-colors"
            >
              Contact Form <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
