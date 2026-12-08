import { Outlet, Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X, Mail, Phone, ArrowRight } from 'lucide-react';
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

  const brandName = settings.site_name || 'Mehedi Arju';
  const headerLogoHeight = Number(settings.header_logo_height) || 34;
  const footerLogoHeight = Number(settings.footer_logo_height) || 44;
  const brandLogoScale =
    settings.brand_logo_scale !== undefined && settings.brand_logo_scale !== ''
      ? Number(settings.brand_logo_scale)
      : 100;
  const brandLogoGap =
    settings.brand_logo_gap !== undefined && settings.brand_logo_gap !== ''
      ? Number(settings.brand_logo_gap)
      : undefined;
  const brandLogoOffsetY =
    settings.brand_logo_offset_y !== undefined && settings.brand_logo_offset_y !== ''
      ? Number(settings.brand_logo_offset_y)
      : 0;
  const logoDisplayMode =
    settings.logo_display_mode === 'image_only' ? 'image_only' : 'unified';
  const logoColorMode =
    settings.logo_color_mode === 'original' ? 'original' : 'theme';

  const rawPortrait = settings.hero_image;
  const portraitAvatar =
    !rawPortrait || rawPortrait === '/my-pic-website.png' ? DEFAULT_PORTRAIT : rawPortrait;

  const whatsappNumber = (settings.contact_phone || '+8801895424172').replace(/[^0-9]/g, '');
  const customWhatsappUrl = settings.header_whatsapp_url?.trim();
  const whatsappUrl = customWhatsappUrl
    ? customWhatsappUrl.startsWith('http')
      ? customWhatsappUrl
      : `https://wa.me/${customWhatsappUrl.replace(/[^0-9]/g, '')}`
    : settings.whatsapp_url && settings.whatsapp_url !== '#'
      ? settings.whatsapp_url
      : `https://wa.me/${whatsappNumber}`;
  const isWhatsappEnabled = (settings.header_whatsapp_enabled ?? 'true') !== 'false';
  const whatsappButtonText = settings.header_whatsapp_text?.trim() || 'Free Consultation';

  return (
    <div className="public-site min-h-screen flex flex-col bg-[#ffffff] text-[#3b0059] selection:bg-[#9400d4]/20 overflow-x-hidden w-full max-w-full">
      {/* Header matching khalidfarhan.com layout in Purple & White with avatar CTA */}
      <header className="sticky top-0 z-50 w-full border-b border-[#ebdcf7] bg-white/95 backdrop-blur-md transition-all">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 min-h-[74px] sm:min-h-[84px] py-2 flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] gap-6">
          {/* Zone 1: Unified Brand Logo */}
          <div className="flex items-center justify-start">
            <Link to="/" className="inline-flex items-center group shrink-0">
              <BrandMark
                brandName={brandName}
                logoUrl={settings.site_logo}
                variant="header"
                heightPx={headerLogoHeight}
                logoScalePct={brandLogoScale}
                logoGapPx={brandLogoGap}
                logoOffsetY={brandLogoOffsetY}
                displayMode={logoDisplayMode}
                colorMode={logoColorMode}
              />
            </Link>
          </div>

          {/* Zone 2: Centered Single-Line Nav Links (#3b0059 matching headline color) */}
          <nav className="hidden lg:flex items-center justify-center gap-[30px]">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative py-1 text-[0.96rem] whitespace-nowrap shrink-0 transition-opacity duration-150 text-[#3b0059] ${
                    isActive
                      ? 'font-semibold opacity-100'
                      : 'font-normal opacity-80 hover:opacity-100'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#3b0059] rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Pill Action Button matching #3b0059 Headline Color with Circular Portrait Avatar */}
          <div className="flex items-center justify-end gap-3 shrink-0">
            {isWhatsappEnabled ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="hidden lg:inline-flex items-center gap-2.5 pl-2 pr-[18px] py-1.5 rounded-full bg-[#3b0059] hover:bg-[#280042] text-white text-[0.83rem] font-medium border border-[#3b0059] transition-all duration-200 whitespace-nowrap shrink-0 shadow-[0_8px_20px_-8px_rgba(59,0,89,0.5)]"
                title={`Chat with ${brandName}`}
              >
                <span className="w-7 h-7 rounded-full overflow-hidden bg-[#f8f2fc] border border-white/40 shrink-0">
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
                className="hidden lg:inline-flex items-center gap-2.5 pl-2 pr-[18px] py-1.5 rounded-full bg-[#3b0059] hover:bg-[#280042] text-white text-[0.83rem] font-medium border border-[#3b0059] transition-all duration-200 whitespace-nowrap shrink-0 shadow-[0_8px_20px_-8px_rgba(59,0,89,0.5)]"
              >
                <span className="w-7 h-7 rounded-full overflow-hidden bg-[#f8f2fc] border border-white/40 shrink-0">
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
              type="button"
              className="lg:hidden p-2 text-[#3b0059] hover:text-[#280042] focus:outline-none rounded-lg"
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
            className="lg:hidden border-b border-[#d8b4f0]/60 bg-white shadow-lg overflow-hidden"
          >
            <nav className="flex flex-col p-5 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-base font-medium py-2 px-2 rounded-lg transition-colors text-[#3b0059] ${
                    location.pathname === link.path
                      ? 'bg-[#f8f2fc] font-semibold'
                      : 'opacity-85 hover:opacity-100 hover:bg-[#f8f2fc]'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-3 border-t border-[#d8b4f0]/40">
                {isWhatsappEnabled ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-full bg-[#3b0059] hover:bg-[#280042] text-white font-semibold text-sm shadow-sm transition-all"
                  >
                    <span className="w-6 h-6 rounded-full overflow-hidden bg-[#f8f2fc] shrink-0">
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
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#3b0059] hover:bg-[#280042] text-white font-semibold text-sm"
                  >
                    <span className="w-6 h-6 rounded-full overflow-hidden bg-[#f8f2fc] shrink-0">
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

      {/* Deep Royal Purple Footer: Full Admin Dashboard Control */}
      <footer className="bg-[#280042] text-[#e9d5ff] py-14 sm:py-16 border-t border-[#7226a6]/55 overflow-x-hidden w-full kf-halftone">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 pb-10 border-b border-[#7226a6]/55">
            <div className="sm:col-span-2 lg:col-span-3 space-y-5">
              <Link to="/" className="inline-flex items-center group">
                <BrandMark
                  brandName={brandName}
                  logoUrl={settings.site_logo}
                  variant="footer"
                  heightPx={footerLogoHeight}
                  logoScalePct={brandLogoScale}
                  logoGapPx={brandLogoGap}
                  logoOffsetY={brandLogoOffsetY}
                  displayMode={logoDisplayMode}
                  colorMode={logoColorMode}
                />
              </Link>
              {(settings.footer_about === undefined || settings.footer_about.trim() !== '') && (
                <p className="text-[#e9d5ff] max-w-xs leading-relaxed text-sm">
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
                            className="hover:text-white transition-colors text-sm inline-flex items-center gap-1.5"
                          >
                            <span>{link.label}</span>
                          </a>
                        ) : (
                          <Link
                            to={link.url}
                            className="hover:text-white transition-colors text-sm inline-flex items-center gap-1.5"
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
                <p className="text-xs text-[#d8b4f0] mt-3.5 leading-relaxed">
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
                      className="flex items-center gap-2.5 text-[#e9d5ff] hover:text-white transition-colors group"
                    >
                      <Mail size={15} className="text-[#d896ff] shrink-0 group-hover:scale-110 transition-transform" />
                      <span className="leading-snug">
                        {settings.contact_email || 'mehedihasanofficial.mkt@gmail.com'}
                      </span>
                    </a>
                  )}
                {(settings.footer_show_phone ?? 'true') !== 'false' &&
                  (settings.contact_phone || '+8801895424172') && (
                    <a
                      href={`tel:${(settings.contact_phone || '+8801895424172').replace(/\s+/g, '')}`}
                      className="flex items-center gap-2.5 text-[#e9d5ff] hover:text-white transition-colors group"
                    >
                      <Phone size={15} className="text-[#d896ff] shrink-0 group-hover:scale-110 transition-transform" />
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
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#e9d5ff] transition-colors"
                        >
                          <span>{settings.footer_cta_text || 'Book Free Ad Audit'}</span>
                          <ArrowRight size={13} />
                        </a>
                      ) : (
                        <Link
                          to={settings.footer_cta_link || '/contact'}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#e9d5ff] transition-colors"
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

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#d8b4f0]">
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
