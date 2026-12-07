import { apiFetch } from '../../lib/api';
import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSettings } from '../../context/SettingsContext';

export default function Services() {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { settings } = useSettings();

  useEffect(() => {
    apiFetch('/api/services')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setServices(data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load services:', err);
        setLoading(false);
      });
  }, []);

  const whatsappNumber = (settings.contact_phone || '+8801895424172').replace(/[^0-9]/g, '');
  const customWhatsappUrl = settings.header_whatsapp_url?.trim();
  const whatsappUrl = customWhatsappUrl
    ? customWhatsappUrl.startsWith('http')
      ? customWhatsappUrl
      : `https://wa.me/${customWhatsappUrl.replace(/[^0-9]/g, '')}`
    : settings.whatsapp_url && settings.whatsapp_url !== '#'
      ? settings.whatsapp_url
      : `https://wa.me/${whatsappNumber}`;

  return (
    <div className="bg-[#ffffff] min-h-screen">
      {/* Editorial Page Header */}
      <section className="py-16 sm:py-24 bg-[#ffffff] border-b border-[#a9bddd]/45 relative overflow-hidden">
        <span
          className="kf-blob"
          style={{
            width: '180px',
            height: '180px',
            background: 'var(--ink-faint)',
            top: '8%',
            right: '8%',
            animationDuration: '10s',
          }}
        />
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 relative z-10">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="eyebrow mb-4"
            >
              {settings.services_badge || 'What I Offer'}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="display-l mb-6"
            >
              {settings.services_title || 'Facebook Ads & Conversion API Services'}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="body-lead max-w-2xl"
            >
              {settings.services_description ||
                'Focused Facebook Ads management and server-side Conversion API tracking built to capture every conversion and scale your ROAS.'}
            </motion.p>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-16 sm:py-24 bg-[#f2f5fa] border-b border-[#a9bddd]/45">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
          {loading && (
            <div className="py-20 text-center flex flex-col items-center justify-center">
              <div className="w-10 h-10 border-4 border-[#1e3a6e] border-t-transparent rounded-full animate-spin mb-4" />
              <p className="text-[#5b7cb8] font-medium">Loading services...</p>
            </div>
          )}

          {!loading && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {services.map((service, i) => {
                const targetDetailUrl = `/services/${service.slug || service.id}`;
                const contactUrl = `/contact?service=${encodeURIComponent(service.title)}`;
                const mainDesc = service.description || service.short_description || '';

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
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-30px' }}
                    transition={{ duration: 0.45, delay: i * 0.08 }}
                    className="bg-[#ffffff] rounded-xl border border-[#a9bddd]/60 hover:border-[#1e3a6e] transition-all duration-300 flex flex-col justify-between overflow-hidden group shadow-[0_12px_32px_-20px_rgba(14,31,74,0.22)]"
                  >
                    {service.image_url && (
                      <div className="w-full h-52 overflow-hidden bg-[#0e1f4a] border-b border-[#a9bddd]/40 relative">
                        <img
                          src={service.image_url}
                          alt={service.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    )}

                    <div className="p-7 sm:p-8 flex-1 flex flex-col">
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-mono-tabular text-xs font-semibold text-[#5b7cb8] tracking-widest">
                          {String(i + 1).padStart(2, '0')} / SERVICE
                        </span>
                        <Link
                          to={targetDetailUrl}
                          className="w-9 h-9 rounded-full border border-[#a9bddd] inline-flex items-center justify-center text-[#1e3a6e] group-hover:bg-[#e8552e] group-hover:border-[#e8552e] group-hover:text-white group-hover:rotate-45 transition-all"
                          aria-label={`View ${service.title}`}
                        >
                          <ArrowUpRight size={16} />
                        </Link>
                      </div>

                      <h2 className="heading-lg mb-3 group-hover:text-[#e8552e] transition-colors">
                        <Link to={targetDetailUrl}>{service.title}</Link>
                      </h2>

                      <p className="text-[#4a66a0] text-base leading-relaxed mb-6 whitespace-pre-line flex-1">
                        {mainDesc}
                      </p>

                      {highlights.length > 0 && (
                        <div className="space-y-2 mb-6 pt-4 border-t border-dashed border-[#a9bddd]">
                          {highlights.map((h, idx) => (
                            <div
                              key={idx}
                              className="flex items-start text-sm text-[#1e3a6e] font-medium"
                            >
                              <CheckCircle2
                                size={16}
                                className="text-[#e8552e] mr-2.5 shrink-0 mt-0.5"
                              />
                              <span>{h}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="pt-5 border-t border-[#a9bddd]/40 flex flex-wrap items-center justify-between gap-4 mt-auto">
                        <Link to={contactUrl} className="btn-kf btn-kf-primary !py-2.5 !px-5 !text-sm">
                          <span>Get Started</span>
                          <ArrowRight size={14} />
                        </Link>

                        <Link
                          to={targetDetailUrl}
                          className="inline-flex items-center text-sm font-semibold text-[#5b7cb8] hover:text-[#e8552e] transition-colors"
                        >
                          <span>View Details</span>
                          <ArrowRight
                            size={14}
                            className="ml-1 group-hover:translate-x-1 transition-transform"
                          />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Bottom Consultation Banner */}
      <section className="py-16 sm:py-20 bg-[#0e1f4a] kf-halftone">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <p className="eyebrow !text-[#e9b85c] mb-2">Custom Facebook Ads & CAPI Strategy</p>
            <h3 className="heading-lg !text-white mb-2">
              Need a Custom Facebook Ads or Conversion API Setup?
            </h3>
            <p className="text-[#a9bddd] text-base max-w-xl leading-relaxed">
              Want to fix missing Pixel purchases, deploy server-side Conversion API, or scale
              winning Facebook campaigns? Reach out directly to discuss your goals.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-kf btn-kf-ember"
              >
                <MessageCircle size={16} />
                <span>Chat on WhatsApp</span>
              </a>
            )}
            <Link to="/contact" className="btn-kf btn-kf-outline-white">
              <span>Contact Form</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
