import fs from 'fs';

let code = fs.readFileSync('src/pages/public/CaseStudy.tsx', 'utf8');

const search = `          {(project.thumbnail || project.image) && (
            <div className="mt-12 rounded-3xl overflow-hidden shadow-xl border border-slate-100">
              <img src={project.thumbnail || project.image} alt={project.title} className="w-full h-auto max-h-[70vh] object-cover" />
            </div>
          )}`;

const replace = ``;

code = code.replace(search, replace);
fs.writeFileSync('src/pages/public/CaseStudy.tsx', code);
