import fs from 'fs';

let code = `import { useState, useEffect } from 'react';
import { apiFetch } from '../../lib/api';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { Textarea } from '@/src/components/ui/Textarea';
import { ImageUpload } from '@/src/components/ui/ImageUpload';

export default function AdminSettings() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    apiFetch('/api/settings').then(res => res.json()).then(setSettings);
  }, []);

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
        <h1 className="text-2xl font-bold text-slate-900">General Settings</h1>
        <p className="text-slate-500 mt-1">Manage global site settings like your site name, logo, and footer content.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 space-y-6">
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900 border-b pb-2">General / Branding</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Site Name</label>
                <Input 
                  value={settings.site_name || ''} 
                  onChange={(e) => handleChange('site_name', e.target.value)} 
                  placeholder="e.g. Mehedi Hasan"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Site Logo (Optional)</label>
                <ImageUpload value={settings.site_logo || ''} onChange={(url) => handleChange('site_logo', url)} />
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t">
            <h3 className="text-lg font-bold text-slate-900 border-b pb-2">Footer</h3>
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
              <label className="block text-sm font-medium text-slate-700 mb-1">Copyright Text</label>
              <Input 
                value={settings.footer_copyright || ''} 
                onChange={(e) => handleChange('footer_copyright', e.target.value)} 
                placeholder="© 2026 Md Mehedi Hasan. All rights reserved."
              />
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
`;

fs.writeFileSync('src/pages/admin/AdminSettings.tsx', code);
