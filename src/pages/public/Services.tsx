import { apiFetch } from '../../lib/api';
import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSettings } from '../../context/SettingsContext';
import { HeroAmbientBackdrop } from '@/src/components/common/HeroAmbientBackdrop';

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
    <div className="bg-[#ffffff] text-[#3b0059] min-h-screen">
      {/* Editorial White Header with Purple Geometric Motifs */}
      <section className="relative py-20 sm:py-24 bg-[#ffffff] border-b border-[#d8b4f0]/55 overflow-hidden">
        <HeroAmbientBackdrop variant="header" />

        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 relative z-10">
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">
              {settings.services_badge || 'What I Offer'}
            </p>
            <h1 className="display-l m-0 mb-5">
              {settings.services_title || 'Facebook Ads & Conversion API Services'}
            </h1>
            <p className="body-lead !text-[#491d6b] max-w-2xl m-0">
              {settings.services_description ||
                'Focused Facebook Ads management and server-side Conversion API tracking built to capture every conversion and scale your ROAS.'}
            </p>
          </div>
        </div>
      </section>

      {/* Dashed Hover-Invert Service Cards Grid */}
      <section className="py-16 sm:py-24 bg-[#f8f2fc] border-b border-[#d8b4f0]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
          {loading && (
            <div className="py-20 text-center flex flex-col items-center justify-center">
              <div className="w-10 h-10 border-4 border-[#3b0059] border-t-[#9400d4] rounded-full animate-spin mb-4" />
              <p className="text-[#6d3299] font-medium">Loading services...</p>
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
                    .slice(0, 4);
                }

                return (
                  <div
                    key={service.id}
                    className="kf-service-card flex flex-col justify-between overflow-hidden group"
                  >
                    {service.image_url && (
                      <div className="w-full h-52 overflow-hidden bg-[#280042] border-b border-[#d8b4f0]/55 relative">
                        <img
                          src={service.image_url}
                          alt={service.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    )}

                    <div className="p-7 sm:p-9 flex-1 flex flex-col">
                      <div className="flex items-center justify-between mb-5">
                        <span className="kf-sc-meta font-mono-tabular text-xs font-bold text-[#9400d4] tracking-widest transition-colors">
                          {String(i + 1).padStart(2, '0')} · SERVICE
                        </span>
                        <Link
                          to={targetDetailUrl}
                          className="kf-sc-arrow w-10 h-10 rounded-full border border-[#d8b4f0] inline-flex items-center justify-center text-[#3b0059] transition-all duration-200"
                          aria-label={`View ${service.title}`}
                        >
                          <ArrowUpRight size={17} />
                        </Link>
                      </div>

                      <h2 className="heading-lg kf-sc-title mb-3 transition-colors">
                        <Link to={targetDetailUrl}>{service.title}</Link>
                      </h2>

                      <p className="kf-sc-body text-[#491d6b] text-base leading-relaxed mb-6 whitespace-pre-line flex-1 transition-colors">
                        {mainDesc}
                      </p>

                      {highlights.length > 0 && (
                        <div className="kf-sc-divider space-y-2.5 mb-7 pt-5 border-t border-[#d8b4f0]/50 transition-colors">
                          {highlights.map((h, idx) => (
                            <div
                              key={idx}
                              className="kf-sc-item flex items-start font-sans-clean text-sm text-[#3b0059] font-medium transition-colors"
                            >
                              <CheckCircle2
                                size={16}
                                className="kf-sc-accent text-[#9400d4] mr-2.5 shrink-0 mt-0.5 transition-colors"
                              />
                              <span>{h}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="kf-sc-divider pt-5 border-t border-[#d8b4f0]/50 flex flex-wrap items-center justify-between gap-4 mt-auto transition-colors">
                        <Link to={contactUrl} className="btn-kf btn-kf-primary kf-sc-btn !py-2.5 !px-5 !text-sm">
                          <span>Get Started</span>
                          <ArrowRight size={14} />
                        </Link>

                        <Link
                          to={targetDetailUrl}
                          className="kf-sc-link inline-flex items-center font-sans-clean text-sm font-semibold text-[#3b0059] hover:text-[#9400d4] transition-colors"
                        >
                          <span>View Details</span>
                          <ArrowRight
                            size={14}
                            className="ml-1 group-hover:translate-x-1 transition-transform"
                          />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Bottom Deep Purple Consultation Banner */}
      <section className="py-16 sm:py-22 bg-[#280042] text-white kf-halftone overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <p className="eyebrow !text-[#e9d5ff] mb-2.5">
              Custom Facebook Ads &amp; CAPI Strategy
            </p>
            <h3 className="heading-lg !text-white mb-2.5">
              Need a Custom Facebook Ads or Conversion API Setup?
            </h3>
            <p className="body-lead !text-[#e9d5ff] text-base max-w-xl m-0">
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
