import { apiFetch } from '../../lib/api';
import { useEffect, useState } from 'react';
import {
  MessageSquareQuote,
  Star,
  Image as ImageIcon,
  ZoomIn,
  Quote,
} from 'lucide-react';
import { FeedbackScreenshotModal } from '@/src/components/common/FeedbackScreenshotModal';
import { useSettings } from '@/src/context/SettingsContext';
import { HeroAmbientBackdrop } from '@/src/components/common/HeroAmbientBackdrop';

export default function ClientFeedback() {
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [selectedScreenshot, setSelectedScreenshot] = useState<any | null>(null);
  const { settings } = useSettings();

  useEffect(() => {
    apiFetch('/api/testimonials')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setTestimonials(data);
      })
      .catch(console.error);
  }, []);

  return (
    <div className="bg-[#ffffff] text-[#3b0059] min-h-screen">
      {/* Crisp White Editorial Header */}
      <section className="relative py-20 sm:py-24 bg-[#ffffff] border-b border-[#d8b4f0]/55 overflow-hidden">
        <HeroAmbientBackdrop variant="header" />

        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 relative z-10">
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">
              {settings.feedback_badge || 'Facebook Ads & CAPI Client Reviews'}
            </p>
            <h1 className="display-l m-0 mb-5">
              {settings.feedback_title || 'Client Feedback & Reviews'}
            </h1>
            <p className="body-lead !text-[#491d6b] max-w-2xl m-0">
              {settings.feedback_description ||
                'Verified feedback and ad performance proof from businesses scaling with Facebook Ads and server-side Conversion API.'}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#f8f2fc]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
          {testimonials.length === 0 ? (
            <div className="text-center py-20 bg-[#ffffff] rounded-[6px] border border-[#d8b4f0] px-4">
              <MessageSquareQuote size={44} className="mx-auto text-[#d8b4f0] mb-4" />
              <h3 className="heading-lg mb-2">No feedback available yet</h3>
              <p className="text-[#6d3299]">Check back later for client testimonials.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="bg-[#ffffff] p-7 sm:p-9 rounded-[6px] border border-[#d8b4f0] hover:border-[#9400d4] flex flex-col transition-all w-full group shadow-[0_24px_48px_-36px_rgba(59,0,89,0.28)]"
                >
                  <div className="flex items-center gap-4 mb-5 pb-5 border-b border-[#d8b4f0]/50">
                    {testimonial.photo ? (
                      <img
                        src={testimonial.photo}
                        alt={testimonial.client_name}
                        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border border-[#d8b4f0] shrink-0"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#9400d4] text-white font-display text-xl flex items-center justify-center shrink-0">
                        {testimonial.client_name
                          ? testimonial.client_name.charAt(0).toUpperCase()
                          : 'C'}
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                        <h4 className="font-sans-clean font-bold text-[#3b0059] text-base sm:text-lg leading-snug break-words m-0">
                          {testimonial.client_name}
                        </h4>
                        {testimonial.feedback_image && (
                          <span className="font-sans-clean text-xs font-semibold text-[#9400d4]">
                            · Verified Proof
                          </span>
                        )}
                      </div>

                      {testimonial.company && (
                        <p className="font-sans-clean text-xs sm:text-sm text-[#6d3299] break-words mt-0.5 mb-0">
                          {testimonial.company}
                        </p>
                      )}
                      <div className="flex items-center gap-0.5 mt-1.5">
                        {[1, 2, 3, 4, 5].map((starVal) => (
                          <Star
                            key={starVal}
                            size={14}
                            className={
                              starVal <=
                              (testimonial.rating !== undefined ? testimonial.rating : 5)
                                ? 'text-[#9400d4] fill-[#9400d4]'
                                : 'text-[#d8b4f0]/40'
                            }
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 mb-5">
                    <Quote size={20} className="text-[#9400d4] mb-2.5 opacity-80" />
                    <p className="font-serif-editorial text-[#3b0059] text-base sm:text-lg leading-relaxed break-words m-0">
                      {testimonial.feedback}
                    </p>
                  </div>

                  {testimonial.feedback_image && (
                    <div className="mt-2 pt-4 border-t border-[#d8b4f0]/50">
                      <div className="flex items-center justify-between mb-2.5">
                        <div className="flex items-center gap-1.5 font-sans-clean text-xs font-semibold text-[#3b0059]">
                          <ImageIcon size={14} className="text-[#9400d4]" />
                          <span>Social Proof Screenshot</span>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedScreenshot({
                              imageUrl: testimonial.feedback_image,
                              clientName: testimonial.client_name,
                              company: testimonial.company,
                              rating: testimonial.rating,
                            })
                          }
                          className="font-sans-clean text-xs font-semibold text-[#9400d4] hover:underline inline-flex items-center gap-1 cursor-pointer"
                        >
                          <ZoomIn size={13} /> Click to Enlarge
                        </button>
                      </div>

                      <div
                        onClick={() =>
                          setSelectedScreenshot({
                            imageUrl: testimonial.feedback_image,
                            clientName: testimonial.client_name,
                            company: testimonial.company,
                            rating: testimonial.rating,
                          })
                        }
                        className="relative rounded-[4px] overflow-hidden border border-[#d8b4f0] bg-[#280042] group/img cursor-pointer max-h-48 flex items-center justify-center"
                      >
                        <img
                          src={testimonial.feedback_image}
                          alt={`Screenshot of feedback from ${testimonial.client_name}`}
                          className="w-full h-auto max-h-48 object-cover object-top opacity-95 group-hover/img:opacity-100 transition-opacity"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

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
