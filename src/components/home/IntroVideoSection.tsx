import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

interface IntroVideoSectionProps {
  title?: string;
  subtitle?: string;
  videoUrl?: string;
  posterUrl?: string;
}

const DEFAULT_POSTER = '/assets/aistudio/MY_pic_b5cc58a7.jpeg';

export const IntroVideoSection: React.FC<IntroVideoSectionProps> = ({
  title = "Watch My Intro",
  subtitle = "Learn how Facebook Ads and server-side Conversion API work together to scale your sales",
  videoUrl,
  posterUrl,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);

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
  const isDirectVideo =
    videoUrl &&
    (videoUrl.endsWith('.mp4') || videoUrl.endsWith('.webm') || videoUrl.includes('/uploads/'));

  const effectiveDirectVideo = isDirectVideo
    ? videoUrl
    : !embedUrl && !videoUrl
      ? 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4'
      : videoUrl;

  const effectivePoster =
    !posterUrl || posterUrl === '/my-pic-website.png' ? DEFAULT_POSTER : posterUrl;

  return (
    <section className="py-20 sm:py-24 bg-[#ffffff] border-b border-[#a9bddd]/45 relative overflow-hidden">
      <div className="max-w-[1000px] mx-auto px-5 sm:px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="eyebrow mb-3">Introduction</p>
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="heading-xl mb-3"
          >
            {title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08, duration: 0.45 }}
            className="body-lead"
          >
            {subtitle}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative w-full aspect-video rounded-xl overflow-hidden shadow-[0_24px_48px_-20px_rgba(14,31,74,0.35)] border border-[#a9bddd]/50 bg-[#0e1f4a] group"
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
                className="w-full h-full cursor-pointer relative flex items-center justify-center bg-[#0e1f4a]"
              >
                <img
                  src={effectivePoster}
                  alt={title}
                  className="w-full h-full object-cover object-top opacity-75 group-hover:opacity-90 group-hover:scale-[1.02] transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-[#0e1f4a]/35 group-hover:bg-[#0e1f4a]/20 transition-colors" />
                <div className="relative z-10 w-18 h-18 sm:w-20 sm:h-20 rounded-full bg-[#e8552e] text-white flex items-center justify-center shadow-xl transform group-hover:scale-110 transition-transform duration-300">
                  <Play size={28} className="fill-white translate-x-0.5" />
                </div>
              </div>
            )
          ) : (
            <video
              controls
              playsInline
              preload="metadata"
              poster={effectivePoster}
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
