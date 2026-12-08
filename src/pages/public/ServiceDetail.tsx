import { apiFetch } from '../../lib/api';
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  HelpCircle,
  ChevronRight,
} from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import { HeroAmbientBackdrop } from '@/src/components/common/HeroAmbientBackdrop';

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [service, setService] = useState<any>(null);
  const [allServices, setAllServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { settings } = useSettings();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    apiFetch('/api/services')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setAllServices(data);
          const found = data.find((s: any) => s.slug === slug || String(s.id) === slug);
          setService(found || null);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching service:', err);
        setLoading(false);
      });
  }, [slug]);

  const whatsappNumber = (settings.contact_phone || '+8801895424172').replace(/[^0-9]/g, '');
  const customWhatsappUrl = settings.header_whatsapp_url?.trim();
  const baseWhatsappUrl = customWhatsappUrl
    ? customWhatsappUrl.startsWith('http')
      ? customWhatsappUrl
      : `https://wa.me/${customWhatsappUrl.replace(/[^0-9]/g, '')}`
    : settings.whatsapp_url && settings.whatsapp_url !== '#'
      ? settings.whatsapp_url
      : `https://wa.me/${whatsappNumber}`;

  if (loading) {
    return (
      <div className="py-24 text-center min-h-[60vh] flex flex-col items-center justify-center bg-[#ffffff]">
        <div className="w-10 h-10 border-4 border-[#3b0059] border-t-[#9400d4] rounded-full animate-spin mb-4" />
        <p className="text-[#6d3299] font-medium">Loading service details...</p>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="py-24 text-center min-h-[60vh] flex flex-col items-center justify-center px-4 bg-[#ffffff]">
        <HelpCircle size={36} className="text-[#6d3299] mb-4" />
        <h2 className="heading-lg mb-2">Service Not Found</h2>
        <p className="text-[#6d3299] mb-6 max-w-md">
          The service you are looking for might have been updated or moved.
        </p>
        <Link to="/services" className="btn-kf btn-kf-primary">
          <ArrowLeft size={16} /> Back to All Services
        </Link>
      </div>
    );
  }

  const mainDescription = service.description || service.short_description || '';

  let benefitsList: string[] = [];
  if (service.benefits) {
    if (service.benefits.includes(',')) {
      benefitsList = service.benefits.split(',').map((b: string) => b.trim()).filter(Boolean);
    } else if (service.benefits.includes('\n')) {
      benefitsList = service.benefits.split('\n').map((b: string) => b.trim()).filter(Boolean);
    } else {
      benefitsList = [service.benefits.trim()];
    }
  }

  const otherServices = allServices.filter((s: any) => s.id !== service.id).slice(0, 3);
  const serviceWhatsappMessage = encodeURIComponent(
    `Hi Mehedi, I am interested in your "${service.title}" service. Can we discuss?`
  );
  const finalWhatsappUrl = baseWhatsappUrl.includes('?')
    ? `${baseWhatsappUrl}&text=${serviceWhatsappMessage}`
    : `${baseWhatsappUrl}?text=${serviceWhatsappMessage}`;

  return (
    <div className="bg-[#f8f2fc] text-[#3b0059] min-h-screen pb-20">
      <section className="relative py-14 sm:py-18 bg-[#ffffff] border-b border-[#d8b4f0] overflow-hidden">
        <HeroAmbientBackdrop variant="header" />
        <div className="max-w-[960px] mx-auto px-5 sm:px-6 relative z-10">
          <Link
            to="/services"
            className="inline-flex items-center font-sans-clean text-sm font-semibold text-[#6d3299] hover:text-[#9400d4] mb-6 transition-colors group"
          >
            <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to All Services
          </Link>
          <p className="eyebrow mb-3">Service Overview</p>
          <h1 className="display-l !text-[clamp(2.1rem,4.6vw,3.4rem)] m-0">
            {service.title}
          </h1>
        </div>
      </section>

      <div className="max-w-[960px] mx-auto px-5 sm:px-6 py-10 sm:py-14">
        <article className="bg-[#ffffff] rounded-[6px] p-7 sm:p-11 border border-[#d8b4f0] shadow-[0_24px_48px_-32px_rgba(59,0,89,0.22)]">
          {service.image_url && (
            <div className="w-full max-h-[440px] rounded-[4px] overflow-hidden mb-8 border border-[#d8b4f0] bg-[#280042]">
              <img
                src={service.image_url}
                alt={service.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          )}

          <div className="body-lead !text-[#3b0059] whitespace-pre-line mb-8">
            {mainDescription}
          </div>

          {benefitsList.length > 0 && (
            <div className="pt-7 pb-2 border-t border-[#d8b4f0]/70 mb-8">
              <h3 className="heading-lg !text-2xl mb-5">What&apos;s Included</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {benefitsList.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start font-sans-clean text-sm sm:text-base text-[#3b0059] font-medium"
                  >
                    <CheckCircle2 size={18} className="text-[#9400d4] mr-2.5 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 p-6 sm:p-8 rounded-[6px] bg-[#280042] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border border-[#7226a6] kf-halftone overflow-hidden">
            <div className="relative z-10">
              <h3 className="heading-lg !text-white !text-2xl mb-1.5">
                Ready to get started with this service?
              </h3>
              <p className="text-[#e9d5ff] text-sm m-0">
                Reach out to discuss your project requirements, audit, or timeline.
              </p>
            </div>
            <div className="relative z-10 flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to={`/contact?service=${encodeURIComponent(service.title)}`}
                className="btn-kf btn-kf-ember !py-3 !px-5 !text-sm"
              >
                <span>Get Started</span>
                <ArrowRight size={15} />
              </Link>
              {baseWhatsappUrl && (
                <a
                  href={finalWhatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-kf btn-kf-outline-white !py-3 !px-5 !text-sm"
                >
                  <MessageCircle size={15} />
                  <span>WhatsApp</span>
                </a>
              )}
            </div>
          </div>
        </article>

        {otherServices.length > 0 && (
          <div className="mt-14">
            <div className="flex items-center justify-between mb-6">
              <h3 className="heading-lg">Other Services</h3>
              <Link
                to="/services"
                className="font-sans-clean text-sm font-semibold text-[#9400d4] hover:underline inline-flex items-center"
              >
                All Services <ChevronRight size={16} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {otherServices.map((item) => (
                <Link
                  key={item.id}
                  to={`/services/${item.slug || item.id}`}
                  className="kf-service-card p-6 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="kf-sc-meta font-mono-tabular text-[11px] font-bold text-[#9400d4] uppercase tracking-widest transition-colors">
                        Service
                      </span>
                      <span className="kf-sc-arrow w-8 h-8 rounded-full border border-[#d8b4f0] inline-flex items-center justify-center text-[#3b0059] transition-all">
                        <ArrowUpRight size={14} />
                      </span>
                    </div>
                    <h4 className="heading-lg !text-lg kf-sc-title mb-2 line-clamp-1 transition-colors">
                      {item.title}
                    </h4>
                    <p className="kf-sc-body text-[#491d6b] text-sm line-clamp-2 leading-relaxed transition-colors m-0">
                      {item.description || item.short_description}
                    </p>
                  </div>
                  <div className="kf-sc-divider mt-4 pt-3 border-t border-[#d8b4f0]/50 flex items-center font-sans-clean text-xs font-semibold text-[#3b0059] kf-sc-link transition-colors">
                    <span>View Service</span>
                    <ArrowRight
                      size={14}
                      className="ml-1 group-hover:translate-x-1 transition-transform"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
