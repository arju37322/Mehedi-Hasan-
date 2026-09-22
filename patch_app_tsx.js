import fs from 'fs';

let code = fs.readFileSync('src/App.tsx', 'utf8');

const importSearch = `import AdminDashboard from '@/src/pages/admin/AdminDashboard';`;
const importReplace = `import AdminDashboard from '@/src/pages/admin/AdminDashboard';
import AdminHome from '@/src/pages/admin/AdminHome';
import AdminAbout from '@/src/pages/admin/AdminAbout';
import AdminContact from '@/src/pages/admin/AdminContact';`;
code = code.replace(importSearch, importReplace);

const routeSearch = `          <Route path="dashboard" element={<AdminDashboard />} />`;
const routeReplace = `          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="home" element={<AdminHome />} />
          <Route path="about" element={<AdminAbout />} />
          <Route path="contact" element={<AdminContact />} />`;
code = code.replace(routeSearch, routeReplace);

fs.writeFileSync('src/App.tsx', code);
