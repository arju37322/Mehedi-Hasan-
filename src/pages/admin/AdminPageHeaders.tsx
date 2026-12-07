import React, { useState, useEffect } from 'react';
import { apiFetch } from '../../lib/api';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { Textarea } from '@/src/components/ui/Textarea';
import { useSettings } from '@/src/context/SettingsContext';
import { 
  Check, Save, Sparkles, ExternalLink, RefreshCw, 
  Briefcase, Folders, User, Mail, Home, Eye
} from 'lucide-react';

export default function AdminPageHeaders() {
  const { settings: globalSettings, updateSettings } = useSettings();
  const [settings, setSettings] = useState<Record<string, string>>(globalSettings);
  const [activeTab, setActiveTab] = useState<'services' | 'portfolio' | 'about' | 'feedback' | 'contact' | 'home'>('services');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (Object.keys(globalSettings).length > 0) {
      setSettings(globalSettings);
    }
  }, [globalSettings]);

  const handleChange = (key: string, value: string) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    setSuccess(false);
  };

  const handleSave = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setLoading(true);
    try {
      await apiFetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      updateSettings(settings);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3500);
    } catch (err) {
      console.error('Failed to save page headers:', err);
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'services', label: 'Services Page', icon: Briefcase, path: '/services' },
    { id: 'portfolio', label: 'Portfolio Page', icon: Folders, path: '/portfolio' },
    { id: 'about', label: 'About Page', icon: User, path: '/about' },
    { id: 'feedback', label: 'Feedback Page', icon: Sparkles, path: '/feedback' },
    { id: 'contact', label: 'Contact Page', icon: Mail, path: '/contact' },
    { id: 'home', label: 'Home Page Sections', icon: Home, path: '/' },
  ];

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 flex items-center gap-2.5">
            <span>Page Headers & Titles</span>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
              হেডলাইন ও বিবরণ
            </span>
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            আপনার ওয়েবসাইটের সার্ভিস, পোর্টফোলিও, অ্যাবাউট, কন্টাক্ট এবং হোমপেজের সব হেডলাইন ও বিবরণ এখান থেকে এডিট করুন।
          </p>
        </div>

        <div className="flex items-center gap-3 self-end sm:self-auto">
          <Button 
            onClick={() => handleSave()} 
            disabled={loading}
            className={`transition-all font-semibold px-5 ${
              success 
                ? 'bg-green-600 hover:bg-green-700 text-white' 
                : 'bg-emerald-600 hover:bg-emerald-700 text-white'
            }`}
          >
            {loading ? (
              <span className="flex items-center gap-2"><RefreshCw size={16} className="animate-spin" /> Saving...</span>
            ) : success ? (
              <span className="flex items-center gap-2"><Check size={16} /> Saved Successfully!</span>
            ) : (
              <span className="flex items-center gap-2"><Save size={16} /> Save All Changes</span>
            )}
          </Button>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex overflow-x-auto gap-2 p-1.5 bg-slate-200/70 rounded-2xl border border-slate-200">
        {tabs.map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
                isActive
                  ? 'bg-white text-emerald-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
              }`}
            >
              <Icon size={16} className={isActive ? 'text-emerald-600' : 'text-slate-400'} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Services Page */}
      {activeTab === 'services' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Services Page Header (`/services`)</h3>
                <p className="text-xs sm:text-sm text-slate-500">
                  ক্লায়েন্টরা যখন সার্ভিস পেজে আসবে, সবার উপরে যে হেডলাইন ও বিবরণ দেখতে পাবে তা এখান থেকে সেট করুন।
                </p>
              </div>
              <a
                href="/services"
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200 inline-flex items-center gap-1.5"
              >
                <span>View Live Page</span>
                <ExternalLink size={13} />
              </a>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Page Headline / Title <span className="text-emerald-600">(মেইন হেডলাইন)</span>
                </label>
                <Input
                  value={settings.services_title ?? 'Facebook Ads & Conversion API Services'}
                  onChange={e => handleChange('services_title', e.target.value)}
                  placeholder="e.g. Facebook Ads & Conversion API Services"
                  className="font-medium text-slate-900"
                />
                <p className="text-xs text-slate-500 mt-1">ডিফল্ট: "Facebook Ads & Conversion API Services"</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Page Description <span className="text-emerald-600">(হেডলাইনের নিচের বিবরণ)</span>
                </label>
                <Textarea
                  rows={3}
                  value={settings.services_description ?? 'Focused Facebook Ads management and server-side Conversion API tracking built to capture every conversion and scale your ROAS.'}
                  onChange={e => handleChange('services_description', e.target.value)}
                  placeholder="Explain clearly in 1-2 lines what value you provide to clients..."
                  className="text-slate-900"
                />
                <p className="text-xs text-slate-500 mt-1">
                  ছোট ও আকর্ষণীয় বিবরণ যা ক্লায়েন্টদের সার্ভিস সম্পর্কে পরিষ্কার ধারণা দেবে।
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Badge / Tagline Text <span className="text-slate-400 font-normal">(হেডলাইনের উপরের ছোট ব্যাজ)</span>
                </label>
                <Input
                  value={settings.services_badge ?? 'What I Offer'}
                  onChange={e => handleChange('services_badge', e.target.value)}
                  placeholder="e.g. What I Offer"
                />
              </div>
            </div>

            {/* Live Preview */}
            <div className="mt-8 pt-6 border-t border-slate-100">
              <div className="flex items-center gap-2 mb-3 text-xs font-bold text-slate-400 uppercase tracking-wider">
                <Eye size={14} /> Live Visual Preview
              </div>
              <div className="p-8 bg-slate-50 rounded-2xl border border-dashed border-slate-300 text-center max-w-2xl mx-auto">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold mb-3">
                  <Sparkles size={12} className="text-emerald-600" />
                  <span>{settings.services_badge || 'What I Offer'}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">
                  {settings.services_title || 'Facebook Ads & Conversion API Services'}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed max-w-xl mx-auto">
                  {settings.services_description || 'Focused Facebook Ads management and server-side Conversion API tracking built to capture every conversion and scale your ROAS.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Portfolio Page */}
      {activeTab === 'portfolio' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Portfolio Page Header (`/portfolio`)</h3>
                <p className="text-xs sm:text-sm text-slate-500">
                  পোর্টফোলিও ও কেস স্টাডি পেজের প্রধান হেডলাইন এবং বিবরণ পরিবর্তন করুন।
                </p>
              </div>
              <a
                href="/portfolio"
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200 inline-flex items-center gap-1.5"
              >
                <span>View Live Page</span>
                <ExternalLink size={13} />
              </a>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Portfolio Headline / Title <span className="text-emerald-600">(মেইন হেডলাইন)</span>
                </label>
                <Input
                  value={settings.portfolio_title ?? 'Proven Results'}
                  onChange={e => handleChange('portfolio_title', e.target.value)}
                  placeholder="e.g. Proven Results বা বাস্তব কাজের ফলাফল"
                  className="font-medium text-slate-900"
                />
                <p className="text-xs text-slate-500 mt-1">ডিফল্ট: "Proven Results"</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Portfolio Description <span className="text-emerald-600">(বিবরণ)</span>
                </label>
                <Textarea
                  rows={3}
                  value={settings.portfolio_description ?? "Explore how I've helped businesses achieve exceptional growth through data-driven advertising and tracking."}
                  onChange={e => handleChange('portfolio_description', e.target.value)}
                  placeholder="Describe your case studies and track record..."
                  className="text-slate-900"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Badge / Tagline Text <span className="text-slate-400 font-normal">(উপরের ব্যাজ)</span>
                </label>
                <Input
                  value={settings.portfolio_badge ?? 'Case Studies & Track Record'}
                  onChange={e => handleChange('portfolio_badge', e.target.value)}
                  placeholder="e.g. Case Studies & Track Record"
                />
              </div>
            </div>

            {/* Live Preview */}
            <div className="mt-8 pt-6 border-t border-slate-100">
              <div className="flex items-center gap-2 mb-3 text-xs font-bold text-slate-400 uppercase tracking-wider">
                <Eye size={14} /> Live Visual Preview
              </div>
              <div className="p-8 bg-slate-50 rounded-2xl border border-dashed border-slate-300 text-center max-w-2xl mx-auto">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold mb-3">
                  <Sparkles size={12} className="text-emerald-600" />
                  <span>{settings.portfolio_badge || 'Case Studies & Track Record'}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">
                  {settings.portfolio_title || 'Proven Results'}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed max-w-xl mx-auto">
                  {settings.portfolio_description || "Explore how I've helped businesses achieve exceptional growth through data-driven advertising and tracking."}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: About Page */}
      {activeTab === 'about' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-bold text-slate-900">About Page Header (`/about`)</h3>
                <p className="text-xs sm:text-sm text-slate-500">
                  অ্যাবাউট পেজের প্রধান টাইটেল, সাবটাইটেল এবং ব্যাজ পরিবর্তন করুন।
                </p>
              </div>
              <a
                href="/about"
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200 inline-flex items-center gap-1.5"
              >
                <span>View Live Page</span>
                <ExternalLink size={13} />
              </a>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  About Headline / Title <span className="text-emerald-600">(মেইন হেডলাইন)</span>
                </label>
                <Input
                  value={settings.about_title ?? 'About Mehedi Hasan'}
                  onChange={e => handleChange('about_title', e.target.value)}
                  placeholder="e.g. About Mehedi Hasan বা আমার সম্পর্কে"
                  className="font-medium text-slate-900"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  About Subtitle / Role <span className="text-emerald-600">(সাব-হেডলাইন)</span>
                </label>
                <Input
                  value={settings.about_subtitle ?? 'Facebook Ads & Conversion API Specialist'}
                  onChange={e => handleChange('about_subtitle', e.target.value)}
                  placeholder="e.g. Facebook Ads & Conversion API Specialist"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Badge / Tagline Text <span className="text-slate-400 font-normal">(উপরের ব্যাজ)</span>
                </label>
                <Input
                  value={settings.about_badge ?? 'Personal Background & Expertise'}
                  onChange={e => handleChange('about_badge', e.target.value)}
                  placeholder="e.g. Personal Background & Expertise"
                />
              </div>
            </div>

            {/* Live Preview */}
            <div className="mt-8 pt-6 border-t border-slate-100">
              <div className="flex items-center gap-2 mb-3 text-xs font-bold text-slate-400 uppercase tracking-wider">
                <Eye size={14} /> Live Visual Preview
              </div>
              <div className="p-8 bg-slate-50 rounded-2xl border border-dashed border-slate-300 text-center max-w-2xl mx-auto">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold mb-3">
                  <Sparkles size={12} className="text-emerald-600" />
                  <span>{settings.about_badge || 'Personal Background & Expertise'}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-1">
                  {settings.about_title || 'About Mehedi Hasan'}
                </h2>
                <p className="text-sm font-semibold text-emerald-700">
                  {settings.about_subtitle || 'Facebook Ads & Conversion API Specialist'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3.5: Client Feedback Page */}
      {activeTab === 'feedback' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Feedback Page Header (`/feedback`)</h3>
                <p className="text-xs sm:text-sm text-slate-500">
                  ক্লায়েন্ট ফিডব্যাক পেজের প্রধান হেডলাইন ও বিবরণ পরিবর্তন করুন।
                </p>
              </div>
              <a
                href="/feedback"
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200 inline-flex items-center gap-1.5"
              >
                <span>View Live Page</span>
                <ExternalLink size={13} />
              </a>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Feedback Page Title <span className="text-emerald-600">(মেইন হেডলাইন)</span>
                </label>
                <Input
                  value={settings.feedback_title ?? 'Client Feedback & Reviews'}
                  onChange={e => handleChange('feedback_title', e.target.value)}
                  placeholder="e.g. Client Feedback & Reviews"
                  className="font-medium text-slate-900"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Feedback Page Description <span className="text-emerald-600">(বিবরণ)</span>
                </label>
                <Textarea
                  rows={2}
                  value={settings.feedback_description ?? 'Verified feedback and ad performance proof from businesses scaling with Facebook Ads and server-side Conversion API.'}
                  onChange={e => handleChange('feedback_description', e.target.value)}
                  className="text-slate-900"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Badge / Tagline Text <span className="text-slate-400 font-normal">(উপরের ব্যাজ)</span>
                </label>
                <Input
                  value={settings.feedback_badge ?? 'Facebook Ads & CAPI Client Reviews'}
                  onChange={e => handleChange('feedback_badge', e.target.value)}
                  placeholder="e.g. Facebook Ads & CAPI Client Reviews"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Contact Page */}
      {activeTab === 'contact' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Contact Page Header (`/contact`)</h3>
                <p className="text-xs sm:text-sm text-slate-500">
                  কন্টাক্ট পেজের প্রধান হেডলাইন ও বিবরণ পরিবর্তন করুন।
                </p>
              </div>
              <a
                href="/contact"
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200 inline-flex items-center gap-1.5"
              >
                <span>View Live Page</span>
                <ExternalLink size={13} />
              </a>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Contact Page Title <span className="text-emerald-600">(মেইন হেডলাইন)</span>
                </label>
                <Input
                  value={settings.contact_page_title ?? "Let's Work Together"}
                  onChange={e => handleChange('contact_page_title', e.target.value)}
                  placeholder="e.g. Let's Work Together বা যোগাযোগ করুন"
                  className="font-medium text-slate-900"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Contact Page Subtitle / Description <span className="text-emerald-600">(বিবরণ)</span>
                </label>
                <Textarea
                  rows={2}
                  value={settings.contact_page_subtitle ?? "Ready to scale your business? Fill out the form below and I'll get back to you within 24 hours."}
                  onChange={e => handleChange('contact_page_subtitle', e.target.value)}
                  placeholder="Fill out the form below to get started..."
                  className="text-slate-900"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Badge / Tagline Text <span className="text-slate-400 font-normal">(উপরের ব্যাজ)</span>
                </label>
                <Input
                  value={settings.contact_badge ?? 'Direct Communication & Inquiries'}
                  onChange={e => handleChange('contact_badge', e.target.value)}
                  placeholder="e.g. Direct Communication & Inquiries"
                />
              </div>
            </div>

            {/* Live Preview */}
            <div className="mt-8 pt-6 border-t border-slate-100">
              <div className="flex items-center gap-2 mb-3 text-xs font-bold text-slate-400 uppercase tracking-wider">
                <Eye size={14} /> Live Visual Preview
              </div>
              <div className="p-8 bg-slate-50 rounded-2xl border border-dashed border-slate-300 text-center max-w-2xl mx-auto">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold mb-3">
                  <Sparkles size={12} className="text-emerald-600" />
                  <span>{settings.contact_badge || 'Direct Communication & Inquiries'}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">
                  {settings.contact_page_title || "Let's Work Together"}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed max-w-xl mx-auto">
                  {settings.contact_page_subtitle || "Ready to scale your business? Fill out the form below and I'll get back to you within 24 hours."}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 5: Home Page Sections */}
      {activeTab === 'home' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-8">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Home Page Section Headers (`/`)</h3>
                <p className="text-xs sm:text-sm text-slate-500">
                  হোমপেজের বিভিন্ন সেকশনের (সার্ভিস, ক্লায়েন্ট ফিডব্যাক, এফএকিউ) হেডলাইন ও বিবরণ পরিবর্তন করুন।
                </p>
              </div>
              <a
                href="/"
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200 inline-flex items-center gap-1.5"
              >
                <span>View Live Home Page</span>
                <ExternalLink size={13} />
              </a>
            </div>

            {/* Home Services Section */}
            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-4">
              <h4 className="font-bold text-base text-slate-900 flex items-center gap-2">
                <Briefcase size={16} className="text-emerald-600" />
                <span>1. Home Services Section</span>
              </h4>
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Section Headline</label>
                  <Input
                    value={settings.home_services_title ?? 'How I Can Help You Grow'}
                    onChange={e => handleChange('home_services_title', e.target.value)}
                    placeholder="e.g. How I Can Help You Grow"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Section Description</label>
                  <Input
                    value={settings.home_services_desc ?? 'Comprehensive digital marketing solutions focused on maximizing your return on investment.'}
                    onChange={e => handleChange('home_services_desc', e.target.value)}
                    placeholder="Section description..."
                  />
                </div>
              </div>
            </div>

            {/* Home Testimonials Section */}
            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-4">
              <h4 className="font-bold text-base text-slate-900 flex items-center gap-2">
                <User size={16} className="text-emerald-600" />
                <span>2. Home Client Reviews / Testimonials Section</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Section Headline</label>
                  <Input
                    value={settings.home_testimonials_title ?? 'Client Feedback'}
                    onChange={e => handleChange('home_testimonials_title', e.target.value)}
                    placeholder="e.g. Client Feedback"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Badge Text</label>
                  <Input
                    value={settings.home_testimonials_badge ?? 'Verified Client Reviews'}
                    onChange={e => handleChange('home_testimonials_badge', e.target.value)}
                    placeholder="e.g. Verified Client Reviews"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Section Description</label>
                  <Input
                    value={settings.home_testimonials_desc ?? 'See what business owners say about working with me.'}
                    onChange={e => handleChange('home_testimonials_desc', e.target.value)}
                    placeholder="Section description..."
                  />
                </div>
              </div>
            </div>

            {/* Home FAQs Section */}
            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-4">
              <h4 className="font-bold text-base text-slate-900 flex items-center gap-2">
                <Sparkles size={16} className="text-emerald-600" />
                <span>3. Home FAQs Section</span>
              </h4>
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Section Headline</label>
                  <Input
                    value={settings.home_faqs_title ?? 'Frequently Asked Questions'}
                    onChange={e => handleChange('home_faqs_title', e.target.value)}
                    placeholder="e.g. Frequently Asked Questions"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Section Description</label>
                  <Input
                    value={settings.home_faqs_desc ?? "Got questions? I've got answers."}
                    onChange={e => handleChange('home_faqs_desc', e.target.value)}
                    placeholder="Section description..."
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating or Bottom Save Bar */}
      <div className="flex items-center justify-between bg-slate-900 text-white p-4 sm:p-5 rounded-2xl shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
            ✓
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold">Save All Page Headers</h4>
            <p className="text-xs text-slate-400">Save your changes to update the live website immediately.</p>
          </div>
        </div>

        <Button 
          onClick={() => handleSave()} 
          disabled={loading}
          size="lg"
          className={`font-bold transition-all px-6 shadow-md ${
            success 
              ? 'bg-green-600 hover:bg-green-700 text-white' 
              : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
          }`}
        >
          {loading ? (
            <span className="flex items-center gap-2"><RefreshCw size={17} className="animate-spin" /> Saving...</span>
          ) : success ? (
            <span className="flex items-center gap-2"><Check size={17} /> Saved Successfully!</span>
          ) : (
            <span className="flex items-center gap-2"><Save size={17} /> Save Changes</span>
          )}
        </Button>
      </div>
    </div>
  );
}
