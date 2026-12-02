import { apiFetch } from '../../lib/api';
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function CaseStudy() {
  const { slug } = useParams();
  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const safeParse = (str: any) => {
    if (typeof str !== 'string') return str || [];
    try {
      return JSON.parse(str);
    } catch (e) {
      return [];
    }
  };

  useEffect(() => {
    apiFetch('/api/portfolio')
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((p: any) => p.slug === slug);
        if (found) {
          found.scope_of_work = safeParse(found.scope_of_work);
          found.approach = safeParse(found.approach);
          found.why_work_with_me = safeParse(found.why_work_with_me);
          found.custom_sections = safeParse(found.custom_sections);
          found.gallery = safeParse(found.gallery);
          setProject(found);
        }
        setLoading(false);
      });
  }, [slug]);

  if (loading) {
    return (
      <div className="py-24 text-center text-[#5b7cb8] bg-[#ffffff]">Loading case study...</div>
    );
  }
  if (!project) {
    return (
      <div className="py-24 text-center text-[#1e3a6e] bg-[#ffffff]">Project not found</div>
    );
  }

  return (
    <div className="bg-[#f2f5fa] min-h-screen pb-24">
      <section className="bg-[#ffffff] py-14 sm:py-20 border-b border-[#a9bddd]/45">
        <div className="max-w-[1000px] mx-auto px-5 sm:px-6">
          <Link
            to="/portfolio"
            className="inline-flex items-center text-sm font-semibold text-[#5b7cb8] hover:text-[#e8552e] mb-8 transition-colors"
          >
            <ArrowLeft size={16} className="mr-2" /> Back to Portfolio
          </Link>

          <div className="space-y-4">
            <p className="eyebrow">Case Study</p>
            <h1 className="display-l !text-[clamp(2.2rem,5vw,3.8rem)]">{project.title}</h1>
            {project.subtitle && (
              <p className="body-lead max-w-3xl">{project.subtitle}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 mt-10 pt-8 border-t border-[#1e3a6e]">
            <div>
              <span className="eyebrow block mb-1.5">Project</span>
              <span className="text-[#1e3a6e] font-semibold text-base break-words">
                {project.client || '-'}
              </span>
            </div>
            <div>
              <span className="eyebrow block mb-1.5">Industry</span>
              <span className="text-[#1e3a6e] font-semibold text-base break-words">
                {project.industry || '-'}
              </span>
            </div>
            <div>
              <span className="eyebrow block mb-1.5">Service</span>
              <span className="text-[#1e3a6e] font-semibold text-base break-words">
                {project.category || '-'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {project.objective && (
        <section className="py-16 bg-[#ffffff] border-b border-[#a9bddd]/45">
          <div className="max-w-[1000px] mx-auto px-5 sm:px-6 flex flex-col md:flex-row gap-8">
            <div className="md:w-1/3">
              <p className="eyebrow mb-2">Objective</p>
              <h2 className="heading-lg">Project Objective</h2>
            </div>
            <div className="md:w-2/3">
              <p className="text-[#1e3a6e] leading-[1.78] text-base sm:text-lg whitespace-pre-wrap">
                {project.objective}
              </p>
            </div>
          </div>
        </section>
      )}

      {project.scope_of_work && project.scope_of_work.length > 0 && (
        <section className="py-16 bg-[#f2f5fa] border-b border-[#a9bddd]/45">
          <div className="max-w-[1000px] mx-auto px-5 sm:px-6">
            <p className="eyebrow mb-2">Scope of Work</p>
            <h2 className="heading-lg mb-10">What I Optimized</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {project.scope_of_work.map((item: any, i: number) => (
                <div
                  key={i}
                  className="bg-[#ffffff] p-7 rounded-xl border border-[#a9bddd]/60"
                >
                  <span className="text-[#e8552e] font-mono-tabular text-xs font-semibold mb-3 block">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h4 className="text-lg font-bold text-[#1e3a6e] mb-2">{item.title}</h4>
                  <p className="text-[#5b7cb8] text-sm leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {project.custom_sections &&
        project.custom_sections.map((section: any, idx: number) => (
          <section
            key={idx}
            className={`py-16 ${
              idx % 2 === 0 ? 'bg-[#ffffff]' : 'bg-[#f2f5fa]'
            } border-b border-[#a9bddd]/45`}
          >
            <div className="max-w-[1000px] mx-auto px-5 sm:px-6 space-y-10">
              <div>
                <p className="eyebrow mb-2">{section.title}</p>
                <h2 className="heading-lg mb-4">{section.title}</h2>
                {section.text && (
                  <p className="text-[#1e3a6e] leading-[1.78] max-w-3xl whitespace-pre-wrap text-base sm:text-lg">
                    {section.text}
                  </p>
                )}
              </div>
              {section.image && (
                <div className="bg-[#0e1f4a] p-4 sm:p-6 rounded-xl">
                  <img
                    src={section.image}
                    alt={section.title}
                    className="w-full h-auto rounded-lg"
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}
            </div>
          </section>
        ))}

      {project.gallery && project.gallery.length > 0 && (
        <section className="py-16 bg-[#ffffff] border-b border-[#a9bddd]/45">
          <div className="max-w-[1000px] mx-auto px-5 sm:px-6">
            <p className="eyebrow mb-2">Gallery</p>
            <h2 className="heading-lg mb-10">Project Screenshots</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.gallery.map((url: string, i: number) => (
                <div
                  key={i}
                  className="rounded-xl overflow-hidden border border-[#a9bddd]/60"
                >
                  <img
                    src={url}
                    alt={`Screenshot ${i + 1}`}
                    className="w-full h-auto object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {project.approach && project.approach.length > 0 && (
        <section className="py-16 bg-[#ffffff] border-b border-[#a9bddd]/45">
          <div className="max-w-[1000px] mx-auto px-5 sm:px-6">
            <p className="eyebrow mb-2">Approach</p>
            <h2 className="heading-lg mb-10">My Approach</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {project.approach.map((item: any, i: number) => (
                <div key={i} className="space-y-3 border-t border-[#1e3a6e] pt-5">
                  <span className="text-[#e8552e] font-mono-tabular text-xs font-semibold block">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h4 className="font-bold text-[#1e3a6e] text-base">{item.title}</h4>
                  <p className="text-[#5b7cb8] text-sm leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {project.why_work_with_me && project.why_work_with_me.length > 0 && (
        <section className="py-16 bg-[#f2f5fa]">
          <div className="max-w-[1000px] mx-auto px-5 sm:px-6">
            <p className="eyebrow mb-2">Why Work With Me</p>
            <h2 className="heading-lg mb-10">Why Work With Me</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {project.why_work_with_me.map((item: any, i: number) => (
                <div
                  key={i}
                  className="bg-[#ffffff] p-6 rounded-xl border border-[#a9bddd]/60"
                >
                  <h4 className="font-bold text-[#1e3a6e] mb-2">{item.title}</h4>
                  <p className="text-[#5b7cb8] text-sm leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16">
        <div className="max-w-[1000px] mx-auto px-5 sm:px-6">
          <div className="bg-[#0e1f4a] rounded-xl p-8 sm:p-12 text-center text-white kf-halftone overflow-hidden relative">
            <div className="relative z-10">
              <p className="eyebrow !text-[#e9b85c] mb-3">Ready to Scale</p>
              <h2 className="heading-xl !text-white mb-4">
                Ready to Improve Your Online Presence?
              </h2>
              <p className="text-[#a9bddd] mb-8 text-base max-w-lg mx-auto leading-relaxed">
                Let's discuss your business goals and find the right digital marketing strategy.
              </p>
              <Link to="/contact" className="btn-kf btn-kf-ember">
                Get in Touch <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
