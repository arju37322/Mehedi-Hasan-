import fs from 'fs';

let code = fs.readFileSync('src/pages/public/Home.tsx', 'utf8');

code = code.replace(
  '<span className="text-sm font-medium text-slate-300">Digital Marketer | Meta Ads & Tracking Specialist</span>',
  '<span className="text-sm font-medium text-slate-300">{settings.hero_badge || "Digital Marketer | Meta Ads & Tracking Specialist"}</span>'
);

fs.writeFileSync('src/pages/public/Home.tsx', code);
