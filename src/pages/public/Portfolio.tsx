import { apiFetch } from '../../lib/api';
import { useEffect, useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSettings } from '../../context/SettingsContext';

export default function Portfolio() {
  const [projects, setProjects] = useState<any[]>([]);
  const { settings } = useSettings();

  useEffect(() => {
    apiFetch('/api/portfolio').then(res => res.json()).then(setProjects);
  }, []);

  return (
    <div className="py-12 sm:py-16 md:py-24 bg-slate-50 min-h-screen relative overflow-hidden">
      {/* Ambient decorative glows */}
      <div className="absolute top-10 right-1/4 w-80 h-80 rounded-full bg-emerald-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-semibold mb-3.5 shadow-xs"
          >
            <Sparkles size={14} className="text-emerald-600" />
            <span>{settings.portfolio_badge || 'Case Studies & Track Record'}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 mb-3 sm:mb-4 tracking-tight"
          >
            {settings.portfolio_title || 'Proven Results'}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-600 leading-relaxed"
          >
            {settings.portfolio_description || "Explore how I've helped businesses achieve exceptional growth through data-driven advertising and tracking."}
          </motion.p>
        </div>

        {projects.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center py-16 sm:py-20 text-slate-500 bg-white rounded-2xl sm:rounded-3xl border border-slate-200 px-4 shadow-sm"
          >
            Portfolio projects will appear here soon.
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
            {projects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                className="group rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200/90 bg-white shadow-sm hover:shadow-xl hover:border-emerald-200 transition-all duration-300 flex flex-col"
              >
                <div className="aspect-[4/3] bg-slate-100 relative overflow-hidden">
                  {project.thumbnail || project.image ? (
                    <img 
                      src={project.thumbnail || project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400 font-medium">
                      {project.category || 'Portfolio Image'}
                    </div>
                  )}
                  {project.category && (
                    <div className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-white/95 backdrop-blur-xs px-3 py-1 rounded-full text-xs font-bold text-slate-900 shadow-sm border border-slate-200/60">
                      {project.category}
                    </div>
                  )}
                </div>
                
                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <div className="mb-4">
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2 group-hover:text-emerald-700 transition-colors break-words">
                      {project.title}
                    </h3>
                    <p className="text-slate-600 text-sm line-clamp-2 leading-relaxed">
                      {project.description || project.client}
                    </p>
                  </div>
                  
                  {project.metrics && (
                    <div className="mt-auto pt-4 border-t border-slate-100">
                      <div className="font-semibold text-emerald-800 bg-emerald-50/80 px-3 py-1.5 rounded-xl border border-emerald-100 text-xs sm:text-sm inline-block">
                        {project.metrics}
                      </div>
                    </div>
                  )}
                  
                  <div className="mt-5 sm:mt-6">
                    <Link 
                      to={`/portfolio/${project.slug}`} 
                      className="inline-flex items-center text-sm font-bold text-emerald-700 hover:text-emerald-800 group/link"
                    >
                      View Case Study 
                      <ArrowRight size={16} className="ml-1.5 group-hover/link:translate-x-1.5 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
