import { apiFetch } from '../../lib/api';
import React, { useEffect, useState, useRef } from 'react';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { Textarea } from '@/src/components/ui/Textarea';
import { ImageUpload } from '@/src/components/ui/ImageUpload';
import { Trash2, Edit2, Plus, X, GripVertical, ChevronUp, ChevronDown, Check, Save, Star, Image as ImageIcon, Eye, CheckCircle } from 'lucide-react';
import { Reorder } from 'framer-motion';
import { FeedbackScreenshotModal } from '@/src/components/common/FeedbackScreenshotModal';

export default function AdminTestimonials() {
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState<any>({});
  const [isSavingOrder, setIsSavingOrder] = useState(false);
  const [orderSavedSuccess, setOrderSavedSuccess] = useState(false);
  const [hasOrderChanges, setHasOrderChanges] = useState(false);
  const [previewScreenshot, setPreviewScreenshot] = useState<any | null>(null);
  const autoSaveTimerRef = useRef<any>(null);

  const fetchTestimonials = () => {
    apiFetch('/api/admin/testimonials')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setTestimonials(data);
          setHasOrderChanges(false);
        }
      })
      .catch(console.error);
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const saveOrderToBackend = async (currentList: any[]) => {
    if (autoSaveTimerRef.current) clearTimeout(autoSaveTimerRef.current);
    setIsSavingOrder(true);
    setOrderSavedSuccess(false);
    try {
      const updated = currentList.map((item, index) => ({ id: item.id, display_order: index + 1 }));
      const res = await apiFetch('/api/admin/reorder/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: updated })
      });
      if (!res.ok) throw new Error('Failed to save testimonials order');
      setTestimonials(currentList.map((item, index) => ({ ...item, display_order: index + 1 })));
      setOrderSavedSuccess(true);
      setHasOrderChanges(false);
      setTimeout(() => setOrderSavedSuccess(false), 3000);
    } catch (err) {
      console.error('Failed to save testimonials order:', err);
    } finally {
      setIsSavingOrder(false);
    }
  };

  const handleReorder = (newOrder: any[]) => {
    setTestimonials(newOrder);
    setHasOrderChanges(true);
    setOrderSavedSuccess(false);

    if (autoSaveTimerRef.current) clearTimeout(autoSaveTimerRef.current);
    autoSaveTimerRef.current = setTimeout(() => {
      saveOrderToBackend(newOrder);
    }, 800);
  };

  const moveItem = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= testimonials.length) return;

    const updated = [...testimonials];
    const temp = updated[index];
    updated[index] = updated[targetIndex];
    updated[targetIndex] = temp;

    setTestimonials(updated);
    setHasOrderChanges(true);
    setOrderSavedSuccess(false);

    if (autoSaveTimerRef.current) clearTimeout(autoSaveTimerRef.current);
    autoSaveTimerRef.current = setTimeout(() => {
      saveOrderToBackend(updated);
    }, 800);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = currentTestimonial.id ? 'PUT' : 'POST';
    const url = currentTestimonial.id ? `/api/admin/testimonials/${currentTestimonial.id}` : '/api/admin/testimonials';
    const payload = {
      ...currentTestimonial,
      rating: Number(currentTestimonial.rating !== undefined ? currentTestimonial.rating : 5)
    };
    
    await apiFetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    
    setIsEditing(false);
    setCurrentTestimonial({});
    fetchTestimonials();
  };

  const handleDelete = async (id: number) => {
    await apiFetch(`/api/admin/testimonials/${id}`, { method: 'DELETE' });
    fetchTestimonials();
  };

  if (isEditing) {
    return (
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">{currentTestimonial.id ? 'Edit Feedback' : 'Add Feedback'}</h2>
          <Button variant="ghost" size="icon" onClick={() => setIsEditing(false)}><X size={20} /></Button>
        </div>
        <form onSubmit={handleSave} className="space-y-4">
          <div><label className="block text-sm font-medium mb-1">Client Name</label><Input required value={currentTestimonial.client_name || ''} onChange={e => setCurrentTestimonial({...currentTestimonial, client_name: e.target.value})} /></div>
          <div><label className="block text-sm font-medium mb-1">Company/Position</label><Input value={currentTestimonial.company || ''} onChange={e => setCurrentTestimonial({...currentTestimonial, company: e.target.value})} /></div>
          <div><label className="block text-sm font-medium mb-1">Feedback</label><Textarea required rows={4} value={currentTestimonial.feedback || ''} onChange={e => setCurrentTestimonial({...currentTestimonial, feedback: e.target.value})} /></div>
          
          <div>
            <label className="block text-sm font-medium mb-1 text-slate-700">Client Rating</label>
            <div className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((starVal) => {
                  const currentRating = currentTestimonial.rating !== undefined ? currentTestimonial.rating : 5;
                  const isFilled = starVal <= currentRating;
                  return (
                    <button
                      key={starVal}
                      type="button"
                      onClick={() => setCurrentTestimonial({ ...currentTestimonial, rating: starVal })}
                      className="p-1 hover:scale-110 transition-transform focus:outline-none"
                      title={`${starVal} Star${starVal > 1 ? 's' : ''}`}
                    >
                      <Star
                        size={24}
                        className={isFilled ? "text-yellow-400 fill-yellow-400" : "text-slate-300 hover:text-yellow-200"}
                      />
                    </button>
                  );
                })}
              </div>
              <span className="text-sm font-semibold text-slate-700">
                {currentTestimonial.rating !== undefined ? currentTestimonial.rating : 5} / 5 Star{(currentTestimonial.rating !== undefined ? currentTestimonial.rating : 5) > 1 ? 's' : ''}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
              <label className="block text-sm font-semibold text-slate-800 mb-1">
                Client Profile Photo / Avatar <span className="text-xs text-slate-500 font-normal">(Optional)</span>
              </label>
              <p className="text-xs text-slate-500 mb-2">
                ক্লায়েন্টের প্রোফাইল ছবি বা লোগো (ঐচ্ছিক—না চাইলে খালি রাখুন)
              </p>
              <ImageUpload 
                value={currentTestimonial.photo || ''} 
                onChange={url => setCurrentTestimonial({...currentTestimonial, photo: url})} 
                hideUrlInput={true}
                buttonText="Upload Photo"
                helperText="Select a photo file from your device (PNG, JPG, WebP)."
              />
            </div>

            <div className="p-3.5 bg-emerald-50/50 border border-emerald-200/80 rounded-xl">
              <div className="flex items-center justify-between mb-1">
                <label className="block text-sm font-semibold text-emerald-950">
                  Feedback Screenshot / Proof <span className="text-xs text-emerald-600 font-normal">(Optional)</span>
                </label>
                {currentTestimonial.feedback_image && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-full">
                    <CheckCircle size={12} /> Screenshot Added
                  </span>
                )}
              </div>
              <p className="text-xs text-emerald-800/80 mb-2 leading-relaxed">
                WhatsApp, Fiverr, Upwork বা Facebook-এর ফিডব্যাক স্ক্রিনশট ফাইল আপলোড করুন। এটি সম্পূর্ণ ঐচ্ছিক এবং কোনো লিংক থাকবে না—শুধুমাত্র ইমেজ প্রুফ হিসেবে শো করবে।
              </p>
              <ImageUpload 
                value={currentTestimonial.feedback_image || ''} 
                onChange={url => setCurrentTestimonial({...currentTestimonial, feedback_image: url})} 
                hideUrlInput={true}
                buttonText="Upload Screenshot Image"
                helperText="Select a screenshot file directly from your computer or phone."
              />
              {currentTestimonial.feedback_image && (
                <div className="mt-2.5 flex items-center justify-between pt-2 border-t border-emerald-200/60">
                  <button
                    type="button"
                    onClick={() => setPreviewScreenshot({
                      imageUrl: currentTestimonial.feedback_image,
                      clientName: currentTestimonial.client_name,
                      company: currentTestimonial.company,
                      rating: currentTestimonial.rating
                    })}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 hover:text-emerald-950 underline"
                  >
                    <Eye size={13} /> View Screenshot Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentTestimonial({ ...currentTestimonial, feedback_image: '' })}
                    className="text-xs font-medium text-red-600 hover:text-red-700"
                  >
                    Remove Screenshot
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 mt-4">
            <input type="checkbox" id="published" checked={currentTestimonial.published !== false} onChange={e => setCurrentTestimonial({...currentTestimonial, published: e.target.checked})} />
            <label htmlFor="published">Published on website</label>
          </div>
          <div className="pt-4 flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setIsEditing(false)}>Cancel</Button>
            <Button type="submit">Save Feedback</Button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Manage Testimonials & Client Feedback</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Add testimonials with optional social media chat screenshots (WhatsApp, Fiverr, Facebook, etc.). Drag items or use arrows to reorder.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button 
            variant="outline" 
            onClick={() => saveOrderToBackend(testimonials)} 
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
          <Button onClick={() => { setCurrentTestimonial({ rating: 5, published: true, feedback_image: '' }); setIsEditing(true); }}>
            <Plus size={18} className="mr-2" />Add Feedback
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <Reorder.Group axis="y" values={testimonials} onReorder={handleReorder} className="divide-y divide-slate-200">
          {testimonials.map((item, index) => (
            <Reorder.Item 
              key={item.id} 
              value={item} 
              className="p-4 flex items-center justify-between hover:bg-slate-50 bg-white cursor-grab active:cursor-grabbing transition-colors"
            >
              <div className="flex items-center gap-3 md:gap-4 flex-1 min-w-0 pr-4">
                <div className="text-slate-400 hover:text-slate-600 cursor-grab active:cursor-grabbing p-1">
                  <GripVertical size={20} />
                </div>
                <div className="w-7 h-7 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-600 shrink-0">
                  {index + 1}
                </div>
                
                {/* Client Avatar or Fallback */}
                <div className="relative shrink-0">
                  {item.photo ? (
                    <img src={item.photo} alt={item.client_name} className="w-10 h-10 rounded-full object-cover border border-slate-200" />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-slate-600 text-sm">
                      {item.client_name ? item.client_name.charAt(0).toUpperCase() : 'C'}
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-bold text-slate-900 truncate">{item.client_name}</h3>
                    <div className="flex items-center text-yellow-400 shrink-0">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star 
                          key={s} 
                          size={13} 
                          className={s <= (item.rating !== undefined ? item.rating : 5) ? "text-yellow-400 fill-yellow-400" : "text-slate-200"} 
                        />
                      ))}
                      <span className="text-xs font-semibold text-slate-500 ml-1">
                        ({item.rating !== undefined ? item.rating : 5}★)
                      </span>
                    </div>

                    {/* Feedback Screenshot Badge */}
                    {item.feedback_image ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setPreviewScreenshot({
                            imageUrl: item.feedback_image,
                            clientName: item.client_name,
                            company: item.company,
                            rating: item.rating
                          });
                        }}
                        className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 hover:bg-emerald-200 border border-emerald-300 transition-colors shrink-0"
                        title="Click to preview attached screenshot proof"
                      >
                        <ImageIcon size={13} />
                        <span>Screenshot Proof</span>
                      </button>
                    ) : (
                      <span className="text-[11px] text-slate-400">No screenshot</span>
                    )}
                  </div>
                  <p className="text-sm text-slate-500 truncate">{item.company}</p>
                  <p className="text-sm text-slate-700 mt-1 line-clamp-1">{item.feedback}</p>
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
                    disabled={index === testimonials.length - 1}
                    onClick={(e) => { e.stopPropagation(); moveItem(index, 'down'); }}
                    className="p-1 hover:bg-slate-100 disabled:opacity-30 disabled:hover:bg-transparent text-slate-600 border-t border-slate-100"
                    title="Move Down"
                  >
                    <ChevronDown size={14} />
                  </button>
                </div>

                <Button 
                  variant="outline" 
                  size="icon" 
                  onClick={() => { 
                    setCurrentTestimonial({ 
                      ...item, 
                      rating: item.rating !== undefined ? item.rating : 5,
                      feedback_image: item.feedback_image || ''
                    }); 
                    setIsEditing(true); 
                  }} 
                  title="Edit Feedback"
                >
                  <Edit2 size={16} />
                </Button>
                <Button variant="danger" size="icon" onClick={() => handleDelete(item.id)} title="Delete Feedback">
                  <Trash2 size={16} />
                </Button>
              </div>
            </Reorder.Item>
          ))}
        </Reorder.Group>
        {testimonials.length === 0 && <div className="p-8 text-slate-500 text-center">No testimonials found. Add one above.</div>}
      </div>

      {/* Screenshot Lightbox Modal in Admin */}
      <FeedbackScreenshotModal
        isOpen={Boolean(previewScreenshot)}
        onClose={() => setPreviewScreenshot(null)}
        imageUrl={previewScreenshot?.imageUrl || ''}
        clientName={previewScreenshot?.clientName}
        company={previewScreenshot?.company}
        rating={previewScreenshot?.rating}
      />
    </div>
  );
}
