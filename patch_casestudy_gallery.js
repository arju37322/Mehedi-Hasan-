import fs from 'fs';

let code = fs.readFileSync('src/pages/public/CaseStudy.tsx', 'utf8');

const safeParseBlock = `          found.custom_sections = safeParse(found.custom_sections);
          setProject(found);`;
const newSafeParseBlock = `          found.custom_sections = safeParse(found.custom_sections);
          found.gallery = safeParse(found.gallery);
          setProject(found);`;
code = code.replace(safeParseBlock, newSafeParseBlock);

const approachSearch = `      {/* Approach */}`;
const galleryRender = `      {/* Gallery */}
      {project.gallery && project.gallery.length > 0 && (
        <section className="py-16 bg-white border-b border-slate-100">
          <div className="container mx-auto px-4 max-w-5xl">
            <span className="text-xs font-bold tracking-widest text-slate-400 uppercase">GALLERY</span>
            <h2 className="text-3xl font-bold text-slate-900 mt-2 mb-12">Project Screenshots</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.gallery.map((url: string, i: number) => (
                <div key={i} className="rounded-2xl overflow-hidden shadow-sm border border-slate-100">
                  <img src={url} alt={\`Screenshot \${i+1}\`} className="w-full h-auto object-cover" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Approach */}`;

code = code.replace(approachSearch, galleryRender);

fs.writeFileSync('src/pages/public/CaseStudy.tsx', code);
