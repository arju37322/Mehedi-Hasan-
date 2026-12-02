import { Outlet, Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X, MessageCircle, Mail, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SocialButton } from '../common/SocialButton';
import { BrandMark } from '../common/BrandMark';
import { useSettings } from '@/src/context/SettingsContext';

const DEFAULT_PORTRAIT = '/assets/aistudio/MY_pic_b5cc58a7.jpeg';

export default function PublicLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { settings } = useSettings();
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'About', path: '/about' },
    { name: 'Feedback', path: '/feedback' },
    { name: 'Contact', path: '/contact' },
  ];

  const brandName = settings.site_name || 'Mehedi Hasan';

  const rawPortrait = settings.hero_image;
  const portraitAvatar =
    !rawPortrait || rawPortrait === '/my-pic-website.png' ? DEFAULT_PORTRAIT : rawPortrait;

  const whatsappNumber = (settings.contact_phone || '+8801895424172').replace(/[^0-9]/g, '');
  const customWhatsappUrl = settings.header_whatsapp_url?.trim();
  const whatsappUrl = customWhatsappUrl
    ? (customWhatsappUrl.startsWith('http')
        ? customWhatsappUrl
        : `https://wa.me/${customWhatsappUrl.replace(/[^0-9]/g, '')}`)
    : settings.whatsapp_url && settings.whatsapp_url !== '#'
      ? settings.whatsapp_url
      : `https://wa.me/${whatsappNumber}`;
  const isWhatsappEnabled = (settings.header_whatsapp_enabled ?? 'true') !== 'false';
  const whatsappButtonText = settings.header_whatsapp_text?.trim() || 'Free Consultation';

  return (
    <div className="public-site min-h-screen flex flex-col bg-[#ffffff] text-[#1e3a6e] selection:bg-[#e9b85c]/30 overflow-x-hidden w-full max-w-full">
      {/* Header matching khalidfarhan.com: fixed height 88px, backdrop blur, BrandMark + centered Fraunces links + pill CTA with avatar */}
      <header className="sticky top-0 z-50 w-full border-b border-[#e2e7f0]/75 bg-white/88 backdrop-blur-md transition-all">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 h-[88px] flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] gap-6">
          {/* Zone 1: Brand Lockup (Transparent Color-Matched Logo + Name ONLY) */}
          <div className="flex items-center justify-start">
            <Link to="/" className="inline-flex items-center group shrink-0">
              <BrandMark brandName={brandName} logoUrl={settings.site_logo} variant="header" size="md" />
            </Link>
          </div>

          {/* Zone 2: Centered Single-Line Nav Links matching khalidfarhan.com */}
          <nav className="hidden lg:flex items-center justify-center gap-[30px]">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative py-1 text-[0.96rem] font-normal whitespace-nowrap shrink-0 transition-opacity duration-150 ${
                    isActive
                      ? 'text-[#1e3a6e] font-semibold'
                      : 'text-[#1e3a6e] hover:opacity-55'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#1e3a6e] rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Pill Action Button with Circular Portrait Avatar (Exact khalidfarhan.com header button) */}
          <div className="flex items-center justify-end gap-3 shrink-0">
            {isWhatsappEnabled ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="hidden lg:inline-flex items-center gap-2.5 pl-2.5 pr-[18px] py-2 rounded-full bg-[#1e3a6e] hover:bg-[#0e1f4a] text-white text-[0.83rem] font-medium border border-[#1e3a6e] transition-all duration-200 hover:opacity-90 whitespace-nowrap shrink-0"
                title={`Chat with ${brandName}`}
              >
                <span className="w-7 h-7 rounded-full overflow-hidden bg-[#a9bddd] shrink-0">
                  <img
                    src={portraitAvatar}
                    alt={brandName}
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                </span>
                <span>{whatsappButtonText}</span>
              </a>
            ) : (
              <Link
                to="/contact"
                className="hidden lg:inline-flex items-center gap-2.5 pl-2.5 pr-[18px] py-2 rounded-full bg-[#1e3a6e] hover:bg-[#0e1f4a] text-white text-[0.83rem] font-medium border border-[#1e3a6e] transition-all duration-200 hover:opacity-90 whitespace-nowrap shrink-0"
              >
                <span className="w-7 h-7 rounded-full overflow-hidden bg-[#a9bddd] shrink-0">
                  <img
                    src={portraitAvatar}
                    alt={brandName}
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                </span>
                <span>Book Free Audit</span>
              </Link>
            )}

            <button
              className="lg:hidden p-2 text-[#1e3a6e] hover:text-[#e8552e] focus:outline-none rounded-lg"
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
            transition={{ duration: 0.2 }}
            className="lg:hidden border-b border-[#a9bddd]/45 bg-white shadow-lg overflow-hidden"
          >
            <nav className="flex flex-col p-5 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-base font-medium py-2 px-2 rounded-lg transition-colors ${
                    location.pathname === link.path
                      ? 'text-[#e8552e] bg-[#f2f5fa]'
                      : 'text-[#1e3a6e] hover:bg-[#f2f5fa]'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-3 border-t border-[#a9bddd]/35">
                {isWhatsappEnabled ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-full bg-[#1e3a6e] hover:bg-[#0e1f4a] text-white font-semibold text-sm shadow-sm transition-all"
                  >
                    <span className="w-6 h-6 rounded-full overflow-hidden bg-[#a9bddd] shrink-0">
                      <img
                        src={portraitAvatar}
                        alt={brandName}
                        className="w-full h-full object-cover object-top"
                        referrerPolicy="no-referrer"
                      />
                    </span>
                    <span>{whatsappButtonText}</span>
                  </a>
                ) : (
                  <Link
                    to="/contact"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#1e3a6e] text-white font-semibold text-sm"
                  >
                    <span className="w-6 h-6 rounded-full overflow-hidden bg-[#a9bddd] shrink-0">
                      <img
                        src={portraitAvatar}
                        alt={brandName}
                        className="w-full h-full object-cover object-top"
                        referrerPolicy="no-referrer"
                      />
                    </span>
                    <span>Book Free Audit</span>
                    <ArrowRight size={15} />
                  </Link>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 w-full max-w-full overflow-x-hidden">
        <Outlet />
      </main>

      {/* Editorial Abyss Footer: Logo + Name ONLY (zero subtitle beneath name) */}
      <footer className="bg-[#0e1f4a] text-[#a9bddd] py-14 sm:py-16 border-t border-[#2e4f8c]/50 overflow-x-hidden w-full kf-halftone">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#2e4f8c]/55">
            <div className="md:col-span-5 space-y-5">
              <Link to="/" className="inline-flex items-center group">
                <BrandMark brandName={brandName} logoUrl={settings.site_logo} variant="footer" size="lg" />
              </Link>
              <p className="text-[#a9bddd] max-w-sm leading-relaxed text-sm">
                {settings.footer_about ||
                  'Digital Marketer & Meta Ads Tracking Specialist helping businesses scale with accurate data and profitable paid media.'}
              </p>
            </div>

            <div className="md:col-span-3">
              <h4 className="font-display uppercase tracking-wider text-white text-lg mb-4">Navigation</h4>
              <ul className="space-y-2.5">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="hover:text-[#e9b85c] transition-colors text-sm inline-flex items-center gap-1.5"
                    >
                      <span>{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h4 className="font-display uppercase tracking-wider text-white text-lg mb-4">Connect</h4>
              <div className="flex flex-wrap items-center gap-2.5 mb-5">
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
                    if (settings.facebook_url && settings.facebook_url !== '#')
                      socialsList.push({ platform: 'Facebook', url: settings.facebook_url });
                    if (settings.instagram_url && settings.instagram_url !== '#')
                      socialsList.push({ platform: 'Instagram', url: settings.instagram_url });
                    if (settings.linkedin_url && settings.linkedin_url !== '#')
                      socialsList.push({ platform: 'LinkedIn', url: settings.linkedin_url });
                    if (settings.youtube_url && settings.youtube_url !== '#')
                      socialsList.push({ platform: 'YouTube', url: settings.youtube_url });
                    if (settings.twitter_url && settings.twitter_url !== '#')
                      socialsList.push({ platform: 'Twitter', url: settings.twitter_url });
                  }

                  const unique = Array.from(
                    new Map(socialsList.map((item) => [item.platform.toLowerCase(), item])).values()
                  );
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
              <div className="space-y-2 text-sm">
                {settings.contact_email && (
                  <a
                    href={`mailto:${settings.contact_email}`}
                    className="flex items-center gap-2 text-[#a9bddd] hover:text-white transition-colors"
                  >
                    <Mail size={14} className="text-[#e9b85c] shrink-0" />
                    <span className="truncate">{settings.contact_email}</span>
                  </a>
                )}
                {settings.contact_phone && (
                  <a
                    href={`https://wa.me/${settings.contact_phone.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-[#a9bddd] hover:text-white transition-colors"
                  >
                    <MessageCircle size={14} className="text-[#e9b85c] shrink-0" />
                    <span>{settings.contact_phone}</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#a9bddd]/80">
            <p>
              {settings.footer_copyright ||
                `© ${new Date().getFullYear()} ${brandName}. All rights reserved.`}
            </p>
            <p className="italic">
              {settings.contact_location
                ? `Based in ${settings.contact_location} · Working worldwide`
                : 'Based in Bangladesh · Working worldwide'}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
