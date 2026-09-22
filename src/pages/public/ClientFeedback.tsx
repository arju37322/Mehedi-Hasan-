import { apiFetch } from '../../lib/api';
import { useEffect, useState } from 'react';
import { MessageSquareQuote, Star, Image as ImageIcon, ZoomIn, CheckCircle2, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { FeedbackScreenshotModal } from '@/src/components/common/FeedbackScreenshotModal';

export default function ClientFeedback() {
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [selectedScreenshot, setSelectedScreenshot] = useState<any | null>(null);

  useEffect(() => {
    apiFetch('/api/testimonials')
      .then(res => res.json())
      .then(setTestimonials)
      .catch(console.error);
  }, []);

  return (
    <div className="py-12 sm:py-16 md:py-24 bg-slate-50 min-h-screen relative overflow-hidden">
      {/* Subtle Background Glows */}
      <div className="absolute top-10 right-1/4 w-72 h-72 rounded-full bg-emerald-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 max-w-5xl relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-xs sm:text-sm font-semibold mb-3 shadow-xs"
          >
            <Sparkles size={14} className="text-emerald-600" />
            <span>Real Results & Verified Reviews</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 mb-3 sm:mb-4 tracking-tight"
          >
            Client Feedback & Reviews
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-600 leading-relaxed"
          >
            Real feedback and verified proof from clients whose businesses grew through data-driven campaigns.
          </motion.p>
        </div>

        {testimonials.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center py-16 sm:py-20 bg-white rounded-2xl sm:rounded-3xl border border-slate-200 shadow-sm px-4"
          >
            <MessageSquareQuote size={48} className="mx-auto text-slate-300 mb-4" />
            <h3 className="text-xl font-bold text-slate-900">No feedback available yet</h3>
            <p className="text-slate-500">Check back later for client testimonials.</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-start">
            {testimonials.map((testimonial, idx) => (
              <motion.div 
                key={testimonial.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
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
                      className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border border-slate-200 shrink-0 shadow-xs group-hover:border-emerald-400 transition-colors" 
                    />
                  ) : (
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-blue-50 to-emerald-50 text-emerald-700 font-bold text-base sm:text-lg border border-emerald-100/80 flex items-center justify-center shrink-0">
                      {testimonial.client_name ? testimonial.client_name.charAt(0).toUpperCase() : 'C'}
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-slate-900 text-base sm:text-lg leading-snug break-words">
                        {testimonial.client_name}
                      </h4>
                      {testimonial.feedback_image && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/60 px-2 py-0.5 rounded-full shrink-0">
                          <CheckCircle2 size={11} /> Proof
                        </span>
                      )}
                    </div>

                    {testimonial.company && (
                      <p className="text-xs sm:text-sm text-slate-500 font-medium break-words mt-0.5">
                        {testimonial.company}
                      </p>
                    )}
                    <div className="flex items-center gap-0.5 text-yellow-400 mt-1.5" title={`${testimonial.rating !== undefined ? testimonial.rating : 5} stars`}>
                      {[1, 2, 3, 4, 5].map((starVal) => (
                        <Star
                          key={starVal}
                          size={15}
                          className={starVal <= (testimonial.rating !== undefined ? testimonial.rating : 5) ? "text-yellow-400 fill-yellow-400" : "text-slate-200"}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Feedback Quote */}
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed italic mb-4 flex-1 break-words">
                  "{testimonial.feedback}"
                </p>

                {/* Optional Social Media / Screenshot Proof */}
                {testimonial.feedback_image && (
                  <div className="mt-2 pt-3 border-t border-slate-100">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                        <ImageIcon size={14} className="text-emerald-600" />
                        <span>Social Proof Screenshot</span>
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
                        <ZoomIn size={13} /> Click to Enlarge
                      </button>
                    </div>

                    <div 
                      onClick={() => setSelectedScreenshot({
                        imageUrl: testimonial.feedback_image,
                        clientName: testimonial.client_name,
                        company: testimonial.company,
                        rating: testimonial.rating
                      })}
                      className="relative rounded-xl overflow-hidden border border-slate-200/90 bg-slate-900 group/img cursor-pointer max-h-48 flex items-center justify-center transition-all hover:border-emerald-400 hover:shadow-md"
                    >
                      <img 
                        src={testimonial.feedback_image} 
                        alt={`Screenshot of feedback from ${testimonial.client_name}`}
                        className="w-full h-auto max-h-48 object-cover object-top opacity-95 group-hover/img:opacity-100 group-hover/img:scale-102 transition-all duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity flex items-end justify-center pb-2.5">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-slate-900/80 backdrop-blur-xs px-3 py-1 rounded-full border border-white/20">
                          <ZoomIn size={13} /> Click to view full screenshot
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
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
