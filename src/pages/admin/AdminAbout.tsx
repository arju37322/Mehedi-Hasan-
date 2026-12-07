import { useState, useEffect } from 'react';
import { apiFetch } from '../../lib/api';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { Textarea } from '@/src/components/ui/Textarea';
import { ImageUpload } from '@/src/components/ui/ImageUpload';
import { useSettings } from '@/src/context/SettingsContext';

export default function AdminAbout() {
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
      <div>
        <h1 className="text-2xl font-bold text-slate-900">About Page Settings</h1>
        <p className="text-slate-500 mt-1">Manage the content and details on your about page.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 space-y-6">
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900 border-b pb-2">About Section</h3>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">About Title</label>
              <Input 
                value={settings.about_title || ''} 
                onChange={(e) => handleChange('about_title', e.target.value)} 
                placeholder="About Mehedi Hasan"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">About Subtitle</label>
              <Input 
                value={settings.about_subtitle || ''} 
                onChange={(e) => handleChange('about_subtitle', e.target.value)} 
                placeholder="Facebook Ads & Conversion API Specialist"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">About Image</label>
              <ImageUpload value={settings.about_image || ''} onChange={(url) => handleChange('about_image', url)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">About Text (Paragraph 1)</label>
              <Textarea 
                value={settings.about_text || ''} 
                onChange={(e) => handleChange('about_text', e.target.value)} 
                rows={4}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">About Text (Paragraph 2)</label>
              <Textarea 
                value={settings.about_text_2 || ''} 
                onChange={(e) => handleChange('about_text_2', e.target.value)} 
                rows={4}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Core Competencies / Skills (Comma Separated)</label>
              <Textarea 
                value={settings.about_core_skills || ''} 
                onChange={(e) => handleChange('about_core_skills', e.target.value)} 
                placeholder="Facebook Ads Manager, Conversion API (CAPI), Meta Pixel, GTM Server-Side, Event Deduplication"
                rows={3}
              />
              <p className="text-xs text-slate-500 mt-1">Separate each skill with a comma (e.g. Facebook Ads, Conversion API, Meta Pixel)</p>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          {success ? <span className="text-green-600 font-medium text-sm">Saved successfully!</span> : <span />}
          <Button onClick={handleSave} disabled={loading}>
            {loading ? 'Saving...' : 'Save About Settings'}
          </Button>
        </div>
      </div>
    </div>
  );
}
