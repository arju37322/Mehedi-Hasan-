import { apiFetch } from '../../lib/api';
import React, { useEffect, useState, useRef } from 'react';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { Textarea } from '@/src/components/ui/Textarea';
import { ImageUpload } from '@/src/components/ui/ImageUpload';
import { SectionEditor } from '@/src/components/ui/SectionEditor';
import { Trash2, Edit2, Plus, X, GripVertical, ChevronUp, ChevronDown, Check, Save, Sparkles, ExternalLink } from 'lucide-react';
import { Reorder } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useSettings } from '@/src/context/SettingsContext';

function GalleryEditor({ items, onChange }: any) {
  const handleAdd = () => onChange([...(items || []), '']);
  const handleRemove = (index: number) => {
    const newItems = [...items];
    newItems.splice(index, 1);
    onChange(newItems);
  };
  const handleChange = (index: number, val: string) => {
    const newItems = [...items];
    newItems[index] = val;
    onChange(newItems);
  };
  return (
    <div className="space-y-4">
      {(items || []).map((url: string, i: number) => (
        <div key={i} className="flex gap-4 items-start p-4 bg-slate-50 border border-slate-200 rounded-lg">
          <div className="flex-1">
            <ImageUpload value={url} onChange={newUrl => handleChange(i, newUrl)} />
          </div>
          <Button type="button" variant="ghost" size="icon" className="text-red-500" onClick={() => handleRemove(i)}><Trash2 size={16} /></Button>
        </div>
      ))}
      <Button type="button" variant="outline" size="sm" onClick={handleAdd}><Plus size={16} className="mr-2" /> Add Image</Button>
    </div>
  );
}

function ArrayEditor({ items, onChange, titleLabel, descLabel }: any) {
  const handleAdd = () => onChange([...(items || []), { title: '', description: '' }]);
  const handleRemove = (index: number) => {
    const newItems = [...items];
    newItems.splice(index, 1);
    onChange(newItems);
  };
  const handleChange = (index: number, field: string, val: string) => {
    const newItems = [...items];
    newItems[index][field] = val;
    onChange(newItems);
  };
  return (
    <div className="space-y-4">
      {(items || []).map((item: any, i: number) => (
        <div key={i} className="flex gap-4 items-start p-4 bg-slate-50 border border-slate-200 rounded-lg">
          <div className="flex-1 space-y-3">
            <Input placeholder={titleLabel} value={item.title || ''} onChange={e => handleChange(i, 'title', e.target.value)} />
            <Textarea placeholder={descLabel} value={item.description || ''} onChange={e => handleChange(i, 'description', e.target.value)} rows={2} />
          </div>
          <Button type="button" variant="ghost" size="icon" className="text-red-500" onClick={() => handleRemove(i)}><Trash2 size={16} /></Button>
        </div>
      ))}
      <Button type="button" variant="outline" size="sm" onClick={handleAdd}><Plus size={16} className="mr-2" /> Add Item</Button>
    </div>
  );
}

export default function AdminPortfolio() {
  const { settings: globalSettings, updateSettings } = useSettings();
  const [portfolio, setPortfolio] = useState<any[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentProject, setCurrentProject] = useState<any>({});
  const [isSavingOrder, setIsSavingOrder] = useState(false);
  const [orderSavedSuccess, setOrderSavedSuccess] = useState(false);
  const [hasOrderChanges, setHasOrderChanges] = useState(false);
  const autoSaveTimerRef = useRef<any>(null);

  // Portfolio page headline & description settings
  const [pageTitle, setPageTitle] = useState('');
  const [pageDesc, setPageDesc] = useState('');
  const [isSavingHeader, setIsSavingHeader] = useState(false);
  const [headerSaved, setHeaderSaved] = useState(false);

  useEffect(() => {
    if (globalSettings) {
      setPageTitle(globalSettings.portfolio_title || 'Proven Results');
      setPageDesc(globalSettings.portfolio_description || "Explore how I've helped businesses achieve exceptional growth through data-driven advertising and tracking.");
    }
  }, [globalSettings]);

  const handleSaveHeader = async () => {
    setIsSavingHeader(true);
    try {
      await apiFetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          portfolio_title: pageTitle,
          portfolio_description: pageDesc,
        }),
      });
      updateSettings({
        portfolio_title: pageTitle,
        portfolio_description: pageDesc,
      });
      setHeaderSaved(true);
      setTimeout(() => setHeaderSaved(false), 3000);
    } catch (err) {
      console.error('Failed to save portfolio header:', err);
    } finally {
      setIsSavingHeader(false);
    }
  };

  const safeParse = (str: any) => {
    if (typeof str !== 'string') return str || [];
    try { return JSON.parse(str); } catch (e) { return []; }
  };

  const fetchPortfolio = () => apiFetch('/api/admin/portfolio').then(res => res.json()).then(data => {
    if(Array.isArray(data)) {
      const parsedData = data.map(d => ({
        ...d,
        scope_of_work: safeParse(d.scope_of_work),
        approach: safeParse(d.approach),
        why_work_with_me: safeParse(d.why_work_with_me),
        custom_sections: safeParse(d.custom_sections),
        gallery: safeParse(d.gallery),
      }));
      setPortfolio(parsedData);
      setHasOrderChanges(false);
    }
  }).catch(e => console.error("Error fetching portfolio:", e));

  useEffect(() => {
    fetchPortfolio();
  }, []);

  const saveOrderToBackend = async (currentList: any[]) => {
    if (autoSaveTimerRef.current) clearTimeout(autoSaveTimerRef.current);
    setIsSavingOrder(true);
    setOrderSavedSuccess(false);
    try {
      const updated = currentList.map((item, index) => ({ id: item.id, display_order: index + 1 }));
      const res = await apiFetch('/api/admin/reorder/portfolio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: updated })
      });
      if (!res.ok) throw new Error('Failed to save portfolio order');
      setPortfolio(currentList.map((item, index) => ({ ...item, display_order: index + 1 })));
      setOrderSavedSuccess(true);
      setHasOrderChanges(false);
      setTimeout(() => setOrderSavedSuccess(false), 3000);
    } catch (err) {
      console.error('Failed to save portfolio order:', err);
    } finally {
      setIsSavingOrder(false);
    }
  };

  const handleReorder = (newOrder: any[]) => {
    setPortfolio(newOrder);
    setHasOrderChanges(true);
    setOrderSavedSuccess(false);

    if (autoSaveTimerRef.current) clearTimeout(autoSaveTimerRef.current);
    autoSaveTimerRef.current = setTimeout(() => {
      saveOrderToBackend(newOrder);
    }, 800);
  };

  const moveItem = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= portfolio.length) return;

    const updated = [...portfolio];
    const temp = updated[index];
    updated[index] = updated[targetIndex];
    updated[targetIndex] = temp;

    setPortfolio(updated);
    setHasOrderChanges(true);
    setOrderSavedSuccess(false);

    if (autoSaveTimerRef.current) clearTimeout(autoSaveTimerRef.current);
    autoSaveTimerRef.current = setTimeout(() => {
      saveOrderToBackend(updated);
    }, 800);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = currentProject.id ? 'PUT' : 'POST';
    const url = currentProject.id ? `/api/admin/portfolio/${currentProject.id}` : '/api/admin/portfolio';
    
    await apiFetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(currentProject)
    });
    
    setIsEditing(false);
    setCurrentProject({});
    fetchPortfolio();
  };

  const handleDelete = async (id: number) => {
    await apiFetch(`/api/admin/portfolio/${id}`, { method: 'DELETE' });
    fetchPortfolio();
  };

  if (isEditing) {
    return (
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 max-w-4xl mx-auto h-[80vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6 sticky top-0 bg-white z-10 py-2 border-b border-slate-100">
          <h2 className="text-xl font-bold">{currentProject.id ? 'Edit Case Study' : 'Add Case Study'}</h2>
          <Button variant="ghost" size="icon" onClick={() => setIsEditing(false)}><X size={20} /></Button>
        </div>
        <form onSubmit={handleSave} className="space-y-8">
          
          <div className="space-y-4">
            <h3 className="text-lg font-bold border-b pb-2">Header & Meta</h3>
            <div><label className="block text-sm font-medium mb-1">Title</label><Input required value={currentProject.title || ''} onChange={e => setCurrentProject({...currentProject, title: e.target.value, slug: e.target.value.toLowerCase().replace(/ /g, '-')})} /></div>
            <div><label className="block text-sm font-medium mb-1">Subtitle</label><Input value={currentProject.subtitle || ''} onChange={e => setCurrentProject({...currentProject, subtitle: e.target.value})} /></div>
            
            <div className="grid grid-cols-3 gap-4">
              <div><label className="block text-sm font-medium mb-1">Client (Project)</label><Input value={currentProject.client || ''} onChange={e => setCurrentProject({...currentProject, client: e.target.value})} /></div>
              <div><label className="block text-sm font-medium mb-1">Industry</label><Input value={currentProject.industry || ''} onChange={e => setCurrentProject({...currentProject, industry: e.target.value})} /></div>
              <div><label className="block text-sm font-medium mb-1">Category (Service)</label><Input value={currentProject.category || ''} onChange={e => setCurrentProject({...currentProject, category: e.target.value})} /></div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Card Thumbnail & Cover Image</label>
              <ImageUpload value={currentProject.thumbnail || ''} onChange={url => setCurrentProject({...currentProject, thumbnail: url})} />
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-200">
            <h3 className="text-lg font-bold border-b pb-2">Project Objective</h3>
            <div><Textarea rows={3} value={currentProject.objective || ''} onChange={e => setCurrentProject({...currentProject, objective: e.target.value})} /></div>
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-200">
            <h3 className="text-lg font-bold border-b pb-2">Scope of Work</h3>
            <ArrayEditor items={currentProject.scope_of_work} onChange={(v:any) => setCurrentProject({...currentProject, scope_of_work: v})} titleLabel="Scope Item Title" descLabel="Scope Item Description" />
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-200">
            <h3 className="text-lg font-bold border-b pb-2">Image Gallery</h3>
            <p className="text-sm text-slate-500 mb-4">Add multiple images to show off your case study.</p>
            <GalleryEditor items={currentProject.gallery} onChange={(v:any) => setCurrentProject({...currentProject, gallery: v})} />
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-200">
            <h3 className="text-lg font-bold border-b pb-2">Case Study Sections</h3>
            <p className="text-sm text-slate-500 mb-4">Add sections like "Before CAPI & Pixel Fix", "Campaign Strategy", or "After Optimization Results".</p>
            <SectionEditor items={currentProject.custom_sections} onChange={(v:any) => setCurrentProject({...currentProject, custom_sections: v})} />
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-200">
            <h3 className="text-lg font-bold border-b pb-2">My Approach</h3>
            <ArrayEditor items={currentProject.approach} onChange={(v:any) => setCurrentProject({...currentProject, approach: v})} titleLabel="Step Title (e.g. Research)" descLabel="Description" />
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-200">
            <h3 className="text-lg font-bold border-b pb-2">Why Work With Me</h3>
            <ArrayEditor items={currentProject.why_work_with_me} onChange={(v:any) => setCurrentProject({...currentProject, why_work_with_me: v})} titleLabel="Reason (e.g. Goal Focused)" descLabel="Description" />
          </div>

          <div className="sticky bottom-0 bg-white py-4 border-t border-slate-200 flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setIsEditing(false)}>Cancel</Button>
            <Button type="submit">Save Case Study</Button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Manage Case Studies</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Drag items or use the arrows to reorder. Changes save automatically or via the Save Order button.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button 
            variant="outline" 
            onClick={() => saveOrderToBackend(portfolio)} 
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
          <Button onClick={() => { setCurrentProject({}); setIsEditing(true); }}>
            <Plus size={18} className="mr-2" />Add Case Study
          </Button>
        </div>
      </div>

      {/* Portfolio Page Headline & Description Quick-Edit Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-2xs">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-3.5 border-b border-slate-100">
          <div>
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <Sparkles size={16} className="text-emerald-600" />
              <span>Portfolio Page Headline & Description (পোর্টফোলিও পেজের হেডলাইন ও বিবরণ)</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              /portfolio পেজের সবার উপরে প্রদর্শিত মেইন হেডলাইন ও বিবরণ সরাসরি এখান থেকে এডিট করুন।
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
              placeholder="e.g. Proven Results বা কাজের ফলাফল" 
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
              placeholder="e.g. Explore how I've helped businesses..." 
              className="text-sm"
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <Reorder.Group axis="y" values={portfolio} onReorder={handleReorder} className="divide-y divide-slate-200">
          {portfolio.map((project, index) => (
            <Reorder.Item 
              key={project.id} 
              value={project} 
              className="p-4 flex items-center justify-between hover:bg-slate-50 bg-white cursor-grab active:cursor-grabbing transition-colors"
            >
              <div className="flex items-center gap-3 md:gap-4 flex-1 min-w-0 pr-4">
                <div className="text-slate-400 hover:text-slate-600 cursor-grab active:cursor-grabbing p-1">
                  <GripVertical size={20} />
                </div>
                <div className="w-7 h-7 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-600 shrink-0">
                  {index + 1}
                </div>
                {project.thumbnail ? (
                  <img src={project.thumbnail} className="w-16 h-12 object-cover rounded-md shrink-0" alt="" />
                ) : (
                  <div className="w-16 h-12 bg-slate-200 rounded-md shrink-0" />
                )}
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-slate-900 truncate">{project.title}</h3>
                  <p className="text-sm text-slate-500 truncate">{project.category} • {project.client}</p>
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
                    disabled={index === portfolio.length - 1}
                    onClick={(e) => { e.stopPropagation(); moveItem(index, 'down'); }}
                    className="p-1 hover:bg-slate-100 disabled:opacity-30 disabled:hover:bg-transparent text-slate-600 border-t border-slate-100"
                    title="Move Down"
                  >
                    <ChevronDown size={14} />
                  </button>
                </div>

                <Button variant="outline" size="icon" onClick={() => { setCurrentProject(project); setIsEditing(true); }} title="Edit Case Study">
                  <Edit2 size={16} />
                </Button>
                <Button variant="danger" size="icon" onClick={() => handleDelete(project.id)} title="Delete Case Study">
                  <Trash2 size={16} />
                </Button>
              </div>
            </Reorder.Item>
          ))}
        </Reorder.Group>
        {portfolio.length === 0 && <div className="p-8 text-slate-500 text-center">No projects found. Add one above.</div>}
      </div>
    </div>
  );
}
