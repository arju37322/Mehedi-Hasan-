import { apiFetch } from '../../lib/api';
import React, { useEffect, useState, useRef } from 'react';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { Textarea } from '@/src/components/ui/Textarea';
import { ImageUpload } from '@/src/components/ui/ImageUpload';
import { Trash2, Edit2, Plus, X, GripVertical, ChevronUp, ChevronDown, Check, Save, ExternalLink, ImageIcon, Sparkles } from 'lucide-react';
import { Reorder } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useSettings } from '@/src/context/SettingsContext';

export default function AdminServices() {
  const { settings: globalSettings, updateSettings } = useSettings();
  const [services, setServices] = useState<any[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentService, setCurrentService] = useState<any>({});
  const [isSavingOrder, setIsSavingOrder] = useState(false);
  const [orderSavedSuccess, setOrderSavedSuccess] = useState(false);
  const [hasOrderChanges, setHasOrderChanges] = useState(false);
  const autoSaveTimerRef = useRef<any>(null);

  // Services page headline & description settings
  const [pageTitle, setPageTitle] = useState('');
  const [pageDesc, setPageDesc] = useState('');
  const [isSavingHeader, setIsSavingHeader] = useState(false);
  const [headerSaved, setHeaderSaved] = useState(false);

  useEffect(() => {
    if (globalSettings) {
      setPageTitle(globalSettings.services_title || 'Facebook Ads & Conversion API Services');
      setPageDesc(globalSettings.services_description || 'Focused Facebook Ads management and server-side Conversion API tracking built to capture every conversion and scale your ROAS.');
    }
  }, [globalSettings]);

  const handleSaveHeader = async () => {
    setIsSavingHeader(true);
    try {
      await apiFetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          services_title: pageTitle,
          services_description: pageDesc,
        }),
      });
      updateSettings({
        services_title: pageTitle,
        services_description: pageDesc,
      });
      setHeaderSaved(true);
      setTimeout(() => setHeaderSaved(false), 3000);
    } catch (err) {
      console.error('Failed to save header:', err);
    } finally {
      setIsSavingHeader(false);
    }
  };

  const fetchServices = () => {
    apiFetch('/api/admin/services')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setServices(data);
          setHasOrderChanges(false);
        }
      })
      .catch(console.error);
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const openEditModal = (service: any) => {
    const cloned = { ...service };
    // Ensure description has fallback from short_description if empty
    if (!cloned.description && cloned.short_description) {
      cloned.description = cloned.short_description;
    }
    setCurrentService(cloned);
    setIsEditing(true);
  };

  const openCreateModal = () => {
    setCurrentService({
      title: '',
      slug: '',
      description: '',
      short_description: '',
      image_url: '',
      benefits: '',
      active: 1,
      featured: 0,
      display_order: services.length + 1
    });
    setIsEditing(true);
  };

  const saveOrderToBackend = async (currentList: any[]) => {
    if (autoSaveTimerRef.current) clearTimeout(autoSaveTimerRef.current);
    setIsSavingOrder(true);
    setOrderSavedSuccess(false);
    try {
      const updated = currentList.map((item, index) => ({ id: item.id, display_order: index + 1 }));
      const res = await apiFetch('/api/admin/reorder/services', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: updated })
      });
      if (!res.ok) throw new Error('Failed to save service order');
      setServices(currentList.map((item, index) => ({ ...item, display_order: index + 1 })));
      setOrderSavedSuccess(true);
      setHasOrderChanges(false);
      setTimeout(() => setOrderSavedSuccess(false), 3000);
    } catch (err) {
      console.error('Failed to save service order:', err);
    } finally {
      setIsSavingOrder(false);
    }
  };

  const handleReorder = (newOrder: any[]) => {
    setServices(newOrder);
    setHasOrderChanges(true);
    setOrderSavedSuccess(false);

    if (autoSaveTimerRef.current) clearTimeout(autoSaveTimerRef.current);
    autoSaveTimerRef.current = setTimeout(() => {
      saveOrderToBackend(newOrder);
    }, 800);
  };

  const moveItem = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= services.length) return;

    const updated = [...services];
    const temp = updated[index];
    updated[index] = updated[targetIndex];
    updated[targetIndex] = temp;

    setServices(updated);
    setHasOrderChanges(true);
    setOrderSavedSuccess(false);

    if (autoSaveTimerRef.current) clearTimeout(autoSaveTimerRef.current);
    autoSaveTimerRef.current = setTimeout(() => {
      saveOrderToBackend(updated);
    }, 800);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = currentService.id ? 'PUT' : 'POST';
    const url = currentService.id ? `/api/admin/services/${currentService.id}` : '/api/admin/services';
    
    const desc = currentService.description || currentService.short_description || '';
    const payload = {
      ...currentService,
      description: desc,
      short_description: desc, // Keep in sync so any consumer gets the clean description
      slug: currentService.slug || currentService.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
    };

    await apiFetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    
    setIsEditing(false);
    setCurrentService({});
    fetchServices();
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this service?')) return;
    await apiFetch(`/api/admin/services/${id}`, { method: 'DELETE' });
    fetchServices();
  };

  if (isEditing) {
    return (
      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200 max-w-3xl mx-auto">
        <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              {currentService.id ? `Edit: ${currentService.title || 'Service'}` : 'Add New Service'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Add headline, description, and optional image so clients can easily understand your service.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {currentService.id && (
              <a 
                href={`/services/${currentService.slug || currentService.id}`} 
                target="_blank" 
                rel="noreferrer" 
                className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200 inline-flex items-center gap-1"
              >
                <span>View Live</span>
                <ExternalLink size={13} />
              </a>
            )}
            <Button variant="ghost" size="icon" onClick={() => setIsEditing(false)}><X size={20} /></Button>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold mb-1.5 text-slate-800">
              Service Headline / Title <span className="text-red-500">*</span>
            </label>
            <Input 
              required 
              placeholder="e.g. Meta Ads Management, Conversion Tracking & Pixel Setup"
              value={currentService.title || ''} 
              onChange={e => setCurrentService({
                ...currentService, 
                title: e.target.value, 
                slug: currentService.id 
                  ? (currentService.slug || e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-')) 
                  : e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-')
              })} 
            />
            <p className="text-xs text-slate-500 mt-1">This will be shown as the main heading of the service package.</p>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1.5 text-slate-800">
              Service Description <span className="text-red-500">*</span>
            </label>
            <Textarea 
              rows={5} 
              required 
              placeholder="Explain clearly in simple words what you do and how this service helps the client's business grow (e.g. Full-funnel campaign strategy, custom audience targeting, ROAS optimization, and weekly reporting)."
              value={currentService.description || currentService.short_description || ''} 
              onChange={e => setCurrentService({
                ...currentService, 
                description: e.target.value,
                short_description: e.target.value
              })} 
            />
            <p className="text-xs text-slate-500 mt-1">Write in normal, simple language so business owners easily understand your value.</p>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1.5 text-slate-800">
              Service Image / Banner (Optional)
            </label>
            <ImageUpload 
              value={currentService.image_url || ''} 
              onChange={url => setCurrentService({...currentService, image_url: url})} 
            />
            <p className="text-xs text-slate-500 mt-1">Upload a professional image or banner representing this service.</p>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1.5 text-slate-800">
              Key Highlights / Deliverables (Optional)
            </label>
            <Textarea 
              rows={2} 
              placeholder="e.g. Campaign Setup, Audience Research, Ad Copy & Creative Strategy, Pixel & Event Tracking (separated by comma or new line)"
              value={currentService.benefits || ''} 
              onChange={e => setCurrentService({...currentService, benefits: e.target.value})} 
            />
            <p className="text-xs text-slate-500 mt-1">Optional bullet highlights to show on cards.</p>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="checkbox" 
                id="active" 
                checked={currentService.active !== 0} 
                onChange={e => setCurrentService({...currentService, active: e.target.checked ? 1 : 0})} 
                className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 h-4 w-4"
              />
              <span className="text-sm font-medium text-slate-800">Active (Show on website)</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="checkbox" 
                id="featured" 
                checked={Boolean(currentService.featured)} 
                onChange={e => setCurrentService({...currentService, featured: e.target.checked ? 1 : 0})} 
                className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 h-4 w-4"
              />
              <span className="text-sm font-medium text-slate-800">Featured Service</span>
            </label>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => setIsEditing(false)}>
              Cancel
            </Button>
            <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6">
              Save Service
            </Button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Manage Services</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Add or edit services with a simple headline, description, and optional image.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button 
            variant="outline" 
            onClick={() => saveOrderToBackend(services)} 
            disabled={isSavingOrder}
            className={`transition-all ${orderSavedSuccess ? 'border-green-500 text-green-700 bg-green-50' : hasOrderChanges ? 'border-blue-500 text-blue-600 bg-blue-50 font-semibold' : ''}`}
          >
            {isSavingOrder ? (
              'Saving Order...'
            ) : orderSavedSuccess ? (
              <><Check size={16} className="mr-1.5 text-green-600" /> Order Saved!</>
            ) : (
              <><Save size={16} className="mr-1.5" /> Save Order</>
            )}
          </Button>
          <Button onClick={openCreateModal} className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold">
            <Plus size={18} className="mr-2" />Add Service
          </Button>
        </div>
      </div>

      {/* Services Page Headline & Description Quick-Edit Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-2xs">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-3.5 border-b border-slate-100">
          <div>
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <Sparkles size={16} className="text-emerald-600" />
              <span>Services Page Headline & Description (সার্ভিস পেজের হেডলাইন ও বিবরণ)</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              /services পেজের একদম উপরে যে হেডলাইন ও ডেসক্রিপশন থাকে তা এখান থেকে সরাসরি এডিট করুন।
            </p>
          </div>
          <div className="flex items-center gap-2 self-end sm:self-auto">
            <Link 
              to="/admin/page-headers" 
              className="text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors inline-flex items-center gap-1"
            >
              <span>All Headers</span>
              <ExternalLink size={12} />
            </Link>
            <Button 
              size="sm" 
              onClick={handleSaveHeader} 
              disabled={isSavingHeader}
              className={`font-semibold text-xs px-4 transition-all ${
                headerSaved 
                  ? 'bg-green-600 hover:bg-green-700 text-white' 
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white'
              }`}
            >
              {isSavingHeader ? (
                'Saving...'
              ) : headerSaved ? (
                <span className="flex items-center gap-1"><Check size={14} /> Saved!</span>
              ) : (
                <span className="flex items-center gap-1"><Save size={14} /> Save Headline</span>
              )}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Page Headline <span className="text-emerald-600">(মেইন হেডলাইন)</span>
            </label>
            <Input 
              value={pageTitle} 
              onChange={e => setPageTitle(e.target.value)} 
              placeholder="e.g. Digital Marketing & Tracking Services" 
              className="text-sm font-medium"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Page Short Description <span className="text-emerald-600">(ছোট বিবরণ)</span>
            </label>
            <Input 
              value={pageDesc} 
              onChange={e => setPageDesc(e.target.value)} 
              placeholder="e.g. Simple, transparent, results-driven solutions..." 
              className="text-sm"
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <Reorder.Group axis="y" values={services} onReorder={handleReorder} className="divide-y divide-slate-200">
          {services.map((service, index) => (
            <Reorder.Item 
              key={service.id} 
              value={service} 
              className="p-4 flex items-center justify-between hover:bg-slate-50 bg-white cursor-grab active:cursor-grabbing transition-colors"
            >
              <div className="flex items-center gap-3 md:gap-4 flex-1 min-w-0 pr-4">
                <div className="text-slate-400 hover:text-slate-600 cursor-grab active:cursor-grabbing p-1">
                  <GripVertical size={20} />
                </div>
                {service.image_url ? (
                  <div className="w-12 h-12 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
                    <img src={service.image_url} alt={service.title} className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-xs font-bold text-emerald-800 shrink-0">
                    {index + 1}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-slate-900 truncate">{service.title}</h3>
                    {service.active === 0 && (
                      <span className="text-[11px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-medium">Inactive</span>
                    )}
                    {service.featured === 1 && (
                      <span className="text-[11px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-medium">Featured</span>
                    )}
                  </div>
                  <p className="text-sm text-slate-500 line-clamp-1">{service.description || service.short_description}</p>
                </div>
              </div>

              <div className="flex items-center space-x-1 sm:space-x-2 shrink-0">
                <div className="flex flex-col border border-slate-200 rounded-lg overflow-hidden mr-1">
                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={(e) => { e.stopPropagation(); moveItem(index, 'up'); }}
                    className="p-1 hover:bg-slate-100 disabled:opacity-30 disabled:hover:bg-transparent text-slate-600"
                    title="Move Up"
                  >
                    <ChevronUp size={14} />
                  </button>
                  <button
                    type="button"
                    disabled={index === services.length - 1}
                    onClick={(e) => { e.stopPropagation(); moveItem(index, 'down'); }}
                    className="p-1 hover:bg-slate-100 disabled:opacity-30 disabled:hover:bg-transparent text-slate-600 border-t border-slate-100"
                    title="Move Down"
                  >
                    <ChevronDown size={14} />
                  </button>
                </div>

                <Button variant="outline" size="icon" onClick={() => openEditModal(service)} title="Edit Service">
                  <Edit2 size={16} />
                </Button>
                <Button variant="danger" size="icon" onClick={() => handleDelete(service.id)} title="Delete Service">
                  <Trash2 size={16} />
                </Button>
              </div>
            </Reorder.Item>
          ))}
        </Reorder.Group>
        {services.length === 0 && (
          <div className="p-8 text-slate-500 text-center">
            No services found. Click "Add Service" above to create one.
          </div>
        )}
      </div>
    </div>
  );
}
