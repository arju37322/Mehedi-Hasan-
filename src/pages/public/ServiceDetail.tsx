import { apiFetch } from '../../lib/api';
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, ArrowRight, CheckCircle2, Sparkles, MessageCircle, HelpCircle, ChevronRight 
} from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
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
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setAllServices(data);
          const found = data.find((s: any) => s.slug === slug || String(s.id) === slug);
          setService(found || null);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching service:', err);
        setLoading(false);
      });
  }, [slug]);

  const whatsappNumber = (settings.contact_phone || '+8801895424172').replace(/[^0-9]/g, '');
  const customWhatsappUrl = settings.header_whatsapp_url?.trim();
  const baseWhatsappUrl = customWhatsappUrl
    ? (customWhatsappUrl.startsWith('http') ? customWhatsappUrl : `https://wa.me/${customWhatsappUrl.replace(/[^0-9]/g, '')}`)
    : (settings.whatsapp_url || `https://wa.me/${whatsappNumber}`);

  if (loading) {
    return (
      <div className="py-24 text-center min-h-[60vh] flex flex-col items-center justify-center bg-slate-50">
        <div className="w-10 h-10 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-slate-500 font-medium">Loading service details...</p>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="py-24 text-center min-h-[60vh] flex flex-col items-center justify-center container mx-auto px-4 bg-slate-50">
        <div className="w-16 h-16 rounded-3xl bg-slate-100 flex items-center justify-center text-slate-400 mx-auto mb-4">
          <HelpCircle size={32} />
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">Service Not Found</h2>
        <p className="text-slate-600 mb-6 max-w-md">The service you are looking for might have been updated or moved.</p>
        <Button asChild>
          <Link to="/services">
            <ArrowLeft size={16} className="mr-2" /> Back to All Services
          </Link>
        </Button>
      </div>
    );
  }

  const mainDescription = service.description || service.short_description || '';
  
  // Parse optional benefits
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
  const serviceWhatsappMessage = encodeURIComponent(`Hi Mehedi, I am interested in your "${service.title}" service. Can we discuss?`);
  const finalWhatsappUrl = baseWhatsappUrl.includes('?') 
    ? `${baseWhatsappUrl}&text=${serviceWhatsappMessage}` 
    : `${baseWhatsappUrl}?text=${serviceWhatsappMessage}`;

  return (
    <div className="bg-slate-50 min-h-screen pb-20 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-10 left-1/4 w-96 h-96 rounded-full bg-emerald-500/5 blur-3xl pointer-events-none" />
      <div className="absolute top-96 right-10 w-96 h-96 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 max-w-4xl py-10 sm:py-14 relative z-10">
        {/* Back Link */}
        <Link 
          to="/services" 
          className="inline-flex items-center text-sm font-semibold text-slate-500 hover:text-emerald-700 mb-8 transition-colors group"
        >
          <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform" /> 
          Back to All Services
        </Link>

        {/* Main Content Card */}
        <article className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-10 md:p-12 border border-slate-200/90 shadow-2xs">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-semibold mb-4 shadow-2xs">
            <Sparkles size={14} className="text-emerald-600" />
            <span>Service Overview</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
            {service.title}
          </h1>

          {/* Optional Featured Image */}
          {service.image_url && (
            <div className="w-full max-h-[440px] rounded-2xl overflow-hidden mb-8 border border-slate-200/80 bg-slate-100">
              <img 
                src={service.image_url} 
                alt={service.title} 
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Service Description */}
          <div className="prose prose-slate max-w-none text-slate-700 text-base sm:text-lg leading-relaxed whitespace-pre-line mb-8">
            {mainDescription}
          </div>

          {/* Key Highlights / Inclusions if available */}
          {benefitsList.length > 0 && (
            <div className="pt-6 pb-2 border-t border-slate-100 mb-8">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-4">
                What's Included:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {benefitsList.map((item, idx) => (
                  <div key={idx} className="flex items-start text-sm sm:text-base text-slate-700 font-medium">
                    <CheckCircle2 size={18} className="text-emerald-600 mr-2.5 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Direct CTA Box */}
          <div className="mt-8 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-5 bg-slate-50 p-6 sm:p-8 rounded-2xl border">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                Ready to get started with this service?
              </h3>
              <p className="text-slate-600 text-sm mt-1">
                Reach out to discuss your project requirements, audit, or timeline.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0 w-full sm:w-auto">
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold flex-1 sm:flex-none" asChild>
                <Link to={`/contact?service=${encodeURIComponent(service.title)}`}>
                  Get Started <ArrowRight size={17} className="ml-1.5" />
                </Link>
              </Button>
              {baseWhatsappUrl && (
                <a
                  href={finalWhatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center px-4 py-3 rounded-xl bg-white border border-slate-300 hover:border-emerald-500 text-slate-800 hover:text-emerald-700 text-sm font-semibold transition-colors flex-1 sm:flex-none shadow-2xs"
                >
                  <MessageCircle size={17} className="mr-1.5 text-emerald-600" />
                  Chat on WhatsApp
                </a>
              )}
            </div>
          </div>
        </article>

        {/* Other Services */}
        {otherServices.length > 0 && (
          <div className="mt-14 sm:mt-18">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">Other Services</h3>
              <Link to="/services" className="text-sm font-semibold text-emerald-700 hover:text-emerald-800 inline-flex items-center">
                All Services <ChevronRight size={16} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {otherServices.map((item) => (
                <Link
                  key={item.id}
                  to={`/services/${item.slug || item.id}`}
                  className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-emerald-300 transition-all group flex flex-col justify-between"
                >
                  <div>
                    {item.image_url && (
                      <div className="w-full h-28 rounded-xl overflow-hidden mb-3 bg-slate-100">
                        <img src={item.image_url} alt={item.title} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <h4 className="font-bold text-slate-900 group-hover:text-emerald-700 transition-colors mb-1.5 line-clamp-1">
                      {item.title}
                    </h4>
                    <p className="text-slate-600 text-xs sm:text-sm line-clamp-2 leading-relaxed">
                      {item.description || item.short_description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center text-xs font-bold text-emerald-700">
                    <span>View Service</span>
                    <ArrowRight size={14} className="ml-1 group-hover:translate-x-1 transition-transform" />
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
