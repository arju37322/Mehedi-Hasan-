import { apiFetch } from '../../lib/api';
import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSettings } from '../../context/SettingsContext';

export default function Portfolio() {
  const [projects, setProjects] = useState<any[]>([]);
  const { settings } = useSettings();

  useEffect(() => {
    apiFetch('/api/portfolio')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setProjects(data);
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
            width: '190px',
            height: '190px',
            background: 'var(--gold)',
            top: '10%',
            right: '7%',
            animationDuration: '11s',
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
              {settings.portfolio_badge || 'Facebook Ads & CAPI Case Studies'}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="display-l mb-6"
            >
              {settings.portfolio_title || 'Proven Results'}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="body-lead max-w-2xl"
            >
              {settings.portfolio_description ||
                'Explore verified Facebook Ads campaigns and server-side Conversion API implementations built to scale purchases and ROAS.'}
            </motion.p>
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-16 sm:py-24 bg-[#0e1f4a] kf-halftone">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 relative z-10">
          {projects.length === 0 ? (
            <div className="text-center py-20 text-[#a9bddd] bg-[#14264f] rounded-xl border border-[#2e4f8c] px-4">
              Portfolio projects will appear here soon.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
              {projects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="group rounded-lg overflow-hidden border border-[#2e4f8c] hover:border-[#e9b85c] bg-[#14264f] transition-all duration-300 flex flex-col"
                >
                  <div className="aspect-[4/3] bg-[#0e1f4a] relative overflow-hidden border-b border-[#2e4f8c]">
                    {project.thumbnail || project.image ? (
                      <img
                        src={project.thumbnail || project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#a9bddd] font-medium">
                        {project.category || 'Case Study'}
                      </div>
                    )}
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    {project.category && (
                      <p className="text-xs uppercase tracking-widest text-[#e9b85c] font-semibold mb-2">
                        {project.category}
                      </p>
                    )}
                    <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-[#e9b85c] transition-colors break-words leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-[#a9bddd] text-sm line-clamp-2 leading-relaxed mb-4 flex-1">
                      {project.description || project.client}
                    </p>

                    {project.metrics && (
                      <div className="pt-3 pb-4 border-t border-[#2e4f8c] text-xs text-white/90 font-medium">
                        {project.metrics}
                      </div>
                    )}

                    <div className="mt-auto pt-3 border-t border-[#2e4f8c] flex items-center justify-between">
                      <span className="text-xs text-[#a9bddd] truncate pr-2">
                        {project.client || 'Verified Project'}
                      </span>
                      <Link
                        to={`/portfolio/${project.slug}`}
                        className="inline-flex items-center text-sm font-semibold text-[#e9b85c] hover:text-white transition-colors shrink-0"
                      >
                        View Case Study
                        <ArrowUpRight size={15} className="ml-1" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
