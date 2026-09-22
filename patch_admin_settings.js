import fs from 'fs';

let code = fs.readFileSync('src/pages/admin/AdminSettings.tsx', 'utf8');

const heroSearch = `<h3 className="text-lg font-bold text-slate-900 border-b pb-2">Hero Section</h3>`;
const heroAdd = `<h3 className="text-lg font-bold text-slate-900 border-b pb-2">Hero Section</h3>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Hero Badge Text</label>
              <Input 
                value={settings.hero_badge || ''} 
                onChange={(e) => handleChange('hero_badge', e.target.value)} 
                placeholder="Digital Marketer | Meta Ads & Tracking Specialist"
              />
            </div>`;

code = code.replace(heroSearch, heroAdd);

const aboutSearch = `<div className="space-y-4 pt-4 border-t">
            <h3 className="text-lg font-bold text-slate-900 border-b pb-2">About Section</h3>`;

const aboutAdd = `<div className="space-y-4 pt-4 border-t">
            <h3 className="text-lg font-bold text-slate-900 border-b pb-2">About Section</h3>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">About Title</label>
              <Input 
                value={settings.about_title || ''} 
                onChange={(e) => handleChange('about_title', e.target.value)} 
                placeholder="About Mehedi Hasan"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">About Subtitle</label>
              <Input 
                value={settings.about_subtitle || ''} 
                onChange={(e) => handleChange('about_subtitle', e.target.value)} 
                placeholder="Digital Marketer & Meta Ads Tracking Specialist"
              />
            </div>`;

code = code.replace(aboutSearch, aboutAdd);

const aboutTextSearch = `            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">About Text</label>
              <Textarea 
                value={settings.about_text || ''} 
                onChange={(e) => handleChange('about_text', e.target.value)} 
                rows={5}
              />
            </div>
          </div>`;

const aboutTextAdd = `            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">About Text (Paragraph 1)</label>
              <Textarea 
                value={settings.about_text || ''} 
                onChange={(e) => handleChange('about_text', e.target.value)} 
                rows={3}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">About Text (Paragraph 2)</label>
              <Textarea 
                value={settings.about_text_2 || ''} 
                onChange={(e) => handleChange('about_text_2', e.target.value)} 
                rows={3}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Core Competencies / Skills (Comma Separated)</label>
              <Textarea 
                value={settings.about_core_skills || ''} 
                onChange={(e) => handleChange('about_core_skills', e.target.value)} 
                placeholder="Meta Ads Manager, Conversion API, Meta Pixel, Google Analytics 4, Retargeting"
                rows={2}
              />
              <p className="text-xs text-slate-500 mt-1">Separate each skill with a comma (e.g. Meta Ads, Google Analytics, SEO)</p>
            </div>
          </div>`;

code = code.replace(aboutTextSearch, aboutTextAdd);

fs.writeFileSync('src/pages/admin/AdminSettings.tsx', code);
