import { apiFetch } from '../../lib/api';
import React, { useEffect, useState } from 'react';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { Textarea } from '@/src/components/ui/Textarea';
import { ImageUpload } from '@/src/components/ui/ImageUpload';
import { Trash2, Edit2, Plus, X, GripVertical } from 'lucide-react';
import { Reorder } from 'framer-motion';

export default function AdminServices() {
  const [services, setServices] = useState<any[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentService, setCurrentService] = useState<any>({});

  const fetchServices = () => apiFetch('/api/admin/services').then(res => res.json()).then(data => { if(Array.isArray(data)) setServices(data); }).catch(console.error);

  useEffect(() => {
    fetchServices();
  }, []);

  const handleReorder = async (newOrder: any[]) => {
    setServices(newOrder);
    const updated = newOrder.map((item, index) => ({ id: item.id, display_order: index }));
    await apiFetch('/api/admin/reorder/services', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: updated })
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = currentService.id ? 'PUT' : 'POST';
    const url = currentService.id ? `/api/admin/services/${currentService.id}` : '/api/admin/services';
    
    await apiFetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(currentService)
    });
    
    setIsEditing(false);
    setCurrentService({});
    fetchServices();
  };

  const handleDelete = async (id: number) => {
    await apiFetch(`/api/admin/services/${id}`, { method: 'DELETE' });
    fetchServices();
  };

  if (isEditing) {
    return (
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 max-w-3xl mx-auto h-[80vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6 sticky top-0 bg-white z-10 py-2 border-b border-slate-100">
          <h2 className="text-xl font-bold">{currentService.id ? 'Edit Service' : 'Add Service'}</h2>
          <Button variant="ghost" size="icon" onClick={() => setIsEditing(false)}><X size={20} /></Button>
        </div>
        <form onSubmit={handleSave} className="space-y-6">
          <div><label className="block text-sm font-medium mb-1">Title</label><Input required value={currentService.title || ''} onChange={e => setCurrentService({...currentService, title: e.target.value, slug: e.target.value.toLowerCase().replace(/ /g, '-')})} /></div>
          <div><label className="block text-sm font-medium mb-1">Short Description</label><Textarea rows={2} required value={currentService.short_description || ''} onChange={e => setCurrentService({...currentService, short_description: e.target.value})} /></div>
          <div><label className="block text-sm font-medium mb-1">Full Description</label><Textarea rows={5} value={currentService.description || ''} onChange={e => setCurrentService({...currentService, description: e.target.value})} /></div>
          <div><label className="block text-sm font-medium mb-1">Benefits (Comma separated)</label><Textarea rows={3} value={currentService.benefits || ''} onChange={e => setCurrentService({...currentService, benefits: e.target.value})} /></div>
          <div><label className="block text-sm font-medium mb-1">Icon/Image</label><ImageUpload value={currentService.image_url || ''} onChange={url => setCurrentService({...currentService, image_url: url})} /></div>
          <div className="flex items-center gap-2 mt-4">
            <input type="checkbox" id="active" checked={currentService.active !== 0} onChange={e => setCurrentService({...currentService, active: e.target.checked ? 1 : 0})} />
            <label htmlFor="active">Active</label>
          </div>
          <div className="sticky bottom-0 bg-white py-4 border-t border-slate-200 flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setIsEditing(false)}>Cancel</Button>
            <Button type="submit">Save Service</Button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Manage Services</h1>
        <Button onClick={() => { setCurrentService({}); setIsEditing(true); }}><Plus size={18} className="mr-2" />Add Service</Button>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <Reorder.Group axis="y" values={services} onReorder={handleReorder} className="divide-y divide-slate-200">
          {services.map(service => (
            <Reorder.Item key={service.id} value={service} className="p-4 flex items-center justify-between hover:bg-slate-50 bg-white cursor-grab active:cursor-grabbing">
              <div className="flex items-center gap-4">
                <GripVertical size={20} className="text-slate-400" />
                <div>
                  <h3 className="font-bold text-slate-900">{service.title}</h3>
                  <p className="text-sm text-slate-500">{service.short_description}</p>
                </div>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="icon" onClick={() => { setCurrentService(service); setIsEditing(true); }}><Edit2 size={16} /></Button>
                <Button variant="danger" size="icon" onClick={() => handleDelete(service.id)}><Trash2 size={16} /></Button>
              </div>
            </Reorder.Item>
          ))}
        </Reorder.Group>
        {services.length === 0 && <div className="p-6 text-slate-500 text-center">No services found. Add one above.</div>}
      </div>
    </div>
  );
}
