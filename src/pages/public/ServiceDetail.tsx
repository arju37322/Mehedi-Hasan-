import { apiFetch } from '../../lib/api';
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  HelpCircle,
  ChevronRight,
} from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';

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
        <div className="w-10 h-10 border-4 border-[#1e3a6e] border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-[#5b7cb8] font-medium">Loading service details...</p>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="py-24 text-center min-h-[60vh] flex flex-col items-center justify-center px-4 bg-[#ffffff]">
        <HelpCircle size={36} className="text-[#5b7cb8] mb-4" />
        <h2 className="heading-lg mb-2">Service Not Found</h2>
        <p className="text-[#5b7cb8] mb-6 max-w-md">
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
    <div className="bg-[#f2f5fa] min-h-screen pb-20">
      <div className="max-w-[920px] mx-auto px-5 sm:px-6 py-12 sm:py-16">
        <Link
          to="/services"
          className="inline-flex items-center text-sm font-semibold text-[#5b7cb8] hover:text-[#e8552e] mb-8 transition-colors group"
        >
          <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to All Services
        </Link>

        <article className="bg-[#ffffff] rounded-xl p-7 sm:p-11 border border-[#a9bddd]/60 shadow-[0_16px_40px_-24px_rgba(14,31,74,0.28)]">
          <p className="eyebrow mb-3">Service Overview</p>

          <h1 className="display-l !text-[clamp(2.2rem,5vw,3.6rem)] mb-6">{service.title}</h1>

          {service.image_url && (
            <div className="w-full max-h-[440px] rounded-lg overflow-hidden mb-8 border border-[#a9bddd]/50 bg-[#0e1f4a]">
              <img
                src={service.image_url}
                alt={service.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          )}

          <div className="text-[#1e3a6e] text-base sm:text-lg leading-[1.78] whitespace-pre-line mb-8">
            {mainDescription}
          </div>

          {benefitsList.length > 0 && (
            <div className="pt-6 pb-2 border-t border-dashed border-[#a9bddd] mb-8">
              <h3 className="heading-lg !text-2xl mb-4">What's Included</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {benefitsList.map((item, idx) => (
                  <div key={idx} className="flex items-start text-sm sm:text-base text-[#1e3a6e] font-medium">
                    <CheckCircle2 size={18} className="text-[#e8552e] mr-2.5 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 p-6 sm:p-8 rounded-lg bg-[#0e1f4a] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h3 className="heading-lg !text-white !text-2xl mb-1">
                Ready to get started with this service?
              </h3>
              <p className="text-[#a9bddd] text-sm">
                Reach out to discuss your project requirements, audit, or timeline.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to={`/contact?service=${encodeURIComponent(service.title)}`}
                className="btn-kf btn-kf-ember !py-3 !px-5 !text-sm"
              >
                Get Started <ArrowRight size={15} />
              </Link>
              {baseWhatsappUrl && (
                <a
                  href={finalWhatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-kf btn-kf-outline-white !py-3 !px-5 !text-sm"
                >
                  <MessageCircle size={15} />
                  WhatsApp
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
                className="text-sm font-semibold text-[#e8552e] hover:underline inline-flex items-center"
              >
                All Services <ChevronRight size={16} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {otherServices.map((item) => (
                <Link
                  key={item.id}
                  to={`/services/${item.slug || item.id}`}
                  className="bg-[#ffffff] p-5 rounded-xl border border-[#a9bddd]/60 hover:border-[#1e3a6e] transition-all group flex flex-col justify-between"
                >
                  <div>
                    <h4 className="font-bold text-[#1e3a6e] group-hover:text-[#e8552e] transition-colors mb-2 line-clamp-1 text-lg">
                      {item.title}
                    </h4>
                    <p className="text-[#5b7cb8] text-sm line-clamp-2 leading-relaxed">
                      {item.description || item.short_description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#a9bddd]/35 flex items-center text-xs font-semibold text-[#e8552e]">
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
