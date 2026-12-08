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
      <div className="py-24 text-center text-[#6d3299] bg-[#ffffff] min-h-[60vh] flex items-center justify-center">
        Loading case study...
      </div>
    );
  }
  if (!project) {
    return (
      <div className="py-24 text-center text-[#3b0059] bg-[#ffffff] min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <h2 className="heading-lg">Project not found</h2>
        <Link to="/portfolio" className="btn-kf btn-kf-primary">
          <ArrowLeft size={16} /> Back to Portfolio
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#f8f2fc] text-[#3b0059] min-h-screen pb-24">
      <section className="bg-[#280042] text-white py-16 sm:py-22 border-b border-[#3a005e] kf-halftone overflow-hidden">
        <div className="max-w-[1000px] mx-auto px-5 sm:px-6 relative z-10">
          <Link
            to="/portfolio"
            className="inline-flex items-center font-sans-clean text-sm font-semibold text-[#d8b4f0] hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft size={16} className="mr-2" /> Back to Portfolio
          </Link>

          <div className="space-y-4">
            <p className="eyebrow !text-[#e9d5ff] m-0">Case Study</p>
            <h1 className="display-l !text-white !text-[clamp(2.1rem,4.8vw,3.4rem)] m-0">
              {project.title}
            </h1>
            {project.subtitle && (
              <p className="body-lead !text-[#e9d5ff] max-w-3xl m-0">
                {project.subtitle}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 mt-10 pt-8 border-t border-[#7226a6]">
            <div>
              <span className="font-sans-clean text-xs font-bold uppercase tracking-[0.12em] text-[#e9d5ff] block mb-1.5">
                Project
              </span>
              <span className="text-white font-semibold text-base break-words">
                {project.client || '-'}
              </span>
            </div>
            <div>
              <span className="font-sans-clean text-xs font-bold uppercase tracking-[0.12em] text-[#e9d5ff] block mb-1.5">
                Industry
              </span>
              <span className="text-white font-semibold text-base break-words">
                {project.industry || '-'}
              </span>
            </div>
            <div>
              <span className="font-sans-clean text-xs font-bold uppercase tracking-[0.12em] text-[#e9d5ff] block mb-1.5">
                Service
              </span>
              <span className="text-white font-semibold text-base break-words">
                {project.category || '-'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {project.objective && (
        <section className="py-16 bg-[#ffffff] border-b border-[#d8b4f0]">
          <div className="max-w-[1000px] mx-auto px-5 sm:px-6 flex flex-col md:flex-row gap-8">
            <div className="md:w-1/3">
              <p className="eyebrow mb-2">Objective</p>
              <h2 className="heading-lg m-0">Project Objective</h2>
            </div>
            <div className="md:w-2/3">
              <p className="body-lead !text-[#3b0059] whitespace-pre-wrap m-0">
                {project.objective}
              </p>
            </div>
          </div>
        </section>
      )}

      {project.scope_of_work && project.scope_of_work.length > 0 && (
        <section className="py-16 bg-[#f8f2fc] border-b border-[#d8b4f0]">
          <div className="max-w-[1000px] mx-auto px-5 sm:px-6">
            <p className="eyebrow mb-2">Scope of Work</p>
            <h2 className="heading-lg mb-10">What I Optimized</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {project.scope_of_work.map((item: any, i: number) => (
                <div
                  key={i}
                  className="bg-[#ffffff] p-7 rounded-[6px] border border-[#d8b4f0]"
                >
                  <span className="text-[#9400d4] font-mono-tabular text-xs font-bold mb-3 block">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h4 className="heading-lg !text-xl mb-2">{item.title}</h4>
                  <p className="font-serif-editorial text-[#491d6b] text-sm leading-relaxed m-0">
                    {item.description}
                  </p>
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
              idx % 2 === 0 ? 'bg-[#ffffff]' : 'bg-[#f8f2fc]'
            } border-b border-[#d8b4f0]`}
          >
            <div className="max-w-[1000px] mx-auto px-5 sm:px-6 space-y-10">
              <div>
                <p className="eyebrow mb-2">{section.title}</p>
                <h2 className="heading-lg mb-4">{section.title}</h2>
                {section.text && (
                  <p className="body-lead !text-[#491d6b] max-w-3xl whitespace-pre-wrap m-0">
                    {section.text}
                  </p>
                )}
              </div>
              {section.image && (
                <div className="bg-[#280042] p-4 sm:p-6 rounded-[6px] border border-[#7226a6]">
                  <img
                    src={section.image}
                    alt={section.title}
                    className="w-full h-auto rounded-[4px]"
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}
            </div>
          </section>
        ))}

      {project.gallery && project.gallery.length > 0 && (
        <section className="py-16 bg-[#ffffff] border-b border-[#d8b4f0]">
          <div className="max-w-[1000px] mx-auto px-5 sm:px-6">
            <p className="eyebrow mb-2">Gallery</p>
            <h2 className="heading-lg mb-10">Project Screenshots</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.gallery.map((url: string, i: number) => (
                <div
                  key={i}
                  className="rounded-[6px] overflow-hidden border border-[#d8b4f0]"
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
        <section className="py-16 bg-[#ffffff] border-b border-[#d8b4f0]">
          <div className="max-w-[1000px] mx-auto px-5 sm:px-6">
            <p className="eyebrow mb-2">Approach</p>
            <h2 className="heading-lg mb-10">My Approach</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {project.approach.map((item: any, i: number) => (
                <div key={i} className="space-y-3 border-t border-[#3b0059] pt-5">
                  <span className="text-[#9400d4] font-mono-tabular text-xs font-bold block">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h4 className="heading-lg !text-lg m-0">{item.title}</h4>
                  <p className="font-serif-editorial text-[#491d6b] text-sm leading-relaxed m-0">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {project.why_work_with_me && project.why_work_with_me.length > 0 && (
        <section className="py-16 bg-[#f8f2fc]">
          <div className="max-w-[1000px] mx-auto px-5 sm:px-6">
            <p className="eyebrow mb-2">Why Work With Me</p>
            <h2 className="heading-lg mb-10">Why Work With Me</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {project.why_work_with_me.map((item: any, i: number) => (
                <div
                  key={i}
                  className="bg-[#ffffff] p-6 rounded-[6px] border border-[#d8b4f0]"
                >
                  <h4 className="heading-lg !text-lg mb-2">{item.title}</h4>
                  <p className="font-serif-editorial text-[#491d6b] text-sm leading-relaxed m-0">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16">
        <div className="max-w-[1000px] mx-auto px-5 sm:px-6">
          <div className="bg-[#280042] rounded-[6px] p-8 sm:p-12 text-center text-white overflow-hidden relative border border-[#7226a6] kf-halftone">
            <div className="relative z-10">
              <p className="eyebrow !text-[#e9d5ff] mb-3">Ready to Scale</p>
              <h2 className="heading-xl !text-white mb-4">
                Ready to Scale Your Meta Ads?
              </h2>
              <p className="body-lead !text-[#e9d5ff] mb-8 max-w-lg mx-auto">
                Let&apos;s discuss your tracking foundation and campaign structure for higher ROAS.
              </p>
              <Link to="/contact" className="btn-kf btn-kf-ember">
                <span>Get in Touch</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
