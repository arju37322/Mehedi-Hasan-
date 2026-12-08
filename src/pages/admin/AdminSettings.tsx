import { useState, useEffect } from 'react';
import { apiFetch } from '../../lib/api';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { Textarea } from '@/src/components/ui/Textarea';
import { ImageUpload } from '@/src/components/ui/ImageUpload';
import { useSettings } from '@/src/context/SettingsContext';
import { BrandMark } from '@/src/components/common/BrandMark';
import { getSocialIcon, SocialButton } from '@/src/components/common/SocialButton';
import { SocialItem } from '@/src/types/contact';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Type,
  ArrowRight,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  Edit2,
  Check,
  X,
  Mail,
  Phone,
  Share2,
  Link as LinkIcon,
  Layout,
  CheckCircle2,
} from 'lucide-react';

interface FooterNavItem {
  id: string;
  label: string;
  url: string;
  active: boolean;
}

const DEFAULT_FOOTER_NAV: FooterNavItem[] = [
  { id: 'fnav-home', label: 'Home', url: '/', active: true },
  { id: 'fnav-services', label: 'Services', url: '/services', active: true },
  { id: 'fnav-portfolio', label: 'Portfolio', url: '/portfolio', active: true },
  { id: 'fnav-about', label: 'About', url: '/about', active: true },
  { id: 'fnav-feedback', label: 'Feedback', url: '/feedback', active: true },
  { id: 'fnav-contact', label: 'Contact', url: '/contact', active: true },
];

const POPULAR_SOCIAL_PLATFORMS = [
  'Facebook',
  'Instagram',
  'LinkedIn',
  'YouTube',
  'WhatsApp',
  'TikTok',
  'Twitter / X',
  'Telegram',
  'Fiverr',
  'Upwork',
  'Pinterest',
  'Behance',
  'GitHub',
  'Discord',
];

function parseSocialList(data: Record<string, string>): SocialItem[] {
  if (data.social_links_list && data.social_links_list.trim() !== '') {
    try {
      const parsed = JSON.parse(data.social_links_list);
      if (Array.isArray(parsed)) {
        return parsed.map((s: any, idx: number) => ({
          id: s.id || `s-${idx}-${Date.now()}`,
          platform: s.platform || 'Website',
          url: s.url || '',
          active: s.active !== false,
        }));
      }
    } catch {}
  }

  const list: SocialItem[] = [];
  if (data.facebook_url && data.facebook_url !== '#')
    list.push({ id: 's-facebook', platform: 'Facebook', url: data.facebook_url, active: true });
  if (data.instagram_url && data.instagram_url !== '#')
    list.push({ id: 's-instagram', platform: 'Instagram', url: data.instagram_url, active: true });
  if (data.linkedin_url && data.linkedin_url !== '#')
    list.push({ id: 's-linkedin', platform: 'LinkedIn', url: data.linkedin_url, active: true });
  if (data.youtube_url && data.youtube_url !== '#')
    list.push({ id: 's-youtube', platform: 'YouTube', url: data.youtube_url, active: true });
  if (data.twitter_url && data.twitter_url !== '#')
    list.push({ id: 's-twitter', platform: 'Twitter / X', url: data.twitter_url, active: true });
  const phone = (data.contact_phone || '').replace(/[^0-9]/g, '');
  if (data.header_whatsapp_url || phone) {
    list.push({
      id: 's-whatsapp',
      platform: 'WhatsApp',
      url: data.header_whatsapp_url || `https://wa.me/${phone}`,
      active: true,
    });
  }
  return list;
}

function parseFooterNav(data: Record<string, string>): FooterNavItem[] {
  if (data.footer_nav_links && data.footer_nav_links.trim() !== '') {
    try {
      const parsed = JSON.parse(data.footer_nav_links);
      if (Array.isArray(parsed)) {
        return parsed.map((item: any, idx: number) => ({
          id: item.id || `fnav-${idx}-${Date.now()}`,
          label: item.label || '',
          url: item.url || '/',
          active: item.active !== false,
        }));
      }
    } catch {}
  }
  return DEFAULT_FOOTER_NAV;
}

export default function AdminSettings() {
  const { settings: globalSettings, updateSettings } = useSettings();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') === 'footer' ? 'footer' : 'general';
  const [activeTab, setActiveTab] = useState<'general' | 'footer'>(initialTab);

  const [settings, setSettings] = useState<Record<string, string>>(globalSettings);
  const [socialItems, setSocialItems] = useState<SocialItem[]>(() => parseSocialList(globalSettings));
  const [footerNavItems, setFooterNavItems] = useState<FooterNavItem[]>(() =>
    parseFooterNav(globalSettings)
  );

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Add/Edit Social Media state
  const [showSocialForm, setShowSocialForm] = useState(false);
  const [editingSocialId, setEditingSocialId] = useState<string | null>(null);
  const [socialPlatform, setSocialPlatform] = useState('Facebook');
  const [socialUrl, setSocialUrl] = useState('');

  // Add/Edit Footer Nav Link state
  const [showNavForm, setShowNavForm] = useState(false);
  const [editingNavId, setEditingNavId] = useState<string | null>(null);
  const [navLabel, setNavLabel] = useState('');
  const [navUrl, setNavUrl] = useState('');

  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam === 'footer') setActiveTab('footer');
    else if (tabParam === 'general') setActiveTab('general');
  }, [searchParams]);

  useEffect(() => {
    if (Object.keys(globalSettings).length > 0) {
      setSettings(globalSettings);
      setSocialItems(parseSocialList(globalSettings));
      setFooterNavItems(parseFooterNav(globalSettings));
    }
  }, [globalSettings]);

  const switchTab = (tab: 'general' | 'footer') => {
    setActiveTab(tab);
    setSearchParams(tab === 'footer' ? { tab: 'footer' } : {});
  };

  const handleChange = (key: string, value: string) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
    setSuccess(false);
  };

  // --- SOCIAL MEDIA HANDLERS ---
  const openAddSocial = () => {
    setEditingSocialId(null);
    setSocialPlatform('TikTok');
    setSocialUrl('');
    setShowSocialForm(true);
  };

  const openEditSocial = (item: SocialItem) => {
    setEditingSocialId(item.id);
    setSocialPlatform(item.platform);
    setSocialUrl(item.url);
    setShowSocialForm(true);
  };

  const saveSocialForm = () => {
    const cleanPlatform = socialPlatform.trim();
    const cleanUrl = socialUrl.trim();
    if (!cleanPlatform || !cleanUrl) return;

    if (editingSocialId) {
      setSocialItems((prev) =>
        prev.map((s) =>
          s.id === editingSocialId ? { ...s, platform: cleanPlatform, url: cleanUrl } : s
        )
      );
    } else {
      setSocialItems((prev) => [
        ...prev,
        {
          id: `s-${Date.now()}`,
          platform: cleanPlatform,
          url: cleanUrl,
          active: true,
        },
      ]);
    }
    setShowSocialForm(false);
    setEditingSocialId(null);
    setSocialUrl('');
    setSuccess(false);
  };

  const toggleSocialActive = (id: string) => {
    setSocialItems((prev) => prev.map((s) => (s.id === id ? { ...s, active: !s.active } : s)));
    setSuccess(false);
  };

  const deleteSocialItem = (id: string) => {
    setSocialItems((prev) => prev.filter((s) => s.id !== id));
    setSuccess(false);
  };

  const moveSocialItem = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= socialItems.length) return;
    const copy = [...socialItems];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    setSocialItems(copy);
    setSuccess(false);
  };

  // --- FOOTER NAVIGATION LINKS HANDLERS ---
  const openAddNav = () => {
    setEditingNavId(null);
    setNavLabel('');
    setNavUrl('/');
    setShowNavForm(true);
  };

  const openEditNav = (item: FooterNavItem) => {
    setEditingNavId(item.id);
    setNavLabel(item.label);
    setNavUrl(item.url);
    setShowNavForm(true);
  };

  const saveNavForm = () => {
    const cleanLabel = navLabel.trim();
    const cleanUrl = navUrl.trim();
    if (!cleanLabel || !cleanUrl) return;

    if (editingNavId) {
      setFooterNavItems((prev) =>
        prev.map((n) => (n.id === editingNavId ? { ...n, label: cleanLabel, url: cleanUrl } : n))
      );
    } else {
      setFooterNavItems((prev) => [
        ...prev,
        { id: `fnav-${Date.now()}`, label: cleanLabel, url: cleanUrl, active: true },
      ]);
    }
    setShowNavForm(false);
    setEditingNavId(null);
    setSuccess(false);
  };

  const toggleNavActive = (id: string) => {
    setFooterNavItems((prev) => prev.map((n) => (n.id === id ? { ...n, active: !n.active } : n)));
    setSuccess(false);
  };

  const deleteNavItem = (id: string) => {
    setFooterNavItems((prev) => prev.filter((n) => n.id !== id));
    setSuccess(false);
  };

  const moveNavItem = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= footerNavItems.length) return;
    const copy = [...footerNavItems];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    setFooterNavItems(copy);
    setSuccess(false);
  };

  // --- SAVE ALL SETTINGS TO FIRESTORE ---
  const handleSave = async () => {
    setLoading(true);
    try {
      const findSocialUrl = (keyword: string) => {
        const match = socialItems.find(
          (s) => s.active !== false && s.platform.toLowerCase().includes(keyword) && s.url
        );
        return match ? match.url : '';
      };

      // Keep contact_details_list email & phone synced with Footer Contact edits
      let updatedContactDetailsList = settings.contact_details_list;
      if (settings.contact_details_list) {
        try {
          const parsed = JSON.parse(settings.contact_details_list);
          if (Array.isArray(parsed)) {
            const next = parsed.map((c: any) => {
              if (c.type === 'email' && settings.contact_email !== undefined) {
                return { ...c, value: settings.contact_email };
              }
              if (c.type === 'phone' && settings.contact_phone !== undefined) {
                return { ...c, value: settings.contact_phone };
              }
              return c;
            });
            updatedContactDetailsList = JSON.stringify(next);
          }
        } catch {}
      }

      const nextPayload: Record<string, string> = {
        ...settings,
        social_links_list: JSON.stringify(socialItems),
        footer_nav_links: JSON.stringify(footerNavItems),
        facebook_url: findSocialUrl('facebook') || findSocialUrl('fb') || '#',
        instagram_url: findSocialUrl('instagram') || '#',
        linkedin_url: findSocialUrl('linkedin') || '#',
        youtube_url: findSocialUrl('youtube') || '#',
        twitter_url: findSocialUrl('twitter') || findSocialUrl('x') || '#',
      };

      if (updatedContactDetailsList !== undefined) {
        nextPayload.contact_details_list = updatedContactDetailsList;
      }

      await apiFetch('/api/admin/settings', {
        method: 'POST',
        body: JSON.stringify(nextPayload),
      });

      setSettings(nextPayload);
      updateSettings(nextPayload);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3500);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const brandName = settings.site_name || 'Mehedi Arju';
  const activeSocials = socialItems.filter((s) => s.active !== false && s.url && s.url !== '#');
  const activeNavs = footerNavItems.filter((n) => n.active !== false && n.label && n.url);

  return (
    <div className="space-y-6 pb-12">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Header &amp; Footer Control</h1>
          <p className="text-slate-500 mt-1 text-sm">
            ফুটারের প্রতিটি টেক্সট, নেভিগেশন লিংক, নতুন সোশ্যাল মিডিয়া (Follow Us), কন্টাক্ট তথ্য এবং হেডার ব্র্যান্ডিং এখান থেকে কন্ট্রোল করুন।
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/admin/page-headers"
            className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl font-semibold text-sm hover:bg-emerald-100 transition-colors shadow-2xs"
          >
            <Type size={16} className="text-emerald-600" />
            <span>Page Headlines</span>
            <ArrowRight size={14} />
          </Link>
          <Button onClick={handleSave} disabled={loading}>
            {loading ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </div>

      {/* Save Feedback Banner */}
      {success && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl flex items-center gap-2.5 text-sm font-medium">
          <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
          <span>সব পরিবর্তন সফলভাবে সেভ এবং লাইভ ওয়েবসাইটে আপডেট হয়েছে!</span>
        </div>
      )}

      {/* Clean Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200">
        <button
          type="button"
          onClick={() => switchTab('footer')}
          className={`px-5 py-3 text-sm font-semibold border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'footer'
              ? 'border-blue-600 text-blue-700 bg-white rounded-t-xl'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Layout size={16} />
          <span>Footer Full Control (ফুটার কন্ট্রোল)</span>
        </button>
        <button
          type="button"
          onClick={() => switchTab('general')}
          className={`px-5 py-3 text-sm font-semibold border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'general'
              ? 'border-blue-600 text-blue-700 bg-white rounded-t-xl'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Type size={16} />
          <span>Header, Logo &amp; General</span>
        </button>
      </div>

      {/* ================= TAB 1: FOOTER FULL CONTROL ================= */}
      {activeTab === 'footer' && (
        <div className="space-y-6">
          {/* Live Interactive Footer Preview */}
          <div className="rounded-2xl overflow-hidden border border-[#7226a6] shadow-sm">
            <div className="bg-[#1b0030] px-5 py-2.5 flex items-center justify-between border-b border-[#7226a6]/50">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#e9d5ff]">
                Live Footer Preview (লাইভ প্রিভিউ)
              </span>
              <span className="text-[11px] text-[#e9d5ff]/80">
                Save Changes চাপলেই ওয়েবসাইটে লাইভ হয়ে যাবে
              </span>
            </div>
            <div className="bg-[#280042] text-[#e9d5ff] p-6 sm:p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 pb-6 border-b border-[#7226a6]/55">
                <div className="sm:col-span-2 lg:col-span-3 space-y-3">
                  <BrandMark
                    brandName={brandName}
                    logoUrl={settings.site_logo}
                    variant="footer"
                    heightPx={Number(settings.footer_logo_height) || 44}
                    logoScalePct={
                      settings.brand_logo_scale !== undefined && settings.brand_logo_scale !== ''
                        ? Number(settings.brand_logo_scale)
                        : 100
                    }
                    logoGapPx={
                      settings.brand_logo_gap !== undefined && settings.brand_logo_gap !== ''
                        ? Number(settings.brand_logo_gap)
                        : undefined
                    }
                    logoOffsetY={
                      settings.brand_logo_offset_y !== undefined && settings.brand_logo_offset_y !== ''
                        ? Number(settings.brand_logo_offset_y)
                        : 0
                    }
                    displayMode={settings.logo_display_mode === 'image_only' ? 'image_only' : 'unified'}
                    colorMode={settings.logo_color_mode === 'original' ? 'original' : 'theme'}
                  />
                  {(settings.footer_about === undefined || settings.footer_about.trim() !== '') && (
                    <p className="text-xs text-[#e9d5ff] leading-relaxed">
                      {settings.footer_about ||
                        'Facebook Ads & Server-Side Conversion API (CAPI) Specialist helping brands eliminate wasted ad spend and scale profitable revenue.'}
                    </p>
                  )}
                </div>

                <div className="lg:col-span-2">
                  <h4 className="font-display uppercase tracking-wider text-white text-sm mb-3">
                    {settings.footer_nav_heading || 'Navigation'}
                  </h4>
                  <ul className="space-y-1.5 text-xs">
                    {activeNavs.map((item) => (
                      <li key={item.id}>{item.label}</li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-3">
                  <h4 className="font-display uppercase tracking-wider text-white text-sm mb-3">
                    {settings.footer_follow_heading || 'Follow Us'}
                  </h4>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {activeSocials.length === 0 ? (
                      <span className="text-xs text-slate-400 italic">No active social links</span>
                    ) : (
                      activeSocials.map((s) => (
                        <SocialButton key={s.id} platform={s.platform} url={s.url} variant="dark" size="sm" />
                      ))
                    )}
                  </div>
                  {(settings.footer_follow_text === undefined || settings.footer_follow_text.trim() !== '') && (
                    <p className="text-[11px] text-[#e9d5ff]/75 mt-2.5 leading-relaxed">
                      {settings.footer_follow_text ||
                        'Follow for Facebook Ads, CAPI tracking & scaling insights.'}
                    </p>
                  )}
                </div>

                <div className="lg:col-span-4 space-y-2 text-xs">
                  <h4 className="font-display uppercase tracking-wider text-white text-sm mb-3">
                    {settings.footer_contact_heading || 'Contact'}
                  </h4>
                  {(settings.footer_show_email ?? 'true') !== 'false' && (
                    <div className="flex items-center gap-2">
                      <Mail size={13} className="text-[#e9d5ff] shrink-0" />
                      <span>{settings.contact_email || 'mehedihasanofficial.mkt@gmail.com'}</span>
                    </div>
                  )}
                  {(settings.footer_show_phone ?? 'true') !== 'false' && (
                    <div className="flex items-center gap-2">
                      <Phone size={13} className="text-[#e9d5ff] shrink-0" />
                      <span>{settings.contact_phone || '+8801895424172'}</span>
                    </div>
                  )}
                  {(settings.footer_show_cta ?? 'true') !== 'false' &&
                    (settings.footer_cta_text === undefined || settings.footer_cta_text.trim() !== '') && (
                      <div className="text-[#e9d5ff] font-semibold inline-flex items-center gap-1 pt-0.5">
                        <span>{settings.footer_cta_text || 'Book Free Ad Audit'}</span>
                        <ArrowRight size={12} />
                      </div>
                    )}
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#e9d5ff]/80">
                <span>
                  {settings.footer_copyright || `© ${new Date().getFullYear()} ${brandName}. All rights reserved.`}
                </span>
                {(settings.footer_bottom_right === undefined || settings.footer_bottom_right.trim() !== '') && (
                  <span className="italic">
                    {settings.footer_bottom_right ||
                      (settings.contact_location
                        ? `Based in ${settings.contact_location} · Working worldwide`
                        : 'Based in Bangladesh · Working worldwide')}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* 1. FOLLOW US & SOCIAL MEDIA MANAGER */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Share2 size={18} className="text-blue-600" />
                  <span>Follow Us &amp; Social Media Links</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  ফুটারের Follow Us সেকশনের হেডিং, বর্ণনা এবং যেকোনো নতুন সোশ্যাল মিডিয়া লিংক যোগ/এডিট/হাইড করুন।
                </p>
              </div>
              <Button type="button" onClick={openAddSocial} size="sm" className="shrink-0">
                <Plus size={16} className="mr-1.5" /> Add Social Media
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Section Heading</label>
                <Input
                  value={settings.footer_follow_heading ?? 'Follow Us'}
                  onChange={(e) => handleChange('footer_follow_heading', e.target.value)}
                  placeholder="Follow Us"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Subtext Below Icons (খালি রাখলে দেখাবে না)
                </label>
                <Input
                  value={
                    settings.footer_follow_text ??
                    'Follow for Facebook Ads, CAPI tracking & scaling insights.'
                  }
                  onChange={(e) => handleChange('footer_follow_text', e.target.value)}
                  placeholder="Follow for Facebook Ads, CAPI tracking & scaling insights."
                />
              </div>
            </div>

            {/* Add / Edit Social Media Inline Card */}
            {showSocialForm && (
              <div className="bg-blue-50/60 border border-blue-200 rounded-xl p-4 sm:p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-900 text-sm">
                    {editingSocialId ? 'Edit Social Media Link' : 'Add New Social Media'}
                  </h4>
                  <button
                    type="button"
                    onClick={() => setShowSocialForm(false)}
                    className="text-slate-400 hover:text-slate-700"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Quick Pick Platform (অথবা নিচে নিজের মতো নাম লিখুন)
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {POPULAR_SOCIAL_PLATFORMS.map((plat) => (
                      <button
                        key={plat}
                        type="button"
                        onClick={() => setSocialPlatform(plat)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-medium border inline-flex items-center gap-1.5 transition-colors ${
                          socialPlatform.toLowerCase() === plat.toLowerCase()
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-blue-400'
                        }`}
                      >
                        {getSocialIcon(plat, 13)}
                        <span>{plat}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Platform Name</label>
                    <Input
                      value={socialPlatform}
                      onChange={(e) => setSocialPlatform(e.target.value)}
                      placeholder="e.g. TikTok, Facebook, LinkedIn, Threads"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Profile / Page URL</label>
                    <Input
                      value={socialUrl}
                      onChange={(e) => setSocialUrl(e.target.value)}
                      placeholder="https://..."
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" size="sm" onClick={() => setShowSocialForm(false)}>
                    Cancel
                  </Button>
                  <Button type="button" size="sm" onClick={saveSocialForm}>
                    <Check size={15} className="mr-1" /> {editingSocialId ? 'Update Social' : 'Add to Footer'}
                  </Button>
                </div>
              </div>
            )}

            {/* Social Media List */}
            <div className="space-y-2.5">
              {socialItems.length === 0 ? (
                <div className="text-center py-8 bg-slate-50 rounded-xl border border-dashed border-slate-300 text-slate-500 text-sm">
                  কোনো সোশ্যাল মিডিয়া লিংক নেই। উপরে "Add Social Media" বাটনে ক্লিক করে নতুন লিংক যোগ করুন।
                </div>
              ) : (
                socialItems.map((item, idx) => (
                  <div
                    key={item.id}
                    className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl border transition-colors ${
                      item.active !== false ? 'bg-white border-slate-200' : 'bg-slate-50 border-slate-200 opacity-65'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center shrink-0">
                        {getSocialIcon(item.platform, 16)}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-slate-900 text-sm">{item.platform}</span>
                          {item.active === false && (
                            <span className="text-[11px] px-2 py-0.5 rounded bg-slate-200 text-slate-600 font-medium">
                              Hidden
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 truncate">{item.url}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 self-end sm:self-center shrink-0">
                      <button
                        type="button"
                        onClick={() => moveSocialItem(idx, -1)}
                        disabled={idx === 0}
                        className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 disabled:opacity-30"
                        title="Move Up"
                      >
                        <ArrowUp size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveSocialItem(idx, 1)}
                        disabled={idx === socialItems.length - 1}
                        className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 disabled:opacity-30"
                        title="Move Down"
                      >
                        <ArrowDown size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleSocialActive(item.id)}
                        className={`p-1.5 rounded-lg border transition-colors ${
                          item.active !== false
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                            : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-100'
                        }`}
                        title={item.active !== false ? 'Hide in Footer' : 'Show in Footer'}
                      >
                        {item.active !== false ? <Eye size={14} /> : <EyeOff size={14} />}
                      </button>
                      <button
                        type="button"
                        onClick={() => openEditSocial(item)}
                        className="p-1.5 rounded-lg border border-slate-200 text-blue-600 hover:bg-blue-50"
                        title="Edit"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteSocialItem(item.id)}
                        className="p-1.5 rounded-lg border border-slate-200 text-red-600 hover:bg-red-50"
                        title="Delete"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* 2. FOOTER CONTACT & CTA */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-5">
            <div className="border-b border-slate-200 pb-4">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Mail size={18} className="text-blue-600" />
                <span>Footer Contact Info &amp; Action Link</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                ফুটারের Contact সেকশনের হেডিং, ইমেইল, ফোন নম্বর এবং নিচের বাটন লিংক এডিট অথবা শো/হাইড করুন।
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Contact Heading</label>
                <Input
                  value={settings.footer_contact_heading ?? 'Contact'}
                  onChange={(e) => handleChange('footer_contact_heading', e.target.value)}
                  placeholder="Contact"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-sm font-medium text-slate-700">Email Address</label>
                  <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={(settings.footer_show_email ?? 'true') !== 'false'}
                      onChange={(e) =>
                        handleChange('footer_show_email', e.target.checked ? 'true' : 'false')
                      }
                      className="rounded border-slate-300 text-blue-600"
                    />
                    Show
                  </label>
                </div>
                <Input
                  value={settings.contact_email ?? ''}
                  onChange={(e) => handleChange('contact_email', e.target.value)}
                  placeholder="mehedihasanofficial.mkt@gmail.com"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-sm font-medium text-slate-700">Phone / WhatsApp Number</label>
                  <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={(settings.footer_show_phone ?? 'true') !== 'false'}
                      onChange={(e) =>
                        handleChange('footer_show_phone', e.target.checked ? 'true' : 'false')
                      }
                      className="rounded border-slate-300 text-blue-600"
                    />
                    Show
                  </label>
                </div>
                <Input
                  value={settings.contact_phone ?? ''}
                  onChange={(e) => handleChange('contact_phone', e.target.value)}
                  placeholder="+8801895424172"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-sm font-medium text-slate-700">Footer CTA Link Label</label>
                  <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={(settings.footer_show_cta ?? 'true') !== 'false'}
                      onChange={(e) =>
                        handleChange('footer_show_cta', e.target.checked ? 'true' : 'false')
                      }
                      className="rounded border-slate-300 text-blue-600"
                    />
                    Show CTA
                  </label>
                </div>
                <Input
                  value={settings.footer_cta_text ?? 'Book Free Ad Audit'}
                  onChange={(e) => handleChange('footer_cta_text', e.target.value)}
                  placeholder="Book Free Ad Audit"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Footer CTA Destination</label>
                <Input
                  value={settings.footer_cta_link ?? '/contact'}
                  onChange={(e) => handleChange('footer_cta_link', e.target.value)}
                  placeholder="/contact or https://..."
                />
              </div>
            </div>
          </div>

          {/* 3. FOOTER NAVIGATION LINKS */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <LinkIcon size={18} className="text-blue-600" />
                  <span>Footer Navigation Links</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  ফুটারের Navigation কলামের হেডিং এবং মেনু লিংকগুলো যোগ, এডিট, ক্রম পরিবর্তন বা হাইড করুন।
                </p>
              </div>
              <Button type="button" onClick={openAddNav} size="sm" variant="outline" className="shrink-0">
                <Plus size={16} className="mr-1.5" /> Add Nav Link
              </Button>
            </div>

            <div className="max-w-sm">
              <label className="block text-sm font-medium text-slate-700 mb-1">Navigation Heading</label>
              <Input
                value={settings.footer_nav_heading ?? 'Navigation'}
                onChange={(e) => handleChange('footer_nav_heading', e.target.value)}
                placeholder="Navigation"
              />
            </div>

            {showNavForm && (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-900 text-sm">
                    {editingNavId ? 'Edit Navigation Link' : 'Add Navigation Link'}
                  </h4>
                  <button
                    type="button"
                    onClick={() => setShowNavForm(false)}
                    className="text-slate-400 hover:text-slate-700"
                  >
                    <X size={18} />
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Link Label</label>
                    <Input
                      value={navLabel}
                      onChange={(e) => setNavLabel(e.target.value)}
                      placeholder="e.g. Case Studies, Privacy Policy"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Path or External URL
                    </label>
                    <Input
                      value={navUrl}
                      onChange={(e) => setNavUrl(e.target.value)}
                      placeholder="/portfolio or https://..."
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" size="sm" onClick={() => setShowNavForm(false)}>
                    Cancel
                  </Button>
                  <Button type="button" size="sm" onClick={saveNavForm}>
                    <Check size={15} className="mr-1" /> {editingNavId ? 'Update Link' : 'Add Link'}
                  </Button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {footerNavItems.map((item, idx) => (
                <div
                  key={item.id}
                  className={`flex items-center justify-between gap-2 p-3 rounded-xl border ${
                    item.active !== false ? 'bg-white border-slate-200' : 'bg-slate-50 border-slate-200 opacity-60'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-900 text-sm truncate">{item.label}</p>
                    <p className="text-xs text-slate-400 truncate">{item.url}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => moveNavItem(idx, -1)}
                      disabled={idx === 0}
                      className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 disabled:opacity-30"
                      title="Move Up"
                    >
                      <ArrowUp size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveNavItem(idx, 1)}
                      disabled={idx === footerNavItems.length - 1}
                      className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 disabled:opacity-30"
                      title="Move Down"
                    >
                      <ArrowDown size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleNavActive(item.id)}
                      className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"
                      title={item.active !== false ? 'Hide' : 'Show'}
                    >
                      {item.active !== false ? <Eye size={13} /> : <EyeOff size={13} />}
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditNav(item)}
                      className="p-1.5 rounded-lg border border-slate-200 text-blue-600 hover:bg-blue-50"
                      title="Edit"
                    >
                      <Edit2 size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteNavItem(item.id)}
                      className="p-1.5 rounded-lg border border-slate-200 text-red-600 hover:bg-red-50"
                      title="Delete"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4. FOOTER ABOUT & BOTTOM COPYRIGHT BAR */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-5">
            <h3 className="text-lg font-bold text-slate-900 border-b border-slate-200 pb-3">
              Footer Brand Description &amp; Bottom Bar
            </h3>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Footer About Text (লোগোর নিচের বর্ণনা)
              </label>
              <Textarea
                value={settings.footer_about ?? ''}
                onChange={(e) => handleChange('footer_about', e.target.value)}
                rows={3}
                placeholder="Facebook Ads & Server-Side Conversion API (CAPI) Specialist helping brands eliminate wasted ad spend and scale profitable revenue."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Copyright Notice (বাম পাশ)
                </label>
                <Input
                  value={settings.footer_copyright ?? ''}
                  onChange={(e) => handleChange('footer_copyright', e.target.value)}
                  placeholder={`© ${new Date().getFullYear()} ${brandName}. All rights reserved.`}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Bottom Right Tagline / Location (ডান পাশ, খালি রাখলে হাইড হবে)
                </label>
                <Input
                  value={
                    settings.footer_bottom_right ??
                    (settings.contact_location
                      ? `Based in ${settings.contact_location} · Working worldwide`
                      : 'Based in Bangladesh · Working worldwide')
                  }
                  onChange={(e) => handleChange('footer_bottom_right', e.target.value)}
                  placeholder="Based in Bangladesh · Working worldwide"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 2: HEADER, LOGO & GENERAL ================= */}
      {activeTab === 'general' && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 space-y-8">
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900 border-b pb-2">Header &amp; Footer Branding</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Site Name / Primary Brand
                  </label>
                  <Input
                    value={settings.site_name || ''}
                    onChange={(e) => handleChange('site_name', e.target.value)}
                    placeholder="e.g. Mehedi Arju"
                  />
                  <p className="text-xs text-slate-400 mt-1">
                    Displayed alongside your logo in both the Header and Footer.
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Brand Logo (Header &amp; Footer)
                  </label>
                  <ImageUpload
                    value={settings.site_logo || ''}
                    onChange={(url) => handleChange('site_logo', url)}
                    autoStripBackground={true}
                    buttonText="Upload Brand Logo"
                    helperText="যেকোনো লোগো আপলোড করুন—সলিড ব্যাকগ্রাউন্ড স্বয়ংক্রিয়ভাবে রিমুভ হয়ে হেডার ও ফুটারের রঙের সাথে ম্যাচ হয়ে যাবে।"
                  />
                </div>
              </div>

              {/* Unified Logo Display, Color Mode & Size Controls */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                      Logo Layout Style (লোগো ও নাম দেখানোর ধরন)
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleChange('logo_display_mode', 'unified')}
                        className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all text-left ${
                          (settings.logo_display_mode || 'unified') === 'unified'
                            ? 'bg-purple-700 text-white border-purple-700 shadow-sm'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-purple-300'
                        }`}
                      >
                        Icon + Name Unified
                        <span className="block text-[10px] font-normal opacity-80 mt-0.5">
                          লোগো ও নাম একসাথে একটি লোগো হিসেবে দেখাবে
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleChange('logo_display_mode', 'image_only')}
                        className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all text-left ${
                          settings.logo_display_mode === 'image_only'
                            ? 'bg-purple-700 text-white border-purple-700 shadow-sm'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-purple-300'
                        }`}
                      >
                        Single Image Logo Only
                        <span className="block text-[10px] font-normal opacity-80 mt-0.5">
                          শুধু আপলোড করা ইমেজটিই দেখাবে
                        </span>
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                      Logo Color Mode (লোগোর কালার)
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleChange('logo_color_mode', 'theme')}
                        className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all text-left ${
                          (settings.logo_color_mode || 'theme') === 'theme'
                            ? 'bg-purple-700 text-white border-purple-700 shadow-sm'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-purple-300'
                        }`}
                      >
                        Theme Purple / White
                        <span className="block text-[10px] font-normal opacity-80 mt-0.5">
                          হেডারে #3b0059 ও ফুটারে সাদা রঙ
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleChange('logo_color_mode', 'original')}
                        className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all text-left ${
                          settings.logo_color_mode === 'original'
                            ? 'bg-purple-700 text-white border-purple-700 shadow-sm'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-purple-300'
                        }`}
                      >
                        Keep Original Colors
                        <span className="block text-[10px] font-normal opacity-80 mt-0.5">
                          আপলোড করা লোগোর আসল রঙ রাখবে
                        </span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Independent Header & Footer Size Sliders */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-3 border-t border-slate-200">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-sm font-semibold text-slate-800">
                        Header Logo Size (হেডার লোগো সাইজ)
                      </label>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-purple-100 text-purple-800">
                          {Number(settings.header_logo_height) || 34}px
                        </span>
                        <button
                          type="button"
                          onClick={() => handleChange('header_logo_height', '34')}
                          className="text-[11px] font-medium text-slate-500 hover:text-purple-700 underline"
                        >
                          Reset
                        </button>
                      </div>
                    </div>
                    <input
                      type="range"
                      min={20}
                      max={84}
                      step={2}
                      value={Number(settings.header_logo_height) || 34}
                      onChange={(e) => handleChange('header_logo_height', e.target.value)}
                      className="w-full accent-purple-700 cursor-pointer"
                    />
                    <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                      <span>20px (Small)</span>
                      <span>34px (Default)</span>
                      <span>84px (Large)</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-sm font-semibold text-slate-800">
                        Footer Logo Size (ফুটার লোগো সাইজ)
                      </label>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-purple-100 text-purple-800">
                          {Number(settings.footer_logo_height) || 44}px
                        </span>
                        <button
                          type="button"
                          onClick={() => handleChange('footer_logo_height', '44')}
                          className="text-[11px] font-medium text-slate-500 hover:text-purple-700 underline"
                        >
                          Reset
                        </button>
                      </div>
                    </div>
                    <input
                      type="range"
                      min={24}
                      max={104}
                      step={2}
                      value={Number(settings.footer_logo_height) || 44}
                      onChange={(e) => handleChange('footer_logo_height', e.target.value)}
                      className="w-full accent-purple-700 cursor-pointer"
                    />
                    <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                      <span>24px (Small)</span>
                      <span>44px (Default)</span>
                      <span>104px (Large)</span>
                    </div>
                  </div>
                </div>
                {/* Brand Logo (Header & Footer) Size & Alignment to seat perfectly with name */}
                <div className="pt-4 border-t border-slate-200 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">
                        Brand Logo (Header &amp; Footer) Size &amp; Placement
                      </h4>
                      <p className="text-xs text-slate-500">
                        নামের পাশে লোগোর আকার, মাঝের ফাঁকা ও উপর-নিচ পজিশন নিখুঁতভাবে বসিয়ে নিন (Header ও Footer উভয় জায়গায় কাজ করবে)।
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        handleChange('brand_logo_scale', '100');
                        handleChange('brand_logo_gap', '');
                        handleChange('brand_logo_offset_y', '0');
                      }}
                      className="text-xs font-semibold text-purple-700 hover:underline"
                    >
                      Reset All Alignment
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                      <div className="flex items-center justify-between mb-2">
                        <label className="text-xs font-bold text-slate-800">
                          Brand Logo (Header &amp; Footer) Size
                        </label>
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-purple-100 text-purple-800">
                          {Number(settings.brand_logo_scale) || 100}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min={50}
                        max={200}
                        step={5}
                        value={Number(settings.brand_logo_scale) || 100}
                        onChange={(e) => handleChange('brand_logo_scale', e.target.value)}
                        className="w-full accent-purple-700 cursor-pointer"
                      />
                      <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                        <span>50% (Smaller)</span>
                        <span>100%</span>
                        <span>200% (Larger)</span>
                      </div>
                    </div>

                    <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                      <div className="flex items-center justify-between mb-2">
                        <label className="text-xs font-bold text-slate-800">
                          Spacing (Logo &amp; Name Gap)
                        </label>
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-purple-100 text-purple-800">
                          {settings.brand_logo_gap !== undefined && settings.brand_logo_gap !== ''
                            ? `${settings.brand_logo_gap}px`
                            : 'Auto'}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={-12}
                        max={28}
                        step={1}
                        value={
                          settings.brand_logo_gap !== undefined && settings.brand_logo_gap !== ''
                            ? Number(settings.brand_logo_gap)
                            : 8
                        }
                        onChange={(e) => handleChange('brand_logo_gap', e.target.value)}
                        className="w-full accent-purple-700 cursor-pointer"
                      />
                      <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                        <span>-12px (Tight)</span>
                        <span>8px</span>
                        <span>28px (Wide)</span>
                      </div>
                    </div>

                    <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                      <div className="flex items-center justify-between mb-2">
                        <label className="text-xs font-bold text-slate-800">
                          Vertical Align (Up / Down)
                        </label>
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-purple-100 text-purple-800">
                          {Number(settings.brand_logo_offset_y) || 0}px
                        </span>
                      </div>
                      <input
                        type="range"
                        min={-12}
                        max={12}
                        step={1}
                        value={Number(settings.brand_logo_offset_y) || 0}
                        onChange={(e) => handleChange('brand_logo_offset_y', e.target.value)}
                        className="w-full accent-purple-700 cursor-pointer"
                      />
                      <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                        <span>-12px (Up)</span>
                        <span>0px (Center)</span>
                        <span>+12px (Down)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Live Header & Footer Brand Preview */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl border border-slate-200 bg-white flex flex-col gap-3 overflow-x-auto">
                  <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                    Header Live Preview ({Number(settings.header_logo_height) || 34}px · Logo {Number(settings.brand_logo_scale) || 100}%)
                  </span>
                  <BrandMark
                    brandName={settings.site_name || 'Mehedi Arju'}
                    logoUrl={settings.site_logo}
                    variant="header"
                    heightPx={Number(settings.header_logo_height) || 34}
                    logoScalePct={Number(settings.brand_logo_scale) || 100}
                    logoGapPx={
                      settings.brand_logo_gap !== undefined && settings.brand_logo_gap !== ''
                        ? Number(settings.brand_logo_gap)
                        : undefined
                    }
                    logoOffsetY={Number(settings.brand_logo_offset_y) || 0}
                    displayMode={settings.logo_display_mode === 'image_only' ? 'image_only' : 'unified'}
                    colorMode={settings.logo_color_mode === 'original' ? 'original' : 'theme'}
                  />
                </div>
                <div className="p-4 rounded-xl border border-[#7226a6] bg-[#280042] flex flex-col gap-3 overflow-x-auto">
                  <span className="text-[11px] uppercase tracking-wider text-[#e9d5ff] font-semibold">
                    Footer Live Preview ({Number(settings.footer_logo_height) || 44}px · Logo {Number(settings.brand_logo_scale) || 100}%)
                  </span>
                  <BrandMark
                    brandName={settings.site_name || 'Mehedi Arju'}
                    logoUrl={settings.site_logo}
                    variant="footer"
                    heightPx={Number(settings.footer_logo_height) || 44}
                    logoScalePct={Number(settings.brand_logo_scale) || 100}
                    logoGapPx={
                      settings.brand_logo_gap !== undefined && settings.brand_logo_gap !== ''
                        ? Number(settings.brand_logo_gap)
                        : undefined
                    }
                    logoOffsetY={Number(settings.brand_logo_offset_y) || 0}
                    displayMode={settings.logo_display_mode === 'image_only' ? 'image_only' : 'unified'}
                    colorMode={settings.logo_color_mode === 'original' ? 'original' : 'theme'}
                  />
                </div>
              </div>

              {/* Header WhatsApp Button Settings */}
              <div className="mt-6 p-4 sm:p-5 bg-emerald-50/70 border border-emerald-200/80 rounded-2xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-emerald-200/60 mb-4">
                  <div>
                    <h4 className="text-base font-bold text-emerald-950 flex items-center gap-2">
                      <span>Header Consultation / WhatsApp Button</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-200/70 text-emerald-800 font-semibold">
                        {(settings.header_whatsapp_enabled ?? 'true') === 'false' ? 'Disabled' : 'Enabled'}
                      </span>
                    </h4>
                    <p className="text-xs text-emerald-800/80 mt-0.5">
                      হেডারে থাকা বাটনটি চালু/বন্ধ রাখা, বাটনের লেখা ও সরাসরি WhatsApp লিঙ্ক পরিবর্তন করুন।
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer shrink-0">
                    <input
                      type="checkbox"
                      checked={(settings.header_whatsapp_enabled ?? 'true') !== 'false'}
                      onChange={(e) =>
                        handleChange('header_whatsapp_enabled', e.target.checked ? 'true' : 'false')
                      }
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                    <span className="ml-2.5 text-xs sm:text-sm font-semibold text-emerald-950">
                      {(settings.header_whatsapp_enabled ?? 'true') !== 'false' ? 'Show in Header' : 'Hidden'}
                    </span>
                  </label>
                </div>

                {(settings.header_whatsapp_enabled ?? 'true') !== 'false' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-emerald-950 mb-1">
                        Button Text (বাটনের লেখা)
                      </label>
                      <Input
                        value={settings.header_whatsapp_text || ''}
                        onChange={(e) => handleChange('header_whatsapp_text', e.target.value)}
                        placeholder="Free Consultation"
                      />
                    </div>
                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-emerald-950 mb-1">
                        Custom WhatsApp Link or Number
                      </label>
                      <Input
                        value={settings.header_whatsapp_url || ''}
                        onChange={(e) => handleChange('header_whatsapp_url', e.target.value)}
                        placeholder="https://wa.me/8801895424172 or 8801895424172"
                      />
                      <p className="text-[11px] text-emerald-700/80 mt-1">
                        খালি রাখলে আপনার কন্টাক্ট নম্বর ({settings.contact_phone || '+8801895424172'}) ব্যবহৃত হবে।
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t">
              <h3 className="text-lg font-bold text-slate-900 border-b pb-2">Location &amp; Response Info</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Location Label</label>
                  <Input
                    value={settings.contact_location || ''}
                    onChange={(e) => handleChange('contact_location', e.target.value)}
                    placeholder="Bangladesh"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Response Time Label</label>
                  <Input
                    value={settings.contact_response_time || ''}
                    onChange={(e) => handleChange('contact_response_time', e.target.value)}
                    placeholder="Within 24 hours"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t">
              <div>
                <h3 className="text-lg font-bold text-slate-900 border-b pb-2">
                  Contact Page Display Format
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  কন্টাক্ট পেজে (ফর্মের পাশে) ইমেইল এবং হোয়াটসঅ্যাপ কিভাবে দেখাবে তা নির্ধারণ করুন।
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <label className="block text-sm font-bold text-slate-900 mb-2">
                    Contact Page Email Mode
                  </label>
                  <div className="grid grid-cols-2 gap-2 mb-3">
                    <button
                      type="button"
                      onClick={() => handleChange('contact_email_display', 'short')}
                      className={`px-3 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border transition-all text-center ${
                        (settings.contact_email_display || 'short') === 'short'
                          ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <span className="block font-bold">Short Label</span>
                      <span className="text-[11px] opacity-85 block mt-0.5">শুধু "Email" থাকবে</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleChange('contact_email_display', 'full')}
                      className={`px-3 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border transition-all text-center ${
                        settings.contact_email_display === 'full'
                          ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <span className="block font-bold">Full Address</span>
                      <span className="text-[11px] opacity-85 block mt-0.5">সম্পূর্ণ ইমেইল শো করবে</span>
                    </button>
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <label className="block text-sm font-bold text-slate-900 mb-2">
                    Contact Page WhatsApp Mode
                  </label>
                  <div className="grid grid-cols-2 gap-2 mb-3">
                    <button
                      type="button"
                      onClick={() => handleChange('contact_phone_display', 'short')}
                      className={`px-3 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border transition-all text-center ${
                        (settings.contact_phone_display || 'short') === 'short'
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <span className="block font-bold">Short Label</span>
                      <span className="text-[11px] opacity-85 block mt-0.5">শুধু "WhatsApp" থাকবে</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleChange('contact_phone_display', 'full')}
                      className={`px-3 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border transition-all text-center ${
                        settings.contact_phone_display === 'full'
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <span className="block font-bold">Full Number</span>
                      <span className="text-[11px] opacity-85 block mt-0.5">সম্পূর্ণ নম্বর শো করবে</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Save Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        {success ? (
          <span className="text-emerald-600 font-medium text-sm flex items-center gap-1.5">
            <CheckCircle2 size={16} /> Changes saved and live on website!
          </span>
        ) : (
          <span className="text-xs text-slate-500">
            পরিবর্তন করার পর অবশ্যই "Save All Settings" বাটনে ক্লিক করুন।
          </span>
        )}
        <Button onClick={handleSave} disabled={loading}>
          {loading ? 'Saving...' : 'Save All Settings'}
        </Button>
      </div>
    </div>
  );
}
