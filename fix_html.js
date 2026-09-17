import fs from 'fs';

function fixFile(file) {
  let code = fs.readFileSync(file, 'utf8');
  code = code.replace("</Reorder.Group>\n          {", "</Reorder.Group>\n        </div>\n          {");
  fs.writeFileSync(file, code);
}

fixFile('src/pages/admin/AdminPortfolio.tsx');
fixFile('src/pages/admin/AdminServices.tsx');
fixFile('src/pages/admin/AdminTestimonials.tsx');
