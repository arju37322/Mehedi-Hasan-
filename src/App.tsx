import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SettingsProvider } from '@/src/context/SettingsContext';
import PublicLayout from '@/src/components/layout/PublicLayout';
import AdminLayout from '@/src/components/layout/AdminLayout';
import Home from '@/src/pages/public/Home';
import About from '@/src/pages/public/About';
import Services from '@/src/pages/public/Services';
import ServiceDetail from '@/src/pages/public/ServiceDetail';
import Portfolio from '@/src/pages/public/Portfolio';
import CaseStudy from '@/src/pages/public/CaseStudy';
import Contact from '@/src/pages/public/Contact';
import ClientFeedback from '@/src/pages/public/ClientFeedback';
import AdminLogin from '@/src/pages/public/AdminLogin';
import AdminDashboard from '@/src/pages/admin/AdminDashboard';
import AdminHome from '@/src/pages/admin/AdminHome';
import AdminAbout from '@/src/pages/admin/AdminAbout';
import AdminContact from '@/src/pages/admin/AdminContact';
import AdminLeads from '@/src/pages/admin/AdminLeads';
import AdminServices from '@/src/pages/admin/AdminServices';
import AdminPortfolio from '@/src/pages/admin/AdminPortfolio';
import AdminSettings from '@/src/pages/admin/AdminSettings';
import AdminPageHeaders from '@/src/pages/admin/AdminPageHeaders';
import AdminTestimonials from '@/src/pages/admin/AdminTestimonials';
import AdminFaqs from '@/src/pages/admin/AdminFaqs';
import AdminClients from '@/src/pages/admin/AdminClients';

export default function App() {
  return (
    <SettingsProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PublicLayout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="services" element={<Services />} />
            <Route path="services/:slug" element={<ServiceDetail />} />
            <Route path="portfolio" element={<Portfolio />} />
            <Route path="portfolio/:slug" element={<CaseStudy />} />
            <Route path="contact" element={<Contact />} />
            <Route path="feedback" element={<ClientFeedback />} />
          </Route>
          
          <Route path="/admin/login" element={<AdminLogin />} />
          
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="home" element={<AdminHome />} />
            <Route path="about" element={<AdminAbout />} />
            <Route path="contact" element={<AdminContact />} />
            <Route path="leads" element={<AdminLeads />} />
            <Route path="services" element={<AdminServices />} />
            <Route path="portfolio" element={<AdminPortfolio />} />
            <Route path="testimonials" element={<AdminTestimonials />} />
            <Route path="clients" element={<AdminClients />} />
            <Route path="faqs" element={<AdminFaqs />} />
            <Route path="page-headers" element={<AdminPageHeaders />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </SettingsProvider>
  );
}
