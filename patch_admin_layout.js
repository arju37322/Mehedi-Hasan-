import fs from 'fs';

let code = fs.readFileSync('src/components/layout/AdminLayout.tsx', 'utf8');

const importSearch = `import { LayoutDashboard, Briefcase, Folders, MessageSquare, Users, Settings, LogOut, HelpCircle } from 'lucide-react';`;
const importReplace = `import { LayoutDashboard, Briefcase, Folders, MessageSquare, Users, Settings, LogOut, HelpCircle, Home, User, Mail } from 'lucide-react';`;
code = code.replace(importSearch, importReplace);

const navSearch = `  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Leads', path: '/admin/leads', icon: Users },
    { name: 'Services', path: '/admin/services', icon: Briefcase },
    { name: 'Portfolio', path: '/admin/portfolio', icon: Folders },
    { name: 'Feedback', path: '/admin/testimonials', icon: MessageSquare },
    { name: 'FAQs', path: '/admin/faqs', icon: HelpCircle },
    { name: 'Settings', path: '/admin/settings', icon: Settings },
  ];`;
  
const navReplace = `  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Home Page', path: '/admin/home', icon: Home },
    { name: 'About', path: '/admin/about', icon: User },
    { name: 'Services', path: '/admin/services', icon: Briefcase },
    { name: 'Portfolio', path: '/admin/portfolio', icon: Folders },
    { name: 'Client Feedback', path: '/admin/testimonials', icon: MessageSquare },
    { name: 'Contact', path: '/admin/contact', icon: Mail },
    { name: 'Leads', path: '/admin/leads', icon: Users },
    { name: 'FAQs', path: '/admin/faqs', icon: HelpCircle },
    { name: 'General Settings', path: '/admin/settings', icon: Settings },
  ];`;
  
code = code.replace(navSearch, navReplace);
fs.writeFileSync('src/components/layout/AdminLayout.tsx', code);
