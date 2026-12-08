import { useState, useEffect } from 'react';
import { apiFetch } from '../../lib/api';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { Textarea } from '@/src/components/ui/Textarea';
import { ImageUpload } from '@/src/components/ui/ImageUpload';
import { useSettings } from '@/src/context/SettingsContext';
import { Link } from 'react-router-dom';
import { Plus, Trash2, ArrowUp, ArrowDown, Sparkles, Gauge } from 'lucide-react';

interface MarqueeLogoItem {
  id: string;
  name: string;
  logo_url: string;
}

const DEFAULT_MARQUEE_TEXT =
  'Facebook Ads Manager, Server-Side Conversion API, Meta Pixel & GTM, Event ID Deduplication, 9.0+ Event Match Quality, Advantage+ Shopping, Dynamic Product Retargeting, Profitable ROAS Scaling';

export default function AdminHome() {
  const { settings: globalSettings, updateSettings } = useSettings();
  const [settings, setSettings] = useState<Record<string, string>>(globalSettings);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [newLogoName, setNewLogoName] = useState('');
  const [newLogoUrl, setNewLogoUrl] = useState('');

  useEffect(() => {
    if (Object.keys(globalSettings).length > 0) {
      setSettings(globalSettings);
    }
  }, [globalSettings]);

  const handleChange = (key: string, value: string) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
    setSuccess(false);
  };

  const parsedMarqueeLogos: MarqueeLogoItem[] = (() => {
    if (!settings.hero_marquee_logos?.trim()) return [];
    try {
      const parsed = JSON.parse(settings.hero_marquee_logos);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  })();

  const saveLogosList = (list: MarqueeLogoItem[]) => {
    handleChange('hero_marquee_logos', JSON.stringify(list));
  };

  const handleAddMarqueeLogo = () => {
    if (!newLogoUrl.trim()) return;
    const next: MarqueeLogoItem[] = [
      ...parsedMarqueeLogos,
      {
        id: `ml-${Date.now()}`,
        name: newLogoName.trim() || 'Partner Brand',
        logo_url: newLogoUrl.trim(),
      },
    ];
    saveLogosList(next);
    setNewLogoName('');
    setNewLogoUrl('');
  };

  const handleRemoveMarqueeLogo = (id: string) => {
    saveLogosList(parsedMarqueeLogos.filter((item) => item.id !== id));
  };

  const handleMoveMarqueeLogo = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= parsedMarqueeLogos.length) return;
    const copy = [...parsedMarqueeLogos];
    const [removed] = copy.splice(index, 1);
    copy.splice(target, 0, removed);
    saveLogosList(copy);
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      await apiFetch('/api/admin/settings', {
        method: 'POST',
        body: JSON.stringify(settings),
      });
      updateSettings(settings);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const marqueeMode = settings.hero_marquee_mode || 'text';
  const marqueeSpeed =
    settings.hero_marquee_speed !== undefined && settings.hero_marquee_speed !== ''
      ? Number(settings.hero_marquee_speed)
      : 100;
  const bgAnimSpeed =
    settings.hero_bg_anim_speed !== undefined && settings.hero_bg_anim_speed !== ''
      ? Number(settings.hero_bg_anim_speed)
      : 100;

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Home Page Settings</h1>
          <p className="text-slate-500 mt-1">
            Manage hero headline, CTA buttons, bottom scrolling strip (text or logos), and animation speeds.
          </p>
        </div>
        <Link
          to="/admin/clients"
          className="inline-flex items-center gap-2 px-4 py-2 bg-purple-50 border border-purple-200 text-purple-800 rounded-xl font-semibold text-sm hover:bg-purple-100 transition-colors"
        >
          Manage Client Logos (Our Clients) →
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 space-y-8">
          {/* 1. Hero Section Content */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900 border-b pb-2">
              Hero Section (Centered Typography)
            </h3>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Location Kicker Text (সাথে ছোট ডট দেখাবে)
              </label>
              <Input
                value={settings.hero_badge || ''}
                onChange={(e) => handleChange('hero_badge', e.target.value)}
                placeholder="Facebook Ads & Conversion API Specialist"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Headline Line 1
                </label>
                <Input
                  value={settings.hero_line_1 || ''}
                  onChange={(e) => handleChange('hero_line_1', e.target.value)}
                  placeholder="Scale revenue"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Headline Line 2
                </label>
                <Input
                  value={settings.hero_line_2 || ''}
                  onChange={(e) => handleChange('hero_line_2', e.target.value)}
                  placeholder="with smarter"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Line 3 Cycling Words (কমা দিয়ে আলাদা করুন)
                </label>
                <Input
                  value={settings.hero_cycling_words || ''}
                  onChange={(e) => handleChange('hero_cycling_words', e.target.value)}
                  placeholder="Facebook Ads, Conversion API, Meta Tracking, Ad Funnels"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Hero Description
              </label>
              <Textarea
                value={settings.hero_description || ''}
                onChange={(e) => handleChange('hero_description', e.target.value)}
                rows={3}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Header CTA Button Avatar Photo (Header এর Free Consultation বাটনের ছোট ছবি)
              </label>
              <ImageUpload
                value={settings.hero_image || ''}
                onChange={(url) => handleChange('hero_image', url)}
                buttonText="Upload Avatar Photo"
                helperText="হেডারের Free Consultation বাটনের ভেতরের ছোট প্রোফাইল ছবি।"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Primary Button Text
                </label>
                <Input
                  value={settings.hero_cta_1_text || ''}
                  onChange={(e) => handleChange('hero_cta_1_text', e.target.value)}
                  placeholder="Book a Free Ad Audit"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Primary Button Link
                </label>
                <Input
                  value={settings.hero_cta_1_link || ''}
                  onChange={(e) => handleChange('hero_cta_1_link', e.target.value)}
                  placeholder="/contact"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Secondary Button Text
                </label>
                <Input
                  value={settings.hero_cta_2_text || ''}
                  onChange={(e) => handleChange('hero_cta_2_text', e.target.value)}
                  placeholder="See Case Studies"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Secondary Button Link
                </label>
                <Input
                  value={settings.hero_cta_2_link || ''}
                  onChange={(e) => handleChange('hero_cta_2_link', e.target.value)}
                  placeholder="/portfolio"
                />
              </div>
            </div>
          </div>

          {/* 2. Hero CTA Bottom Marquee Strip (Text / Logos / Combined + Speed) */}
          <div className="space-y-5 pt-6 border-t">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b pb-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Sparkles size={18} className="text-purple-700" />
                  <span>Hero CTA Bottom Strip (বাটনের নিচের অ্যানিমেটেড লাইন)</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  CTA বাটনের নিচে বাম দিকে চলমান লেখা পরিবর্তন করুন, ক্লায়েন্ট/পার্টনার লোগো বসান এবং চলার গতি নিয়ন্ত্রণ করুন।
                </p>
              </div>
            </div>

            {/* Display Mode & Speed */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                  Display Content Mode (কি দেখাবেন?)
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'text', title: 'Text Only', sub: 'শুধু লেখা' },
                    { id: 'logos', title: 'Logos Only', sub: 'শুধু লোগো' },
                    { id: 'both', title: 'Text + Logos', sub: 'লেখা ও লোগো' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleChange('hero_marquee_mode', opt.id)}
                      className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all text-left ${
                        marqueeMode === opt.id
                          ? 'bg-purple-700 text-white border-purple-700 shadow-sm'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-purple-300'
                      }`}
                    >
                      {opt.title}
                      <span className="block text-[10px] font-normal opacity-80 mt-0.5">
                        {opt.sub}
                      </span>
                    </button>
                  ))}
                </div>
                {(marqueeMode === 'logos' || marqueeMode === 'both') &&
                  parsedMarqueeLogos.length === 0 &&
                  settings.hero_marquee_use_clients !== 'true' && (
                    <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                      লোগো দেখানোর জন্য নিচে কমপক্ষে একটি লোগো যোগ করুন অথবা "Use Our Clients logos" অন করুন। লোগো না থাকা পর্যন্ত ডিফল্ট লেখা দেখাবে।
                    </p>
                  )}
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                    <Gauge size={14} className="text-purple-700" />
                    <span>Scroll Movement Speed (চলার গতি)</span>
                  </label>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-purple-100 text-purple-800">
                      {marqueeSpeed <= 0 ? 'Paused (0%)' : `${marqueeSpeed}%`}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleChange('hero_marquee_speed', '100')}
                      className="text-[11px] font-medium text-slate-500 hover:text-purple-700 underline"
                    >
                      Default
                    </button>
                  </div>
                </div>
                <input
                  type="range"
                  min={0}
                  max={300}
                  step={5}
                  value={marqueeSpeed}
                  onChange={(e) => handleChange('hero_marquee_speed', e.target.value)}
                  className="w-full accent-purple-700 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>0% (স্থির)</span>
                  <span>50% (খুব স্লো)</span>
                  <span>100% (স্বাভাবিক স্লো)</span>
                  <span>300% (দ্রুত)</span>
                </div>
              </div>
            </div>

            {/* Editable Scrolling Text Items */}
            {(marqueeMode === 'text' || marqueeMode === 'both') && (
              <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <label className="block text-sm font-semibold text-slate-800">
                    Scrolling Text Items (কমা অথবা নতুন লাইন দিয়ে আলাদা করুন)
                  </label>
                  <button
                    type="button"
                    onClick={() => handleChange('hero_marquee_items', DEFAULT_MARQUEE_TEXT)}
                    className="text-xs font-semibold text-purple-700 hover:underline"
                  >
                    Fill Default List
                  </button>
                </div>
                <Textarea
                  value={settings.hero_marquee_items ?? ''}
                  onChange={(e) => handleChange('hero_marquee_items', e.target.value)}
                  rows={3}
                  placeholder={DEFAULT_MARQUEE_TEXT}
                />
                <p className="text-xs text-slate-400">
                  খালি রাখলে ডিফল্ট Facebook Ads &amp; CAPI স্কিলগুলো দেখাবে।
                </p>
              </div>
            )}

            {/* Partner / Client Logos Manager */}
            {(marqueeMode === 'logos' || marqueeMode === 'both') && (
              <div className="p-5 rounded-2xl border border-purple-200 bg-purple-50/40 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-purple-200/70 pb-3">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      Hero Marquee Logos (যে ব্র্যান্ড বা ক্লায়েন্টদের সাথে কাজ করছেন)
                    </h4>
                    <p className="text-xs text-slate-500">
                      এখানে লোগো আপলোড করলে বাটনের নিচে বাম দিকে স্মুথভাবে ঘুরতে থাকবে।
                    </p>
                  </div>
                  <label className="inline-flex items-center gap-2 cursor-pointer bg-white px-3 py-2 rounded-xl border border-purple-200 text-xs font-semibold text-slate-700">
                    <input
                      type="checkbox"
                      checked={settings.hero_marquee_use_clients === 'true'}
                      onChange={(e) =>
                        handleChange('hero_marquee_use_clients', e.target.checked ? 'true' : 'false')
                      }
                      className="rounded border-slate-300 text-purple-700 focus:ring-purple-600 h-4 w-4"
                    />
                    <span>Also include "Our Clients" logos</span>
                  </label>
                </div>

                {/* Logo Height & Color Style */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-bold text-slate-800">
                        Marquee Logo Height (লোগোর উচ্চতা)
                      </label>
                      <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-purple-100 text-purple-800">
                        {Number(settings.hero_marquee_logo_height) || 30}px
                      </span>
                    </div>
                    <input
                      type="range"
                      min={18}
                      max={60}
                      step={2}
                      value={Number(settings.hero_marquee_logo_height) || 30}
                      onChange={(e) => handleChange('hero_marquee_logo_height', e.target.value)}
                      className="w-full accent-purple-700 cursor-pointer"
                    />
                  </div>

                  <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                    <label className="block text-xs font-bold text-slate-800 mb-2">
                      Logo Color Style
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleChange('hero_marquee_logo_style', 'original')}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                          (settings.hero_marquee_logo_style || 'original') === 'original'
                            ? 'bg-purple-700 text-white border-purple-700'
                            : 'bg-slate-50 text-slate-700 border-slate-200'
                        }`}
                      >
                        Original Colors
                      </button>
                      <button
                        type="button"
                        onClick={() => handleChange('hero_marquee_logo_style', 'purple')}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                          settings.hero_marquee_logo_style === 'purple'
                            ? 'bg-purple-700 text-white border-purple-700'
                            : 'bg-slate-50 text-slate-700 border-slate-200'
                        }`}
                      >
                        Monochrome Slate
                      </button>
                    </div>
                  </div>
                </div>

                {/* Add New Logo Form */}
                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-3">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Add New Partner / Brand Logo
                  </h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Brand / Company Name
                      </label>
                      <Input
                        value={newLogoName}
                        onChange={(e) => setNewLogoName(e.target.value)}
                        placeholder="e.g. Nike, Shopify, Client Brand"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Logo Image
                      </label>
                      <ImageUpload
                        value={newLogoUrl}
                        onChange={setNewLogoUrl}
                        autoStripBackground={true}
                        buttonText="Upload Logo"
                        helperText="স্বয়ংক্রিয়ভাবে ব্যাকগ্রাউন্ড রিমুভ হয়ে পরিষ্কার দেখাবে।"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <Button
                      type="button"
                      onClick={handleAddMarqueeLogo}
                      disabled={!newLogoUrl.trim()}
                      className="inline-flex items-center gap-1.5"
                    >
                      <Plus size={15} />
                      <span>Add Logo to Strip</span>
                    </Button>
                  </div>
                </div>

                {/* Added Logos List */}
                {parsedMarqueeLogos.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                      Added Strip Logos ({parsedMarqueeLogos.length})
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {parsedMarqueeLogos.map((logo, idx) => (
                        <div
                          key={logo.id}
                          className="flex items-center justify-between gap-3 bg-white p-2.5 rounded-xl border border-slate-200"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="h-10 w-20 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center p-1.5 shrink-0">
                              <img
                                src={logo.logo_url}
                                alt={logo.name}
                                className="max-h-full max-w-full object-contain"
                              />
                            </div>
                            <span className="text-sm font-medium text-slate-800 truncate">
                              {logo.name}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleMoveMarqueeLogo(idx, -1)}
                              disabled={idx === 0}
                              className="p-1.5 text-slate-400 hover:text-slate-700 disabled:opacity-30"
                              title="Move Up"
                            >
                              <ArrowUp size={14} />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleMoveMarqueeLogo(idx, 1)}
                              disabled={idx === parsedMarqueeLogos.length - 1}
                              className="p-1.5 text-slate-400 hover:text-slate-700 disabled:opacity-30"
                              title="Move Down"
                            >
                              <ArrowDown size={14} />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleRemoveMarqueeLogo(logo.id)}
                              className="p-1.5 text-red-400 hover:text-red-600"
                              title="Remove Logo"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 3. White Background Geometric Motifs Animation Speed Control */}
          <div className="space-y-4 pt-6 border-t">
            <div className="border-b pb-3">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Gauge size={18} className="text-purple-700" />
                <span>White Background Design Movement Speed (ব্যাকগ্রাউন্ডের ডিজাইনের গতি)</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                হিরো ও অন্যান্য পেজের সাদা ব্যাকগ্রাউন্ডে থাকা জ্যামিতিক ডায়মন্ড ও সিগন্যাল ডিজাইনের নড়াচড়ার গতি কমান বা বাড়ান।
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 max-w-2xl space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold text-slate-800">
                  Background Motif Speed (গতি)
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-purple-100 text-purple-800">
                    {bgAnimSpeed <= 0 ? 'Paused / Static (0%)' : `${bgAnimSpeed}%`}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleChange('hero_bg_anim_speed', '100')}
                    className="text-xs font-medium text-slate-500 hover:text-purple-700 underline"
                  >
                    Reset (100%)
                  </button>
                </div>
              </div>
              <input
                type="range"
                min={0}
                max={300}
                step={5}
                value={bgAnimSpeed}
                onChange={(e) => handleChange('hero_bg_anim_speed', e.target.value)}
                className="w-full accent-purple-700 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400">
                <span>0% (বন্ধ / স্থির)</span>
                <span>40% (অনেক স্লো)</span>
                <span>100% (ডিফল্ট স্মুথ)</span>
                <span>300% (দ্রুত)</span>
              </div>
            </div>
          </div>

          {/* 4. Intro Video Section Settings */}
          <div className="space-y-4 pt-6 border-t">
            <div className="flex items-center justify-between border-b pb-2">
              <h3 className="text-lg font-bold text-slate-900">
                Intro Video Section (Watch My Intro)
              </h3>
              <label className="inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.intro_video_enabled !== 'false'}
                  onChange={(e) =>
                    handleChange('intro_video_enabled', e.target.checked ? 'true' : 'false')
                  }
                  className="rounded border-slate-300 text-purple-700 focus:ring-purple-600 h-4 w-4"
                />
                <span className="ml-2 text-sm font-medium text-slate-700">Show on Home Page</span>
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Section Title
                </label>
                <Input
                  value={settings.intro_video_title || ''}
                  onChange={(e) => handleChange('intro_video_title', e.target.value)}
                  placeholder="Watch My Intro"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Section Subtitle
                </label>
                <Input
                  value={settings.intro_video_subtitle || ''}
                  onChange={(e) => handleChange('intro_video_subtitle', e.target.value)}
                  placeholder="Learn more about how I can help your business grow"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Video URL (YouTube, Vimeo, or MP4 link)
              </label>
              <Input
                value={settings.intro_video_url || ''}
                onChange={(e) => handleChange('intro_video_url', e.target.value)}
                placeholder="e.g. https://www.youtube.com/watch?v=YOUR_VIDEO_ID or direct MP4 URL"
              />
              <p className="text-xs text-slate-500 mt-1">
                You can paste any YouTube link (e.g. https://youtu.be/xxx or https://youtube.com/watch?v=xxx) or a direct video URL.
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Custom Video Thumbnail / Poster Image
              </label>
              <ImageUpload
                value={settings.intro_video_poster || ''}
                onChange={(url) => handleChange('intro_video_poster', url)}
              />
            </div>
          </div>

          {/* 5. Bottom CTA Section */}
          <div className="space-y-4 pt-6 border-t">
            <h3 className="text-lg font-bold text-slate-900 border-b pb-2">Bottom CTA Section</h3>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                CTA Headline
              </label>
              <Input
                value={settings.cta_headline || ''}
                onChange={(e) => handleChange('cta_headline', e.target.value)}
                placeholder="Ready to scale your Facebook Ads with reliable data?"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">CTA Text</label>
              <Textarea
                value={settings.cta_text || ''}
                onChange={(e) => handleChange('cta_text', e.target.value)}
                rows={2}
                placeholder="Book a free consultation..."
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  CTA Primary Button Text
                </label>
                <Input
                  value={settings.cta_btn_1_text || ''}
                  onChange={(e) => handleChange('cta_btn_1_text', e.target.value)}
                  placeholder="Book Free Ad Audit"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  CTA Primary Button Link
                </label>
                <Input
                  value={settings.cta_btn_1_link || ''}
                  onChange={(e) => handleChange('cta_btn_1_link', e.target.value)}
                  placeholder="/contact"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  CTA Secondary Button Text
                </label>
                <Input
                  value={settings.cta_btn_2_text || ''}
                  onChange={(e) => handleChange('cta_btn_2_text', e.target.value)}
                  placeholder="View My Portfolio"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  CTA Secondary Button Link
                </label>
                <Input
                  value={settings.cta_btn_2_link || ''}
                  onChange={(e) => handleChange('cta_btn_2_link', e.target.value)}
                  placeholder="/portfolio"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          {success ? (
            <span className="text-green-600 font-medium text-sm">Saved successfully!</span>
          ) : (
            <span />
          )}
          <Button onClick={handleSave} disabled={loading}>
            {loading ? 'Saving...' : 'Save Home Settings'}
          </Button>
        </div>
      </div>
    </div>
  );
}
