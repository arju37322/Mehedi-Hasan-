import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Sparkles } from 'lucide-react';

interface IntroVideoSectionProps {
  title?: string;
  subtitle?: string;
  videoUrl?: string;
  posterUrl?: string;
}

export const IntroVideoSection: React.FC<IntroVideoSectionProps> = ({
  title = "Watch My Intro",
  subtitle = "Learn more about how I can help your business grow",
  videoUrl,
  posterUrl,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);

  // Helper to extract YouTube embed URL
  const getEmbedUrl = (url?: string) => {
    if (!url) return null;
    try {
      if (url.includes('youtube.com/watch')) {
        const urlObj = new URL(url);
        const v = urlObj.searchParams.get('v');
        if (v) return `https://www.youtube-nocookie.com/embed/${v}?autoplay=1&rel=0`;
      }
      if (url.includes('youtu.be/')) {
        const id = url.split('youtu.be/')[1]?.split('?')[0];
        if (id) return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
      }
      if (url.includes('youtube.com/embed/')) {
        return url.includes('?') ? `${url}&autoplay=1` : `${url}?autoplay=1`;
      }
      if (url.includes('vimeo.com/')) {
        const id = url.split('vimeo.com/')[1]?.split('?')[0];
        if (id) return `https://player.vimeo.com/video/${id}?autoplay=1`;
      }
    } catch (e) {
      console.error(e);
    }
    return null;
  };

  const embedUrl = getEmbedUrl(videoUrl);
  const isDirectVideo = videoUrl && (videoUrl.endsWith('.mp4') || videoUrl.endsWith('.webm') || videoUrl.includes('/uploads/'));
  
  // High quality sample presentation / intro video placeholder when no custom video is provided
  const effectiveDirectVideo = isDirectVideo 
    ? videoUrl 
    : (!embedUrl && !videoUrl ? "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" : videoUrl);

  return (
    <section className="py-14 sm:py-20 md:py-24 bg-white border-b border-slate-200 relative overflow-hidden">
      {/* Subtle decorative glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl relative z-10">
        {/* Section Header matching Screenshot 1 */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-black text-emerald-600 tracking-tight font-heading mb-2 sm:mb-3"
          >
            {title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-base sm:text-lg text-slate-700 font-medium leading-relaxed"
          >
            {subtitle}
          </motion.p>
        </div>

        {/* Video Player Card matching Screenshot 1 */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="relative w-full aspect-video rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-slate-200/80 bg-slate-900 group"
        >
          {embedUrl ? (
            isPlaying ? (
              <iframe
                src={embedUrl}
                title={title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div 
                onClick={() => setIsPlaying(true)}
                className="w-full h-full cursor-pointer relative flex items-center justify-center bg-slate-950"
              >
                {posterUrl ? (
                  <img 
                    src={posterUrl} 
                    alt={title} 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-90 transition-opacity" 
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-slate-900 to-slate-800 flex items-center justify-center">
                    <div className="text-center text-slate-400 p-4">
                      <Sparkles className="mx-auto mb-2 text-emerald-400 opacity-60" size={32} />
                      <p className="font-semibold text-white text-lg">Click to Watch Intro</p>
                      <p className="text-xs text-slate-400 mt-1">High-Definition Video Presentation</p>
                    </div>
                  </div>
                )}
                <div className="absolute inset-0 bg-black/25 group-hover:bg-black/15 transition-colors" />
                <div className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-emerald-600 group-hover:bg-emerald-500 text-white flex items-center justify-center shadow-xl transform group-hover:scale-110 transition-all duration-300">
                  <Play size={28} className="fill-white translate-x-0.5" />
                </div>
              </div>
            )
          ) : (
            <video
              controls
              playsInline
              preload="metadata"
              poster={posterUrl || "/my-pic-website.png"}
              src={effectiveDirectVideo}
              className="w-full h-full object-cover"
            >
              Your browser does not support the video tag.
            </video>
          )}
        </motion.div>
      </div>
    </section>
  );
};
