import { useState, useEffect } from 'react';
import { apiFetch } from '../../lib/api';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { Textarea } from '@/src/components/ui/Textarea';
import { ImageUpload } from '@/src/components/ui/ImageUpload';
import { useSettings } from '@/src/context/SettingsContext';
import { HeroAmbientBackdrop } from '@/src/components/common/HeroAmbientBackdrop';
import { MarqueeStrip, MarqueeEntry } from '@/src/components/common/MarqueeStrip';
import { Link } from 'react-router-dom';
import {
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Sparkles,
  Gauge,
  Save,
  Eye,
  EyeOff,
  ExternalLink,
  ArrowRight,
} from 'lucide-react';

interface MarqueeLogoItem {
  id: string;
  name: string;
  logo_url: string;
}

const DEFAULT_MARQUEE_TEXT =
  'Facebook Ads Manager, Server-Side Conversion API, Meta Pixel & GTM, Event ID Deduplication, 9.0+ Event Match Quality, Advantage+ Shopping, Dynamic Product Retargeting, Profitable ROAS Scaling';

const SPEED_PRESETS = [
  { label: '0%', value: 0 },
  { label: '20%', value: 20 },
  { label: '50%', value: 50 },
  { label: '100%', value: 100 },
  { label: '200%', value: 200 },
  { label: '300%', value: 300 },
];

export default function AdminHome() {
  const { settings: globalSettings, updateSettings } = useSettings();
  const [settings, setSettings] = useState<Record<string, string>>(globalSettings);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const [newLogoName, setNewLogoName] = useState('');
  const [newLogoUrl, setNewLogoUrl] = useState('');
  const [clients, setClients] = useState<any[]>([]);
  const [showLivePreview, setShowLivePreview] = useState(true);

  useEffect(() => {
    if (Object.keys(globalSettings).length > 0) {
      setSettings(globalSettings);
    }
  }, [globalSettings]);

  useEffect(() => {
    apiFetch('/api/clients')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setClients(data);
      })
      .catch(() => {});
  }, []);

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
    setSaveError(null);
    try {
      const changedPayload: Record<string, string> = {};
      for (const [k, v] of Object.entries(settings)) {
        if (globalSettings[k] !== v) {
          changedPayload[k] = String(v ?? '');
        }
      }

      const payloadToSend =
        Object.keys(changedPayload).length > 0 ? changedPayload : settings;

      const res = await apiFetch('/api/admin/settings', {
        method: 'POST',
        body: JSON.stringify(payloadToSend),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || 'Failed to save settings to database');
      }

      updateSettings(settings);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err: any) {
      console.error(err);
      setSaveError(err?.message || 'Save failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const marqueeMode = settings.hero_marquee_mode || 'text';
  const marqueeSpeed =
    settings.hero_marquee_speed !== undefined && settings.hero_marquee_speed !== ''
      ? Math.min(300, Math.max(0, Number(settings.hero_marquee_speed)))
      : 100;
  const bgAnimSpeed =
    settings.hero_bg_anim_speed !== undefined && settings.hero_bg_anim_speed !== ''
      ? Math.min(300, Math.max(0, Number(settings.hero_bg_anim_speed)))
      : 100;

  const previewTextItems = (() => {
    const raw = settings.hero_marquee_items?.trim();
    if (!raw) return DEFAULT_MARQUEE_TEXT.split(',').map((s) => s.trim());
    const parsed = raw
      .split(/[\n,]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    return parsed.length > 0 ? parsed : DEFAULT_MARQUEE_TEXT.split(',').map((s) => s.trim());
  })();

  const combinedPreviewLogos: MarqueeLogoItem[] = (() => {
    const list = [...parsedMarqueeLogos];
    if (settings.hero_marquee_use_clients === 'true') {
      clients.forEach((c: any) => {
        if (c.logo_url) {
          list.push({
            id: `client-${c.id}`,
            name: String(c.name || 'Client'),
            logo_url: String(c.logo_url),
          });
        }
      });
    }
    return list;
  })();

  const previewMarqueeEntries: MarqueeEntry[] = (() => {
    const entries: MarqueeEntry[] = [];
    if (marqueeMode === 'logos' && combinedPreviewLogos.length > 0) {
      combinedPreviewLogos.forEach((l) => entries.push({ kind: 'logo', ...l }));
    } else if (marqueeMode === 'both' && combinedPreviewLogos.length > 0) {
      const maxLen = Math.max(previewTextItems.length, combinedPreviewLogos.length);
      for (let i = 0; i < maxLen; i++) {
        if (combinedPreviewLogos[i]) entries.push({ kind: 'logo', ...combinedPreviewLogos[i] });
        if (previewTextItems[i]) entries.push({ kind: 'text', label: previewTextItems[i] });
      }
    } else {
      previewTextItems.forEach((label) => entries.push({ kind: 'text', label }));
    }
    const repeat = Math.max(1, Math.ceil(6 / Math.max(1, entries.length)));
    const expanded: MarqueeEntry[] = [];
    for (let r = 0; r < repeat; r++) {
      expanded.push(...entries);
    }
    return expanded;
  })();

  const previewLine1 = settings.hero_line_1?.trim() || 'Scale revenue';
  const previewLine2 = settings.hero_line_2?.trim() || 'with smarter';
  const previewLine3 =
    (settings.hero_cycling_words || '')
      .split(',')
      .map((w) => w.trim())
      .filter(Boolean)[0] || 'Facebook Ads';

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Home Page Settings</h1>
          <p className="text-slate-500 mt-1">
            Manage hero headline, CTA buttons, bottom scrolling strip (text or logos), and animation speeds.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowLivePreview((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl font-semibold text-sm hover:border-purple-300 hover:text-purple-800 transition-colors"
          >
            {showLivePreview ? <EyeOff size={15} /> : <Eye size={15} />}
            <span>{showLivePreview ? 'Hide Live Preview' : 'Show Live Preview'}</span>
          </button>
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-purple-50 border border-purple-200 text-purple-800 rounded-xl font-semibold text-sm hover:bg-purple-100 transition-colors"
          >
            <span>Open Live Site</span>
            <ExternalLink size={14} />
          </a>
          <Button onClick={handleSave} disabled={loading} className="inline-flex items-center gap-2">
            <Save size={15} />
            <span>{loading ? 'Saving...' : 'Save Home Settings'}</span>
          </Button>
        </div>
      </div>

      {saveError && (
        <div className="px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
          {saveError}
        </div>
      )}
      {success && (
        <div className="px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium">
          Saved successfully! Changes are now live on the website.
        </div>
      )}

      {/* LIVE INTERACTIVE HERO & SPEED PREVIEW PANEL */}
      {showLivePreview && (
        <div className="bg-white rounded-2xl shadow-sm border border-purple-200 overflow-hidden">
          <div className="px-5 py-3 bg-purple-50/70 border-b border-purple-100 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Eye size={16} className="text-purple-700" />
              <span className="text-sm font-bold text-slate-900">
                Live Hero &amp; Animation Preview (লাইভ প্রিভিউ — স্লাইডার সরিয়ে সাথে সাথে দেখুন)
              </span>
            </div>
            <span className="text-xs text-purple-800 font-medium">
              Bottom Strip: {marqueeSpeed === 0 ? 'Paused' : `${marqueeSpeed}%`} · Background Design:{' '}
              {bgAnimSpeed === 0 ? 'Static' : `${bgAnimSpeed}%`}
            </span>
          </div>

          {/* Scaled Real Hero Preview Canvas */}
          <div className="relative bg-white py-10 sm:py-12 px-4 sm:px-8 overflow-hidden border-b border-slate-100">
            <HeroAmbientBackdrop variant="hero" speedOverride={bgAnimSpeed} previewMode={true} />

            <div className="max-w-[680px] mx-auto relative z-10 flex flex-col items-center text-center gap-4">
              <div className="inline-flex items-center justify-center gap-2">
                <span className="kf-live-dot w-2 h-2 rounded-full bg-[#9400d4] inline-block shrink-0" />
                <span className="font-serif-editorial italic text-sm text-[#9400d4]">
                  {settings.hero_badge || 'Facebook Ads & Conversion API Specialist'}
                </span>
              </div>

              <h2 className="m-0 font-display uppercase leading-[0.94] tracking-tight text-[#3b0059] text-3xl sm:text-5xl">
                <span className="block">{previewLine1}</span>
                <span className="block">{previewLine2}</span>
                <span className="block text-[#9400d4]">{previewLine3}</span>
              </h2>

              <p className="text-sm text-[#3b0059]/90 max-w-[500px] mx-auto m-0 leading-relaxed line-clamp-2">
                {settings.hero_description ||
                  'I help e-commerce brands and service businesses cut wasted ad spend and scale profitable sales with Facebook Ads powered by accurate server-side Conversion API (CAPI) tracking.'}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <span className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#9400d4] text-white text-xs font-semibold">
                  {settings.hero_cta_1_text || 'Book a Free Ad Audit'}
                  <ArrowRight size={13} />
                </span>
                <span className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white border border-[#9400d4] text-[#3b0059] text-xs font-semibold">
                  {settings.hero_cta_2_text || 'See Case Studies'}
                  <ArrowRight size={13} />
                </span>
              </div>

              <div className="w-full max-w-[740px] mx-auto pt-3">
                <MarqueeStrip
                  entries={previewMarqueeEntries}
                  speedPct={marqueeSpeed}
                  logoHeight={Math.min(48, Math.max(18, Number(settings.hero_marquee_logo_height) || 26))}
                  tintPurple={settings.hero_marquee_logo_style === 'purple'}
                />
              </div>
            </div>
          </div>

          {/* Direct Live Speed Controls Bar */}
          <div className="p-4 sm:p-5 bg-slate-50 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Sparkles size={14} className="text-purple-700" />
                  <span>Bottom Strip Speed (নিচের লাইনের গতি)</span>
                </label>
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-purple-100 text-purple-800">
                  {marqueeSpeed <= 0 ? 'Paused (0%)' : `${marqueeSpeed}%`}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={300}
                step={1}
                value={marqueeSpeed}
                onChange={(e) => handleChange('hero_marquee_speed', e.target.value)}
                onInput={(e) => handleChange('hero_marquee_speed', (e.target as HTMLInputElement).value)}
                className="w-full accent-purple-700 cursor-pointer"
              />
              <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] text-slate-500">
                <span>ধীরে (Slow)</span>
                <div className="flex flex-wrap gap-1">
                  {SPEED_PRESETS.map((p) => (
                    <button
                      key={`top-m-${p.value}`}
                      type="button"
                      onClick={() => handleChange('hero_marquee_speed', String(p.value))}
                      className={`px-1.5 py-0.5 rounded font-semibold border ${
                        marqueeSpeed === p.value
                          ? 'bg-purple-700 text-white border-purple-700'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-purple-300'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
                <span>দ্রুত (Fast)</span>
              </div>
            </div>

            <div className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Gauge size={14} className="text-purple-700" />
                  <span>Background Design Speed (ব্যাকগ্রাউন্ডের গতি)</span>
                </label>
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-purple-100 text-purple-800">
                  {bgAnimSpeed <= 0 ? 'Static (0%)' : `${bgAnimSpeed}%`}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={300}
                step={1}
                value={bgAnimSpeed}
                onChange={(e) => handleChange('hero_bg_anim_speed', e.target.value)}
                onInput={(e) => handleChange('hero_bg_anim_speed', (e.target as HTMLInputElement).value)}
                className="w-full accent-purple-700 cursor-pointer"
              />
              <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] text-slate-500">
                <span>ধীরে (Slow)</span>
                <div className="flex flex-wrap gap-1">
                  {SPEED_PRESETS.map((p) => (
                    <button
                      key={`top-bg-${p.value}`}
                      type="button"
                      onClick={() => handleChange('hero_bg_anim_speed', String(p.value))}
                      className={`px-1.5 py-0.5 rounded font-semibold border ${
                        bgAnimSpeed === p.value
                          ? 'bg-purple-700 text-white border-purple-700'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-purple-300'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
                <span>দ্রুত (Fast)</span>
              </div>
            </div>
          </div>
        </div>
      )}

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
                  step={1}
                  value={marqueeSpeed}
                  onChange={(e) => handleChange('hero_marquee_speed', e.target.value)}
                  onInput={(e) => handleChange('hero_marquee_speed', (e.target as HTMLInputElement).value)}
                  className="w-full accent-purple-700 cursor-pointer"
                />
                <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                  {SPEED_PRESETS.map((p) => (
                    <button
                      key={p.value}
                      type="button"
                      onClick={() => handleChange('hero_marquee_speed', String(p.value))}
                      className={`px-2 py-1 rounded-md text-[11px] font-semibold border transition-colors ${
                        marqueeSpeed === p.value
                          ? 'bg-purple-700 text-white border-purple-700'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-purple-300'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
                <div className="mt-2 pt-2 border-t border-slate-200">
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                    Live Speed Preview ({marqueeSpeed <= 0 ? 'Paused' : `${marqueeSpeed}%`})
                  </span>
                  <div className="bg-white border border-purple-200 rounded-lg px-2 py-1">
                    <MarqueeStrip
                      entries={previewMarqueeEntries}
                      speedPct={marqueeSpeed}
                      logoHeight={Math.min(40, Math.max(18, Number(settings.hero_marquee_logo_height) || 24))}
                      tintPurple={settings.hero_marquee_logo_style === 'purple'}
                    />
                  </div>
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

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 max-w-2xl space-y-3">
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
                step={1}
                value={bgAnimSpeed}
                onChange={(e) => handleChange('hero_bg_anim_speed', e.target.value)}
                onInput={(e) => handleChange('hero_bg_anim_speed', (e.target as HTMLInputElement).value)}
                className="w-full accent-purple-700 cursor-pointer"
              />
              <div className="flex flex-wrap items-center gap-1.5">
                {SPEED_PRESETS.map((p) => (
                  <button
                    key={p.value}
                    type="button"
                    onClick={() => handleChange('hero_bg_anim_speed', String(p.value))}
                    className={`px-2 py-1 rounded-md text-[11px] font-semibold border transition-colors ${
                      bgAnimSpeed === p.value
                        ? 'bg-purple-700 text-white border-purple-700'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-purple-300'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
              <div className="pt-1">
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Live Background Drift Preview ({bgAnimSpeed <= 0 ? 'Static' : `${bgAnimSpeed}%`})
                </span>
                <div className="relative h-44 rounded-xl bg-white border border-purple-200 overflow-hidden flex items-center justify-center">
                  <HeroAmbientBackdrop variant="hero" speedOverride={bgAnimSpeed} previewMode={true} />
                  <span className="relative z-10 text-xs font-medium text-purple-900/60 select-none">
                    White Hero Background Preview
                  </span>
                </div>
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

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-4">
          {saveError ? (
            <span className="text-red-600 font-medium text-sm">{saveError}</span>
          ) : success ? (
            <span className="text-green-600 font-medium text-sm">
              Saved successfully! Changes are now live on the website.
            </span>
          ) : (
            <span className="text-xs text-slate-400">
              Click "Save Home Settings" after adjusting sliders to apply changes to the live site.
            </span>
          )}
          <Button onClick={handleSave} disabled={loading} className="inline-flex items-center gap-2 shrink-0">
            <Save size={15} />
            <span>{loading ? 'Saving...' : 'Save Home Settings'}</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
