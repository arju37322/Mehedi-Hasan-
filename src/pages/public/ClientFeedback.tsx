import { apiFetch } from '../../lib/api';
import { useEffect, useState } from 'react';
import {
  MessageSquareQuote,
  Star,
  Image as ImageIcon,
  ZoomIn,
  CheckCircle2,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { FeedbackScreenshotModal } from '@/src/components/common/FeedbackScreenshotModal';
import { useSettings } from '@/src/context/SettingsContext';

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
    <div className="bg-[#ffffff] min-h-screen">
      {/* Page Header */}
      <section className="py-16 sm:py-24 bg-[#ffffff] border-b border-[#a9bddd]/45 relative overflow-hidden">
        <span
          className="kf-blob"
          style={{
            width: '180px',
            height: '180px',
            background: 'var(--wave)',
            top: '12%',
            right: '8%',
            animationDuration: '10s',
          }}
        />
        <div className="max-w-[1100px] mx-auto px-5 sm:px-6 relative z-10">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="eyebrow mb-4"
            >
              {settings.feedback_badge || 'Facebook Ads & CAPI Client Reviews'}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="display-l mb-6"
            >
              {settings.feedback_title || 'Client Feedback & Reviews'}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="body-lead max-w-2xl"
            >
              {settings.feedback_description ||
                'Verified feedback and ad performance proof from businesses scaling with Facebook Ads and server-side Conversion API.'}
            </motion.p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#f2f5fa]">
        <div className="max-w-[1100px] mx-auto px-5 sm:px-6">
          {testimonials.length === 0 ? (
            <div className="text-center py-20 bg-[#ffffff] rounded-xl border border-[#a9bddd]/60 px-4">
              <MessageSquareQuote size={44} className="mx-auto text-[#a9bddd] mb-4" />
              <h3 className="heading-lg mb-2">No feedback available yet</h3>
              <p className="text-[#5b7cb8]">Check back later for client testimonials.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-start">
              {testimonials.map((testimonial, idx) => (
                <motion.div
                  key={testimonial.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="bg-[#ffffff] p-6 sm:p-8 rounded-xl border border-[#a9bddd]/60 hover:border-[#1e3a6e] flex flex-col transition-all w-full group"
                >
                  <div className="flex items-center gap-4 mb-5 pb-4 border-b border-[#a9bddd]/40">
                    {testimonial.photo ? (
                      <img
                        src={testimonial.photo}
                        alt={testimonial.client_name}
                        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border border-[#a9bddd] shrink-0"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#1e3a6e] text-white font-bold text-lg flex items-center justify-center shrink-0">
                        {testimonial.client_name
                          ? testimonial.client_name.charAt(0).toUpperCase()
                          : 'C'}
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-[#1e3a6e] text-base sm:text-lg leading-snug break-words">
                          {testimonial.client_name}
                        </h4>
                        {testimonial.feedback_image && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#e8552e] shrink-0">
                            <CheckCircle2 size={12} /> Proof
                          </span>
                        )}
                      </div>

                      {testimonial.company && (
                        <p className="text-xs sm:text-sm text-[#5b7cb8] font-medium break-words mt-0.5">
                          {testimonial.company}
                        </p>
                      )}
                      <div className="flex items-center gap-0.5 mt-1.5">
                        {[1, 2, 3, 4, 5].map((starVal) => (
                          <Star
                            key={starVal}
                            size={15}
                            className={
                              starVal <=
                              (testimonial.rating !== undefined ? testimonial.rating : 5)
                                ? 'text-[#e9b85c] fill-[#e9b85c]'
                                : 'text-[#a9bddd]'
                            }
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <p className="text-[#1e3a6e] text-base leading-relaxed italic mb-5 flex-1 break-words">
                    "{testimonial.feedback}"
                  </p>

                  {testimonial.feedback_image && (
                    <div className="mt-2 pt-4 border-t border-dashed border-[#a9bddd]">
                      <div className="flex items-center justify-between mb-2.5">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1e3a6e]">
                          <ImageIcon size={14} className="text-[#e8552e]" />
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
                          className="text-xs font-semibold text-[#e8552e] hover:underline inline-flex items-center gap-1"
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
                        className="relative rounded-lg overflow-hidden border border-[#a9bddd]/60 bg-[#0e1f4a] group/img cursor-pointer max-h-48 flex items-center justify-center"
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
                </motion.div>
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
