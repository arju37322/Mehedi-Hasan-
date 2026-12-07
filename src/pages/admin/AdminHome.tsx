import { useState, useEffect } from 'react';
import { apiFetch } from '../../lib/api';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { Textarea } from '@/src/components/ui/Textarea';
import { ImageUpload } from '@/src/components/ui/ImageUpload';
import { useSettings } from '@/src/context/SettingsContext';
import { Link } from 'react-router-dom';

export default function AdminHome() {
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
          <h1 className="text-2xl font-bold text-slate-900">Home Page Settings</h1>
          <p className="text-slate-500 mt-1">Manage the centered hero section, 3-line cycling headline, intro video, and CTA.</p>
        </div>
        <Link
          to="/admin/clients"
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-200 text-blue-800 rounded-xl font-semibold text-sm hover:bg-blue-100 transition-colors"
        >
          Manage Client Logos (Our Clients) →
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 space-y-6">
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900 border-b pb-2">Hero Section (Centered Typography)</h3>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Location Kicker Text (সাথে ব্লিংকিং ডট দেখাবে)
              </label>
              <Input 
                value={settings.hero_badge || ''} 
                onChange={(e) => handleChange('hero_badge', e.target.value)} 
                placeholder="Facebook Ads & Conversion API Specialist"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Headline Line 1</label>
                <Input 
                  value={settings.hero_line_1 || ''} 
                  onChange={(e) => handleChange('hero_line_1', e.target.value)} 
                  placeholder="Scale revenue"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Headline Line 2</label>
                <Input 
                  value={settings.hero_line_2 || ''} 
                  onChange={(e) => handleChange('hero_line_2', e.target.value)} 
                  placeholder="with smarter"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Line 3 Animated Words (কমা দিয়ে আলাদা করুন)
                </label>
                <Input 
                  value={settings.hero_cycling_words || ''} 
                  onChange={(e) => handleChange('hero_cycling_words', e.target.value)} 
                  placeholder="Facebook Ads, Conversion API, Meta Tracking, Ad Funnels"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Hero Description</label>
              <Textarea 
                value={settings.hero_description || ''} 
                onChange={(e) => handleChange('hero_description', e.target.value)} 
                rows={3}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                CTA Button Avatar Photo (Book a Free Consultation ও Header বাটনের ছোট গোল ছবি)
              </label>
              <ImageUpload
                value={settings.hero_image || ''}
                onChange={(url) => handleChange('hero_image', url)}
                buttonText="Upload Avatar Photo"
                helperText="খালিদ ফারহানের বাটনের মতো আপনার ছোট গোল প্রোফাইল ছবি।"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Primary Button Text</label>
                <Input value={settings.hero_cta_1_text || ''} onChange={(e) => handleChange('hero_cta_1_text', e.target.value)} placeholder="Book a Free Consultation" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Primary Button Link</label>
                <Input value={settings.hero_cta_1_link || ''} onChange={(e) => handleChange('hero_cta_1_link', e.target.value)} placeholder="/contact" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Secondary Button Text</label>
                <Input value={settings.hero_cta_2_text || ''} onChange={(e) => handleChange('hero_cta_2_text', e.target.value)} placeholder="View My Portfolio" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Secondary Button Link</label>
                <Input value={settings.hero_cta_2_link || ''} onChange={(e) => handleChange('hero_cta_2_link', e.target.value)} placeholder="/portfolio" />
              </div>
            </div>
          </div>

          {/* Intro Video Section Settings matching Screenshot 1 */}
          <div className="space-y-4 pt-4 border-t">
            <div className="flex items-center justify-between border-b pb-2">
              <h3 className="text-lg font-bold text-slate-900">Intro Video Section (Watch My Intro)</h3>
              <label className="inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={settings.intro_video_enabled !== 'false'} 
                  onChange={(e) => handleChange('intro_video_enabled', e.target.checked ? 'true' : 'false')}
                  className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 h-4 w-4"
                />
                <span className="ml-2 text-sm font-medium text-slate-700">Show on Home Page</span>
              </label>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Section Title</label>
                <Input 
                  value={settings.intro_video_title || ''} 
                  onChange={(e) => handleChange('intro_video_title', e.target.value)} 
                  placeholder="Watch My Intro"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Section Subtitle</label>
                <Input 
                  value={settings.intro_video_subtitle || ''} 
                  onChange={(e) => handleChange('intro_video_subtitle', e.target.value)} 
                  placeholder="Learn more about how I can help your business grow"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Video URL (YouTube, Vimeo, or MP4 link)</label>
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
              <label className="block text-sm font-medium text-slate-700 mb-1">Custom Video Thumbnail / Poster Image</label>
              <ImageUpload 
                value={settings.intro_video_poster || ''} 
                onChange={(url) => handleChange('intro_video_poster', url)} 
              />
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t">
            <h3 className="text-lg font-bold text-slate-900 border-b pb-2">Bottom CTA Section</h3>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">CTA Headline</label>
              <Input 
                value={settings.cta_headline || ''} 
                onChange={(e) => handleChange('cta_headline', e.target.value)} 
                placeholder="Ready to Grow Your Business..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">CTA Text</label>
              <Textarea 
                value={settings.cta_text || ''} 
                onChange={(e) => handleChange('cta_text', e.target.value)} 
                rows={2}
                placeholder="Let's discuss your goals..."
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">CTA Primary Button Text</label>
                <Input 
                  value={settings.cta_btn_1_text || ''} 
                  onChange={(e) => handleChange('cta_btn_1_text', e.target.value)} 
                  placeholder="Book a Free Consultation"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">CTA Primary Button Link</label>
                <Input 
                  value={settings.cta_btn_1_link || ''} 
                  onChange={(e) => handleChange('cta_btn_1_link', e.target.value)} 
                  placeholder="/contact"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">CTA Secondary Button Text</label>
                <Input 
                  value={settings.cta_btn_2_text || ''} 
                  onChange={(e) => handleChange('cta_btn_2_text', e.target.value)} 
                  placeholder="Send a Message"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">CTA Secondary Button Link</label>
                <Input 
                  value={settings.cta_btn_2_link || ''} 
                  onChange={(e) => handleChange('cta_btn_2_link', e.target.value)} 
                  placeholder="/contact"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          {success ? <span className="text-green-600 font-medium text-sm">Saved successfully!</span> : <span />}
          <Button onClick={handleSave} disabled={loading}>
            {loading ? 'Saving...' : 'Save Home Settings'}
          </Button>
        </div>
      </div>
    </div>
  );
}
