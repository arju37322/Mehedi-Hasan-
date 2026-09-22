import fs from 'fs';

let code = fs.readFileSync('src/pages/public/About.tsx', 'utf8');

const parseCoreSkills = `
  const coreSkills = settings.about_core_skills 
    ? settings.about_core_skills.split(',').map(s => s.trim()).filter(Boolean) 
    : ['Meta Ads Manager', 'Conversion API', 'Meta Pixel', 'Google Analytics 4', 'Google Tag Manager', 'Retargeting', 'ROAS Optimization'];
`;

code = code.replace(
  'const [settings, setSettings] = useState<Record<string, string>>({});',
  'const [settings, setSettings] = useState<Record<string, string>>({});\n' + parseCoreSkills
);

code = code.replace(
  '<h1 className="text-4xl md:text-5xl font-bold text-slate-900">About Mehedi Hasan</h1>',
  '<h1 className="text-4xl md:text-5xl font-bold text-slate-900">{settings.about_title || "About Mehedi Hasan"}</h1>'
);

code = code.replace(
  '<h2 className="text-xl font-medium text-blue-600">Digital Marketer & Meta Ads Tracking Specialist</h2>',
  '<h2 className="text-xl font-medium text-blue-600">{settings.about_subtitle || "Digital Marketer & Meta Ads Tracking Specialist"}</h2>'
);

code = code.replace(
  `              <p>
                My approach is centered around measurable business growth. Traffic and clicks are meaningless without conversions and a strong return on ad spend (ROAS).
              </p>`,
  `              <p>
                {settings.about_text_2 || "My approach is centered around measurable business growth. Traffic and clicks are meaningless without conversions and a strong return on ad spend (ROAS)."}
              </p>`
);

code = code.replace(
  "{['Meta Ads Manager', 'Conversion API', 'Meta Pixel', 'Google Analytics 4', 'Google Tag Manager', 'Retargeting', 'ROAS Optimization'].map(skill => (",
  "{coreSkills.map(skill => ("
);

fs.writeFileSync('src/pages/public/About.tsx', code);
