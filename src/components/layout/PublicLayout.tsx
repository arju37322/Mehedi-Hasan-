import { Outlet, Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X, MessageCircle, Mail } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';
import { SocialButton } from '../common/SocialButton';
import { useSettings } from '@/src/context/SettingsContext';

export default function PublicLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { settings, isLoaded } = useSettings();
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'About', path: '/about' },
    { name: 'Client Feedback', path: '/feedback' },
    { name: 'Contact', path: '/contact' },
  ];

  // Header branding texts
  const brandName = settings.site_name || 'Mehedi Hasan';
  const headerSubtitle = settings.header_subtitle || settings.hero_badge || 'Digital Marketer | Meta Ads & Tracking Specialist';
  const avatarImage = settings.site_logo || (isLoaded ? (settings.hero_image || '/my-pic-website.png') : (settings.hero_image || ''));
  const whatsappNumber = (settings.contact_phone || '+8801895424172').replace(/[^0-9]/g, '');
  const customWhatsappUrl = settings.header_whatsapp_url?.trim();
  const whatsappUrl = customWhatsappUrl
    ? (customWhatsappUrl.startsWith('http') ? customWhatsappUrl : `https://wa.me/${customWhatsappUrl.replace(/[^0-9]/g, '')}`)
    : (settings.whatsapp_url || `https://wa.me/${whatsappNumber}`);
  const isWhatsappEnabled = (settings.header_whatsapp_enabled ?? 'true') !== 'false';
  const whatsappButtonText = settings.header_whatsapp_text?.trim() || 'Chat on WhatsApp';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-emerald-200 overflow-x-hidden w-full max-w-full">
      <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur-md transition-all">
        <div className="container mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          
          {/* Header Branding matching Screenshot 3 */}
          <Link to="/" className="flex items-center gap-3 group text-left min-w-0 pr-2">
            <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden ring-2 ring-emerald-700/20 border-2 border-white shadow-xs shrink-0 bg-slate-100 flex items-center justify-center">
              {avatarImage ? (
                <img 
                  src={avatarImage} 
                  alt={brandName} 
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105" 
                />
              ) : (
                <div className="w-full h-full bg-emerald-100/70 text-emerald-800 font-bold flex items-center justify-center text-sm">
                  {brandName ? brandName.charAt(0) : 'M'}
                </div>
              )}
            </div>
            <div className="flex flex-col justify-center min-w-0">
              <span className="font-brand font-bold text-lg sm:text-xl md:text-2xl text-emerald-950 group-hover:text-emerald-700 tracking-tight leading-tight transition-colors truncate">
                {brandName}
              </span>
              <span className="font-heading text-[9px] sm:text-[10px] md:text-[11px] font-bold tracking-widest text-slate-500 uppercase mt-0.5 truncate leading-none">
                {headerSubtitle}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation + Header WhatsApp & Contact Buttons matching Screenshot 4 */}
          <nav className="hidden lg:flex items-center space-x-5 xl:space-x-7 font-heading">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-semibold transition-colors hover:text-emerald-600 ${
                  location.pathname === link.path ? 'text-emerald-600' : 'text-slate-600'
                }`}
              >
                {link.name}
              </Link>
            ))}

            {isWhatsappEnabled && (
              <div className="flex items-center pl-1">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold text-sm shadow-sm transition-all hover:shadow-md active:scale-95 shrink-0"
                  title="Chat with Mehedi Hasan on WhatsApp"
                >
                  <MessageCircle size={18} className="fill-white/20 shrink-0" />
                  <span>{whatsappButtonText}</span>
                </a>
              </div>
            )}
          </nav>

          <div className="flex items-center gap-2 lg:hidden">
            {isWhatsappEnabled && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#25D366] text-white font-semibold text-xs shadow-xs"
                title="WhatsApp"
              >
                <MessageCircle size={15} />
                <span>{whatsappButtonText.length > 12 ? 'WhatsApp' : whatsappButtonText}</span>
              </a>
            )}
            <button
              className="p-2 text-slate-600 hover:text-slate-900 focus:outline-none"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-b border-slate-200 bg-white shadow-lg overflow-hidden font-heading"
          >
            <nav className="flex flex-col p-4 sm:p-6 space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-base font-semibold py-1.5 ${
                    location.pathname === link.path ? 'text-emerald-600' : 'text-slate-700'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              {isWhatsappEnabled && (
                <div className="pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold text-sm shadow-sm transition-all"
                  >
                    <MessageCircle size={18} />
                    <span>{whatsappButtonText}</span>
                  </a>
                </div>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 w-full max-w-full overflow-x-hidden">
        <Outlet />
      </main>

      <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800 overflow-x-hidden w-full">
        <div className="container mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-emerald-500/40 border border-slate-700 shrink-0 bg-slate-800 flex items-center justify-center">
                {avatarImage ? (
                  <img src={avatarImage} alt={brandName} className="w-full h-full object-cover object-top" loading="lazy" />
                ) : (
                  <div className="w-full h-full bg-slate-800 text-emerald-400 font-bold flex items-center justify-center text-xs">
                    {brandName ? brandName.charAt(0) : 'M'}
                  </div>
                )}
              </div>
              <div>
                <h3 className="text-xl font-bold font-brand text-white">{brandName}</h3>
                <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 font-heading">
                  {headerSubtitle}
                </p>
              </div>
            </div>
            <p className="text-slate-400 max-w-sm leading-relaxed text-sm">
              {settings.footer_about || "Digital Marketer & Meta Ads Tracking Specialist helping businesses grow with data-driven strategies."}
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4 font-heading">Quick Links</h4>
            <ul className="space-y-2">
              {navLinks.map(link => (
                <li key={link.name}>
                  <Link to={link.path} className="hover:text-emerald-400 transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0">
            <h4 className="font-semibold text-white mb-4 font-heading">Connect</h4>
            
            {/* Pure Social Media Logos matching Screenshot 5 (Email & WhatsApp buttons removed from here) */}
            <div className="flex flex-wrap items-center gap-2.5 mb-6">
              {(() => {
                let socialsList: { platform: string; url: string }[] = [];
                if (settings.social_links_list) {
                  try {
                    socialsList = JSON.parse(settings.social_links_list)
                      .filter((s: any) => s.active !== false && s.url && s.url !== '#')
                      .map((s: any) => ({ platform: s.platform, url: s.url }));
                  } catch (e) {}
                }
                if (socialsList.length === 0) {
                  if (settings.facebook_url && settings.facebook_url !== '#') socialsList.push({ platform: 'Facebook', url: settings.facebook_url });
                  if (settings.instagram_url && settings.instagram_url !== '#') socialsList.push({ platform: 'Instagram', url: settings.instagram_url });
                  if (settings.linkedin_url && settings.linkedin_url !== '#') socialsList.push({ platform: 'LinkedIn', url: settings.linkedin_url });
                  if (settings.youtube_url && settings.youtube_url !== '#') socialsList.push({ platform: 'YouTube', url: settings.youtube_url });
                  if (settings.twitter_url && settings.twitter_url !== '#') socialsList.push({ platform: 'Twitter', url: settings.twitter_url });
                }
                
                // Deduplicate by platform
                const unique = Array.from(new Map(socialsList.map(item => [item.platform.toLowerCase(), item])).values());
                return unique.map((item, idx) => (
                  <SocialButton 
                    key={idx} 
                    platform={item.platform} 
                    url={item.url} 
                    variant="dark" 
                    size="md" 
                  />
                ));
              })()}
            </div>
          </div>
        </div>

        {/* Footer Bottom: Copyright on the left/center, Clean professional Email & Phone on the side matching Screenshot 5 */}
        <div className="container mx-auto px-4 sm:px-6 mt-10 pt-6 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-400">
          <p className="text-slate-500 text-center md:text-left">
            {settings.footer_copyright || `© ${new Date().getFullYear()} Md Mehedi Hasan. All rights reserved.`}
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-6 gap-y-2 text-slate-400">
            {settings.contact_email && (
              <a 
                href={`mailto:${settings.contact_email}`} 
                className="inline-flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
                title="Send an email"
              >
                <Mail size={14} className="text-emerald-400" />
                <span>{settings.contact_email}</span>
              </a>
            )}
            {settings.contact_phone && (
              <a 
                href={`https://wa.me/${settings.contact_phone.replace(/[^0-9]/g, '')}`} 
                target="_blank" 
                rel="noreferrer" 
                className="inline-flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
                title="Chat on WhatsApp"
              >
                <MessageCircle size={14} className="text-emerald-400" />
                <span>{settings.contact_phone}</span>
              </a>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
