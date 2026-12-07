import { Outlet, Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X, MessageCircle, Mail, Phone, ArrowRight } from 'lucide-react';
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

      {/* Editorial Abyss Footer: Full Admin Dashboard Control */}
      <footer className="bg-[#0e1f4a] text-[#a9bddd] py-14 sm:py-16 border-t border-[#2e4f8c]/50 overflow-x-hidden w-full kf-halftone">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 pb-10 border-b border-[#2e4f8c]/55">
            <div className="sm:col-span-2 lg:col-span-3 space-y-5">
              <Link to="/" className="inline-flex items-center group">
                <BrandMark brandName={brandName} logoUrl={settings.site_logo} variant="footer" size="lg" />
              </Link>
              {(settings.footer_about === undefined || settings.footer_about.trim() !== '') && (
                <p className="text-[#a9bddd] max-w-xs leading-relaxed text-sm">
                  {settings.footer_about ||
                    'Facebook Ads & Server-Side Conversion API (CAPI) Specialist helping brands eliminate wasted ad spend and scale profitable revenue.'}
                </p>
              )}
            </div>

            <div className="lg:col-span-2">
              <h4 className="font-display uppercase tracking-wider text-white text-lg mb-4">
                {settings.footer_nav_heading || 'Navigation'}
              </h4>
              <ul className="space-y-2.5">
                {(() => {
                  let footerNav = navLinks.map((l, idx) => ({
                    id: `nav-${idx}`,
                    label: l.name,
                    url: l.path,
                    active: true,
                  }));
                  if (settings.footer_nav_links) {
                    try {
                      const parsed = JSON.parse(settings.footer_nav_links);
                      if (Array.isArray(parsed)) {
                        footerNav = parsed.filter((item: any) => item.active !== false && item.label && item.url);
                      }
                    } catch (e) {}
                  }
                  return footerNav.map((link) => {
                    const isExternal = /^https?:\/\//i.test(link.url) || link.url.startsWith('mailto:') || link.url.startsWith('tel:');
                    return (
                      <li key={link.id || link.label}>
                        {isExternal ? (
                          <a
                            href={link.url}
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-[#e9b85c] transition-colors text-sm inline-flex items-center gap-1.5"
                          >
                            <span>{link.label}</span>
                          </a>
                        ) : (
                          <Link
                            to={link.url}
                            className="hover:text-[#e9b85c] transition-colors text-sm inline-flex items-center gap-1.5"
                          >
                            <span>{link.label}</span>
                          </Link>
                        )}
                      </li>
                    );
                  });
                })()}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h4 className="font-display uppercase tracking-wider text-white text-lg mb-4">
                {settings.footer_follow_heading || 'Follow Us'}
              </h4>
              <div className="flex flex-wrap items-center gap-2">
                {(() => {
                  const socialsMap = new Map<string, { platform: string; url: string }>();
                  const addSocial = (platform: string, url?: string, uniqueKey?: string) => {
                    if (!url || url.trim() === '' || url.trim() === '#') return;
                    const key = (uniqueKey || platform).trim().toLowerCase();
                    if (!socialsMap.has(key)) {
                      socialsMap.set(key, { platform: platform.trim(), url: url.trim() });
                    }
                  };

                  let hasConfiguredList = false;
                  if (settings.social_links_list && settings.social_links_list.trim() !== '') {
                    try {
                      const parsed = JSON.parse(settings.social_links_list);
                      if (Array.isArray(parsed)) {
                        hasConfiguredList = true;
                        parsed
                          .filter((s: any) => s.active !== false && s.url && s.url !== '#')
                          .forEach((s: any, idx: number) =>
                            addSocial(s.platform || 'Website', s.url, s.id || `${s.platform}-${idx}`)
                          );
                      }
                    } catch (e) {}
                  }

                  if (!hasConfiguredList) {
                    addSocial('Facebook', settings.facebook_url);
                    addSocial('Instagram', settings.instagram_url);
                    addSocial('LinkedIn', settings.linkedin_url);
                    addSocial('YouTube', settings.youtube_url);
                    addSocial('Twitter', settings.twitter_url);
                    if (whatsappUrl && whatsappUrl !== '#') {
                      addSocial('WhatsApp', whatsappUrl);
                    }
                  }

                  return Array.from(socialsMap.values()).map((item, idx) => (
                    <SocialButton
                      key={idx}
                      platform={item.platform}
                      url={item.url}
                      variant="dark"
                      size="sm"
                    />
                  ));
                })()}
              </div>
              {(settings.footer_follow_text === undefined || settings.footer_follow_text.trim() !== '') && (
                <p className="text-xs text-[#a9bddd]/75 mt-3.5 leading-relaxed">
                  {settings.footer_follow_text || 'Follow for Facebook Ads, CAPI tracking & scaling insights.'}
                </p>
              )}
            </div>

            <div className="lg:col-span-4">
              <h4 className="font-display uppercase tracking-wider text-white text-lg mb-4">
                {settings.footer_contact_heading || 'Contact'}
              </h4>
              <div className="space-y-3 text-sm">
                {(settings.footer_show_email ?? 'true') !== 'false' &&
                  (settings.contact_email || 'mehedihasanofficial.mkt@gmail.com') && (
                    <a
                      href={`mailto:${settings.contact_email || 'mehedihasanofficial.mkt@gmail.com'}`}
                      className="flex items-center gap-2.5 text-[#a9bddd] hover:text-white transition-colors group"
                    >
                      <Mail size={15} className="text-[#e9b85c] shrink-0 group-hover:scale-110 transition-transform" />
                      <span className="leading-snug">
                        {settings.contact_email || 'mehedihasanofficial.mkt@gmail.com'}
                      </span>
                    </a>
                  )}
                {(settings.footer_show_phone ?? 'true') !== 'false' &&
                  (settings.contact_phone || '+8801895424172') && (
                    <a
                      href={`tel:${(settings.contact_phone || '+8801895424172').replace(/\s+/g, '')}`}
                      className="flex items-center gap-2.5 text-[#a9bddd] hover:text-white transition-colors group"
                    >
                      <Phone size={15} className="text-[#e9b85c] shrink-0 group-hover:scale-110 transition-transform" />
                      <span className="font-mono-tabular">{settings.contact_phone || '+8801895424172'}</span>
                    </a>
                  )}
                {(settings.footer_show_cta ?? 'true') !== 'false' &&
                  (settings.footer_cta_text === undefined || settings.footer_cta_text.trim() !== '') && (
                    <div className="pt-1">
                      {/^https?:\/\//i.test(settings.footer_cta_link || '') ? (
                        <a
                          href={settings.footer_cta_link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#e9b85c] hover:text-white transition-colors"
                        >
                          <span>{settings.footer_cta_text || 'Book Free Ad Audit'}</span>
                          <ArrowRight size={13} />
                        </a>
                      ) : (
                        <Link
                          to={settings.footer_cta_link || '/contact'}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#e9b85c] hover:text-white transition-colors"
                        >
                          <span>{settings.footer_cta_text || 'Book Free Ad Audit'}</span>
                          <ArrowRight size={13} />
                        </Link>
                      )}
                    </div>
                  )}
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#a9bddd]/80">
            <p>
              {settings.footer_copyright ||
                `© ${new Date().getFullYear()} ${brandName}. All rights reserved.`}
            </p>
            {(settings.footer_bottom_right === undefined || settings.footer_bottom_right.trim() !== '') && (
              <p className="italic">
                {settings.footer_bottom_right ||
                  (settings.contact_location
                    ? `Based in ${settings.contact_location} · Working worldwide`
                    : 'Based in Bangladesh · Working worldwide')}
              </p>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
