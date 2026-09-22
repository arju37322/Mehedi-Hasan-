import { apiFetch } from '../../lib/api';
import React, { useEffect, useState, useRef } from 'react';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { Textarea } from '@/src/components/ui/Textarea';
import { Trash2, Edit2, Plus, X, GripVertical, ChevronUp, ChevronDown, Check, Save } from 'lucide-react';
import { Reorder } from 'framer-motion';

export default function AdminFaqs() {
  const [faqs, setFaqs] = useState<any[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentFaq, setCurrentFaq] = useState<any>({});
  const [isSavingOrder, setIsSavingOrder] = useState(false);
  const [orderSavedSuccess, setOrderSavedSuccess] = useState(false);
  const [hasOrderChanges, setHasOrderChanges] = useState(false);
  const autoSaveTimerRef = useRef<any>(null);

  const fetchFaqs = () => {
    apiFetch('/api/admin/faqs')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setFaqs(data);
          setHasOrderChanges(false);
        }
      })
      .catch(console.error);
  };

  useEffect(() => {
    fetchFaqs();
  }, []);

  const saveOrderToBackend = async (currentList: any[]) => {
    if (autoSaveTimerRef.current) clearTimeout(autoSaveTimerRef.current);
    setIsSavingOrder(true);
    setOrderSavedSuccess(false);
    try {
      const updated = currentList.map((item, index) => ({ id: item.id, display_order: index + 1 }));
      const res = await apiFetch('/api/admin/reorder/faqs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: updated })
      });
      if (!res.ok) throw new Error('Failed to save FAQ order');
      setFaqs(currentList.map((item, index) => ({ ...item, display_order: index + 1 })));
      setOrderSavedSuccess(true);
      setHasOrderChanges(false);
      setTimeout(() => setOrderSavedSuccess(false), 3000);
    } catch (err) {
      console.error('Failed to save FAQ order:', err);
    } finally {
      setIsSavingOrder(false);
    }
  };

  const handleReorder = (newOrder: any[]) => {
    setFaqs(newOrder);
    setHasOrderChanges(true);
    setOrderSavedSuccess(false);

    if (autoSaveTimerRef.current) clearTimeout(autoSaveTimerRef.current);
    autoSaveTimerRef.current = setTimeout(() => {
      saveOrderToBackend(newOrder);
    }, 800);
  };

  const moveItem = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= faqs.length) return;

    const updated = [...faqs];
    const temp = updated[index];
    updated[index] = updated[targetIndex];
    updated[targetIndex] = temp;

    setFaqs(updated);
    setHasOrderChanges(true);
    setOrderSavedSuccess(false);

    if (autoSaveTimerRef.current) clearTimeout(autoSaveTimerRef.current);
    autoSaveTimerRef.current = setTimeout(() => {
      saveOrderToBackend(updated);
    }, 800);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = currentFaq.id ? 'PUT' : 'POST';
    const url = currentFaq.id ? `/api/admin/faqs/${currentFaq.id}` : '/api/admin/faqs';
    
    await apiFetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(currentFaq)
    });
    
    setIsEditing(false);
    setCurrentFaq({});
    fetchFaqs();
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this FAQ?')) return;
    await apiFetch(`/api/admin/faqs/${id}`, { method: 'DELETE' });
    fetchFaqs();
  };

  if (isEditing) {
    return (
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 max-w-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">{currentFaq.id ? 'Edit FAQ' : 'Add FAQ'}</h2>
          <Button variant="ghost" size="icon" onClick={() => setIsEditing(false)}><X size={20} /></Button>
        </div>
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Question</label>
            <Input required value={currentFaq.question || ''} onChange={e => setCurrentFaq({...currentFaq, question: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Answer</label>
            <Textarea required value={currentFaq.answer || ''} onChange={e => setCurrentFaq({...currentFaq, answer: e.target.value})} rows={4} />
          </div>
          <div className="flex items-center">
            <input 
              type="checkbox" 
              id="published" 
              checked={currentFaq.published !== 0} 
              onChange={e => setCurrentFaq({...currentFaq, published: e.target.checked ? 1 : 0})}
              className="mr-2"
            />
            <label htmlFor="published" className="text-sm font-medium">Published</label>
          </div>
          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
            <Button type="button" variant="outline" onClick={() => setIsEditing(false)}>Cancel</Button>
            <Button type="submit">Save FAQ</Button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Manage FAQs</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Drag items or use the arrows to reorder. Changes save automatically or via the Save Order button.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button 
            variant="outline" 
            onClick={() => saveOrderToBackend(faqs)} 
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
          <Button onClick={() => { setCurrentFaq({ display_order: faqs.length + 1, published: 1 }); setIsEditing(true); }}>
            <Plus size={18} className="mr-2" />Add FAQ
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <Reorder.Group axis="y" values={faqs} onReorder={handleReorder} className="divide-y divide-slate-200">
          {faqs.map((faq, index) => (
            <Reorder.Item 
              key={faq.id} 
              value={faq} 
              className="p-4 flex items-center justify-between hover:bg-slate-50 bg-white cursor-grab active:cursor-grabbing transition-colors"
            >
              <div className="flex items-center gap-3 md:gap-4 flex-1 min-w-0 pr-4">
                <div className="text-slate-400 hover:text-slate-600 cursor-grab active:cursor-grabbing p-1">
                  <GripVertical size={20} />
                </div>
                <div className="w-7 h-7 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-600 shrink-0">
                  {index + 1}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-slate-900 truncate">{faq.question}</h3>
                    {!faq.published && (
                      <span className="text-[11px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-medium">Draft</span>
                    )}
                  </div>
                  <p className="text-sm text-slate-500 line-clamp-1">{faq.answer}</p>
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
                    disabled={index === faqs.length - 1}
                    onClick={(e) => { e.stopPropagation(); moveItem(index, 'down'); }}
                    className="p-1 hover:bg-slate-100 disabled:opacity-30 disabled:hover:bg-transparent text-slate-600 border-t border-slate-100"
                    title="Move Down"
                  >
                    <ChevronDown size={14} />
                  </button>
                </div>

                <Button variant="outline" size="icon" onClick={() => { setCurrentFaq(faq); setIsEditing(true); }} title="Edit FAQ">
                  <Edit2 size={16} />
                </Button>
                <Button variant="danger" size="icon" onClick={() => handleDelete(faq.id)} title="Delete FAQ">
                  <Trash2 size={16} />
                </Button>
              </div>
            </Reorder.Item>
          ))}
        </Reorder.Group>
        {faqs.length === 0 && (
          <div className="p-8 text-center text-slate-500">No FAQs found. Click "Add FAQ" above to create one.</div>
        )}
      </div>
    </div>
  );
}
