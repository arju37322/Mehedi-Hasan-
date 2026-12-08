import { apiFetch } from '../../lib/api';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSettings } from '../../context/SettingsContext';
import { HeroAmbientBackdrop } from '@/src/components/common/HeroAmbientBackdrop';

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
    <div className="bg-[#ffffff] text-[#3b0059] min-h-screen">
      {/* Crisp White Editorial Header */}
      <section className="relative py-20 sm:py-24 bg-[#ffffff] border-b border-[#d8b4f0]/55 overflow-hidden">
        <HeroAmbientBackdrop variant="header" />

        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 relative z-10">
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">
              {settings.portfolio_badge || 'Facebook Ads & CAPI Case Studies'}
            </p>
            <h1 className="display-l m-0 mb-5">
              {settings.portfolio_title || 'Proven Results'}
            </h1>
            <p className="body-lead !text-[#491d6b] max-w-2xl m-0">
              {settings.portfolio_description ||
                'Explore verified Facebook Ads campaigns and server-side Conversion API implementations built to scale purchases and ROAS.'}
            </p>
          </div>
        </div>
      </section>

      {/* Deep Purple Halftone Case Studies Bento Grid */}
      <section className="py-16 sm:py-24 bg-[#280042] text-white kf-halftone overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 relative z-10">
          {projects.length === 0 ? (
            <div className="text-center py-20 text-[#e9d5ff] bg-[#3a005e] rounded-[6px] border border-[#7226a6] px-4">
              Portfolio case studies will appear here soon.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {projects.map((project) => (
                <Link
                  key={project.id}
                  to={`/portfolio/${project.slug}`}
                  className="group rounded-[6px] overflow-hidden border border-[#7226a6] hover:border-[#e9d5ff] bg-[#3a005e] transition-all duration-200 flex flex-col hover:-translate-y-1"
                >
                  <div className="aspect-[16/10] bg-[#280042] relative overflow-hidden border-b border-[#7226a6]">
                    {project.thumbnail || project.image ? (
                      <img
                        src={project.thumbnail || project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#280042] kf-halftone">
                        <Target size={26} className="text-[#e9d5ff] mb-2 relative z-10" />
                        <span className="font-sans-clean text-xs font-bold uppercase tracking-widest text-[#e9d5ff] mb-1 relative z-10">
                          {project.category || 'Case Study'}
                        </span>
                        <span className="font-display text-xl text-white uppercase tracking-wide relative z-10">
                          {project.client || project.title}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    {project.category && (
                      <p className="font-sans-clean text-xs font-bold uppercase tracking-[0.12em] text-[#e9d5ff] mb-2">
                        {project.category}
                      </p>
                    )}
                    <h3 className="font-display text-2xl uppercase tracking-wide text-white mb-2.5 group-hover:text-[#e9d5ff] transition-colors break-words leading-[1.08]">
                      {project.title}
                    </h3>
                    <p className="font-serif-editorial text-[#e9d5ff] text-sm line-clamp-2 leading-relaxed mb-4 flex-1">
                      {project.description || project.client}
                    </p>

                    {project.metrics && (
                      <div className="pt-3 pb-1 border-t border-[#7226a6] text-xs text-white font-semibold font-mono-tabular">
                        {project.metrics}
                      </div>
                    )}
                  </div>

                  <div className="px-6 py-3.5 border-t border-[#7226a6] bg-[#280042]/70 flex items-center justify-between text-xs">
                    <span className="text-white font-medium truncate pr-2">
                      {project.client || 'Verified Project'}
                    </span>
                    <span className="inline-flex items-center font-sans-clean font-semibold text-[#e9d5ff] group-hover:text-white transition-colors shrink-0">
                      <span>Case Study</span>
                      <ArrowUpRight size={14} className="ml-1" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
