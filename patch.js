const fs = require('fs');
const file = 'src/components/layout/PublicLayout.tsx';
let content = fs.readFileSync(file, 'utf8');
content = content.replace(
  `{settings.site_logo ? (\n              <img src={settings.site_logo} alt={settings.site_name || 'Logo'} className="h-8 w-auto object-contain" />\n            ) : null}\n            <span>{settings.site_name || <><span className="text-slate-900">Mehedi</span><span className="text-blue-600">Hasan</span></>}</span>`,
  `{settings.site_logo ? (\n              <img src={settings.site_logo} alt={settings.site_name || 'Logo'} className="h-8 w-auto object-contain" />\n            ) : (\n              <span>{settings.site_name || <><span className="text-slate-900">Mehedi</span><span className="text-blue-600">Hasan</span></>}</span>\n            )}`
);
fs.writeFileSync(file, content);
