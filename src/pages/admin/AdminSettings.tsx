import { useState, useEffect } from 'react';
import { apiFetch } from '../../lib/api';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { Textarea } from '@/src/components/ui/Textarea';
import { ImageUpload } from '@/src/components/ui/ImageUpload';
import { useSettings } from '@/src/context/SettingsContext';
import { BrandMark } from '@/src/components/common/BrandMark';
import { Link } from 'react-router-dom';
import { Type, ArrowRight } from 'lucide-react';

export default function AdminSettings() {
  const { settings: globalSettings, updateSettings } = useSettings();
  const [settings, setSettings] = useState<Record<string, string>>(globalSettings);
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

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Header & Footer Settings</h1>
          <p className="text-slate-500 mt-1">Manage global website settings including header branding, logo, navigation, and footer content.</p>
        </div>
        <Link
          to="/admin/page-headers"
          className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl font-semibold text-sm hover:bg-emerald-100 transition-colors shadow-2xs"
        >
          <Type size={16} className="text-emerald-600" />
          <span>Edit Page Headlines & Titles (হেডলাইন)</span>
          <ArrowRight size={14} />
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 space-y-8">
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900 border-b pb-2">Header & Footer Branding</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Site Name / Primary Brand</label>
                <Input 
                  value={settings.site_name || ''} 
                  onChange={(e) => handleChange('site_name', e.target.value)} 
                  placeholder="e.g. Mehedi Hasan"
                />
                <p className="text-xs text-slate-400 mt-1">Displayed alongside your logo in both the Header and Footer.</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Brand Logo (Header & Footer)</label>
                <ImageUpload
                  value={settings.site_logo || ''}
                  onChange={(url) => handleChange('site_logo', url)}
                  autoStripBackground={true}
                  buttonText="Upload Brand Logo"
                  helperText="যেকোনো লোগো আপলোড করুন—সলিড ব্যাকগ্রাউন্ড স্বয়ংক্রিয়ভাবে রিমুভ হয়ে হেডার ও ফুটারের রঙের সাথে ম্যাচ হয়ে যাবে।"
                />
              </div>
            </div>

            {/* Live Header & Footer Brand Preview */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl border border-slate-200 bg-white flex flex-col gap-2">
                <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Header Live Preview</span>
                <BrandMark brandName={settings.site_name || 'Mehedi Hasan'} logoUrl={settings.site_logo} variant="header" />
              </div>
              <div className="p-4 rounded-xl border border-[#2e4f8c] bg-[#0e1f4a] flex flex-col gap-2">
                <span className="text-[11px] uppercase tracking-wider text-[#a9bddd] font-semibold">Footer Live Preview</span>
                <BrandMark brandName={settings.site_name || 'Mehedi Hasan'} logoUrl={settings.site_logo} variant="footer" />
              </div>
            </div>

            {/* Header WhatsApp Button Settings */}
            <div className="mt-6 p-4 sm:p-5 bg-emerald-50/70 border border-emerald-200/80 rounded-2xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-emerald-200/60 mb-4">
                <div>
                  <h4 className="text-base font-bold text-emerald-950 flex items-center gap-2">
                    <span>Header WhatsApp Button</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-200/70 text-emerald-800 font-semibold">
                      {(settings.header_whatsapp_enabled ?? 'true') === 'false' ? 'Disabled' : 'Enabled'}
                    </span>
                  </h4>
                  <p className="text-xs text-emerald-800/80 mt-0.5">
                    হেডারে থাকা WhatsApp বাটনটি চালু/বন্ধ রাখা, বাটনের লেখা ও সরাসরি WhatsApp লিঙ্ক পরিবর্তন করুন।
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={(settings.header_whatsapp_enabled ?? 'true') !== 'false'}
                    onChange={(e) => handleChange('header_whatsapp_enabled', e.target.checked ? 'true' : 'false')}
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
                      placeholder="Chat on WhatsApp"
                    />
                    <p className="text-[11px] text-emerald-700/80 mt-1">
                      ডিফল্ট: <strong>Chat on WhatsApp</strong> (মোবাইলে স্ক্রিন অনুযায়ী সংক্ষিপ্ত থাকবে)
                    </p>
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-semibold text-emerald-950 mb-1">
                      Custom WhatsApp Link or Number (ঐচ্ছিক কাস্টম লিঙ্ক)
                    </label>
                    <Input
                      value={settings.header_whatsapp_url || ''}
                      onChange={(e) => handleChange('header_whatsapp_url', e.target.value)}
                      placeholder="https://wa.me/8801895424172 or 8801895424172"
                    />
                    <p className="text-[11px] text-emerald-700/80 mt-1">
                      খালি রাখলে স্বয়ংক্রিয়ভাবে আপনার কন্টাক্ট নম্বর ({settings.contact_phone || '+8801895424172'}) ব্যবহৃত হবে।
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t">
            <h3 className="text-lg font-bold text-slate-900 border-b pb-2">Location & Response Info (Screenshot 2)</h3>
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
            <h3 className="text-lg font-bold text-slate-900 border-b pb-2">Footer Settings</h3>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Footer About Text</label>
              <Textarea 
                value={settings.footer_about || ''} 
                onChange={(e) => handleChange('footer_about', e.target.value)} 
                rows={3}
                placeholder="Digital Marketer & Meta Ads Tracking Specialist helping businesses grow with data-driven strategies."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Copyright Notice</label>
              <Input 
                value={settings.footer_copyright || ''} 
                onChange={(e) => handleChange('footer_copyright', e.target.value)} 
                placeholder="© 2026 Md Mehedi Hasan. All rights reserved."
              />
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t">
            <div>
              <h3 className="text-lg font-bold text-slate-900 border-b pb-2">Contact Page Display Format (কন্টাক্ট পেজের প্রদর্শন ফরম্যাট)</h3>
              <p className="text-sm text-slate-500 mt-1">
                এখানে আপনি নির্ধারণ করতে পারবেন কন্টাক্ট পেজে (ফর্মের পাশে) ইমেইল এবং হোয়াটসঅ্যাপ কিভাবে দেখাবে: শর্ট লেবেল (যেমন শুধু "Email" বা "WhatsApp") নাকি সম্পূর্ণ ঠিকানা/নম্বর। <em>(ফুটার সবসময় পরিচ্ছন্ন রাখতে ফুটারে স্থায়ীভাবে শুধু "Email" ও "WhatsApp" রাখা হয়েছে)</em>।
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
              {/* Email Display Mode */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <label className="block text-sm font-bold text-slate-900 mb-2">
                  Contact Page Email Mode (কন্টাক্ট পেজে ইমেইল)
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
                <p className="text-xs text-slate-500">
                  বর্তমান আউটপুট: <span className="font-semibold text-blue-600 break-all">{settings.contact_email_display === 'full' ? (settings.contact_email || 'mehedihasanofficial.mkt@gmail.com') : 'Email'}</span>
                </p>
              </div>

              {/* Phone / WhatsApp Display Mode */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <label className="block text-sm font-bold text-slate-900 mb-2">
                  Contact Page WhatsApp Mode (কন্টাক্ট পেজে হোয়াটসঅ্যাপ)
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
                <p className="text-xs text-slate-500">
                  বর্তমান আউটপুট: <span className="font-semibold text-emerald-600 break-all">{settings.contact_phone_display === 'full' ? (settings.contact_phone || '+8801895424172') : 'WhatsApp'}</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          {success ? <span className="text-green-600 font-medium text-sm">Settings saved successfully!</span> : <span />}
          <Button onClick={handleSave} disabled={loading}>
            {loading ? 'Saving...' : 'Save Settings'}
          </Button>
        </div>
      </div>
    </div>
  );
}
