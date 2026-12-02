import { apiFetch } from '../../lib/api';
import React, { useEffect, useState, useRef } from 'react';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { ImageUpload } from '@/src/components/ui/ImageUpload';
import { ClientLogoMark } from '@/src/components/common/ClientLogoMark';
import { useSettings } from '@/src/context/SettingsContext';
import {
  Trash2,
  Edit2,
  Plus,
  X,
  GripVertical,
  ChevronUp,
  ChevronDown,
  Check,
  Save,
  ExternalLink,
  Star,
  AlertCircle,
} from 'lucide-react';
import { Reorder } from 'framer-motion';

export default function AdminClients() {
  const { settings: globalSettings, updateSettings } = useSettings();
  const [sectionTitle, setSectionTitle] = useState(
    globalSettings.clients_section_title || 'Our clients'
  );
  const [sectionSubtitle, setSectionSubtitle] = useState(
    globalSettings.clients_section_subtitle ||
      'Trusted by ambitious brands and businesses worldwide.'
  );
  const [savingSection, setSavingSection] = useState(false);
  const [sectionSaved, setSectionSaved] = useState(false);

  const [clients, setClients] = useState<any[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [currentClient, setCurrentClient] = useState<any>({});
  const [savingClient, setSavingClient] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSavingOrder, setIsSavingOrder] = useState(false);
  const [orderSavedSuccess, setOrderSavedSuccess] = useState(false);
  const [hasOrderChanges, setHasOrderChanges] = useState(false);
  const autoSaveTimerRef = useRef<any>(null);

  useEffect(() => {
    if (globalSettings.clients_section_title) {
      setSectionTitle(globalSettings.clients_section_title);
    }
    if (globalSettings.clients_section_subtitle) {
      setSectionSubtitle(globalSettings.clients_section_subtitle);
    }
  }, [globalSettings]);

  const fetchClients = async () => {
    setLoadingList(true);
    try {
      const res = await apiFetch('/api/admin/clients');
      const data = await res.json();
      if (Array.isArray(data)) {
        setClients(data);
        setHasOrderChanges(false);
      } else {
        setClients([]);
      }
    } catch (err: any) {
      console.error('Failed to fetch clients:', err);
      setErrorMsg(err?.message || 'Failed to load client logos.');
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const handleSaveSectionText = async () => {
    setSavingSection(true);
    try {
      const next = {
        ...globalSettings,
        clients_section_title: sectionTitle,
        clients_section_subtitle: sectionSubtitle,
      };
      const res = await apiFetch('/api/admin/settings', {
        method: 'POST',
        body: JSON.stringify({
          clients_section_title: sectionTitle,
          clients_section_subtitle: sectionSubtitle,
        }),
      });
      if (!res.ok) throw new Error('Failed to save heading');
      updateSettings(next);
      setSectionSaved(true);
      setTimeout(() => setSectionSaved(false), 3000);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Could not save heading & subtitle.');
    } finally {
      setSavingSection(false);
    }
  };

  const saveOrderToBackend = async (currentList: any[]) => {
    if (autoSaveTimerRef.current) clearTimeout(autoSaveTimerRef.current);
    setIsSavingOrder(true);
    setOrderSavedSuccess(false);
    try {
      const updated = currentList.map((item, index) => ({
        id: item.id,
        display_order: index + 1,
      }));
      const res = await apiFetch('/api/admin/reorder/clients', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: updated }),
      });
      if (!res.ok) throw new Error('Failed to save client order');
      setClients(
        currentList.map((item, index) => ({ ...item, display_order: index + 1 }))
      );
      setOrderSavedSuccess(true);
      setHasOrderChanges(false);
      setTimeout(() => setOrderSavedSuccess(false), 3000);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Failed to save client order.');
    } finally {
      setIsSavingOrder(false);
    }
  };

  const handleReorder = (newOrder: any[]) => {
    setClients(newOrder);
    setHasOrderChanges(true);
    setOrderSavedSuccess(false);
    if (autoSaveTimerRef.current) clearTimeout(autoSaveTimerRef.current);
    autoSaveTimerRef.current = setTimeout(() => {
      saveOrderToBackend(newOrder);
    }, 800);
  };

  const moveItem = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= clients.length) return;
    const updated = [...clients];
    const temp = updated[index];
    updated[index] = updated[targetIndex];
    updated[targetIndex] = temp;

    setClients(updated);
    setHasOrderChanges(true);
    setOrderSavedSuccess(false);
    if (autoSaveTimerRef.current) clearTimeout(autoSaveTimerRef.current);
    autoSaveTimerRef.current = setTimeout(() => {
      saveOrderToBackend(updated);
    }, 800);
  };

  const handleSaveClient = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!currentClient.name?.trim()) {
      setErrorMsg('Please enter a client / brand name.');
      return;
    }
    if (!currentClient.logo_url) {
      setErrorMsg('Please upload a logo image or paste a logo URL.');
      return;
    }

    setSavingClient(true);
    try {
      const method = currentClient.id ? 'PUT' : 'POST';
      const url = currentClient.id
        ? `/api/admin/clients/${currentClient.id}`
        : '/api/admin/clients';

      const payload = {
        name: currentClient.name.trim(),
        logo_url: currentClient.logo_url,
        website_url: (currentClient.website_url || '').trim(),
        logo_style: currentClient.logo_style || 'invert',
        featured: Boolean(currentClient.featured),
        published: currentClient.published !== false && currentClient.published !== 0,
        display_order:
          currentClient.display_order !== undefined
            ? Number(currentClient.display_order)
            : clients.length + 1,
      };

      const res = await apiFetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Failed to save client logo.');
      }

      setIsEditing(false);
      setCurrentClient({});
      await fetchClients();
    } catch (err: any) {
      console.error('Save client error:', err);
      setErrorMsg(err?.message || 'Could not save client logo. Please try again.');
    } finally {
      setSavingClient(false);
    }
  };

  const handleDelete = async (id: string | number) => {
    setErrorMsg('');
    try {
      const res = await apiFetch(`/api/admin/clients/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data?.error || 'Failed to delete client logo.');
      }
      await fetchClients();
    } catch (err: any) {
      setErrorMsg(err?.message || 'Could not delete client logo.');
    }
  };

  if (isEditing) {
    return (
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-slate-900">
            {currentClient.id ? 'Edit Client Logo' : 'Add New Client Logo'}
          </h2>
          <Button variant="ghost" size="icon" onClick={() => setIsEditing(false)}>
            <X size={20} />
          </Button>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-2">
            <AlertCircle size={16} className="shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSaveClient} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Client / Brand Name
            </label>
            <Input
              required
              value={currentClient.name || ''}
              onChange={(e) =>
                setCurrentClient({ ...currentClient, name: e.target.value })
              }
              placeholder="e.g. Acme Brands Ltd."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Client Logo Image (PNG / SVG / JPG / WebP)
            </label>
            <ImageUpload
              value={currentClient.logo_url || ''}
              onChange={(url) =>
                setCurrentClient({ ...currentClient, logo_url: url })
              }
              autoStripBackground={(currentClient.logo_style || 'invert') === 'invert'}
              buttonText="Upload Client Logo"
              helperText="যেকোনো লোগো আপলোড করুন—সলিড ব্যাকগ্রাউন্ড অটো রিমুভ হয়ে পরিচ্ছন্নভাবে সেভ হবে।"
            />
          </div>

          {currentClient.logo_url && (
            <div className="p-6 rounded-xl bg-[#0e1f4a] border border-[#2e4f8c] flex flex-col items-center justify-center gap-3 oc-logo-item">
              <span className="text-[11px] uppercase tracking-widest text-[#a9bddd]">
                Live Website Preview (Dark Section — Hover to see gold tint)
              </span>
              <ClientLogoMark
                name={currentClient.name || 'Preview'}
                logoUrl={currentClient.logo_url}
                logoStyle={currentClient.logo_style || 'invert'}
                featured={Boolean(currentClient.featured)}
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Logo Color Mode on Website (ডার্ক ব্যাকগ্রাউন্ডে যেভাবে দেখাবে)
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() =>
                  setCurrentClient({ ...currentClient, logo_style: 'invert' })
                }
                className={`p-3 rounded-xl border text-left transition-all ${
                  (currentClient.logo_style || 'invert') === 'invert'
                    ? 'border-blue-600 bg-blue-50 text-blue-900'
                    : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div className="font-semibold text-sm">Clean White Logo</div>
                <div className="text-xs opacity-75 mt-0.5">
                  ব্যাকগ্রাউন্ড রিমুভ করে খালিদ ফারহানের মতো সাদা/গোল্ড লোগো দেখাবে (Recommended)
                </div>
              </button>
              <button
                type="button"
                onClick={() =>
                  setCurrentClient({ ...currentClient, logo_style: 'original' })
                }
                className={`p-3 rounded-xl border text-left transition-all ${
                  currentClient.logo_style === 'original'
                    ? 'border-blue-600 bg-blue-50 text-blue-900'
                    : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div className="font-semibold text-sm">Original Colors</div>
                <div className="text-xs opacity-75 mt-0.5">
                  লোগোর আসল রঙ বজায় রাখবে
                </div>
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Website URL <span className="text-xs text-slate-400">(Optional)</span>
            </label>
            <Input
              type="url"
              value={currentClient.website_url || ''}
              onChange={(e) =>
                setCurrentClient({ ...currentClient, website_url: e.target.value })
              }
              placeholder="https://clientwebsite.com"
            />
          </div>

          <div className="flex flex-wrap gap-6 pt-1">
            <label className="flex items-center gap-2 cursor-pointer text-sm text-slate-700">
              <input
                type="checkbox"
                checked={Boolean(currentClient.featured)}
                onChange={(e) =>
                  setCurrentClient({
                    ...currentClient,
                    featured: e.target.checked,
                  })
                }
                className="rounded border-slate-300 text-blue-600 h-4 w-4"
              />
              <span>Featured Top Row (বড় আকারে উপরের সারিতে দেখাবে)</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer text-sm text-slate-700">
              <input
                type="checkbox"
                checked={
                  currentClient.published !== false &&
                  currentClient.published !== 0
                }
                onChange={(e) =>
                  setCurrentClient({
                    ...currentClient,
                    published: e.target.checked,
                  })
                }
                className="rounded border-slate-300 text-blue-600 h-4 w-4"
              />
              <span>Published on website</span>
            </label>
          </div>

          <div className="pt-4 flex justify-end gap-2 border-t border-slate-100">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsEditing(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!currentClient.logo_url || savingClient}
            >
              {savingClient ? 'Saving...' : 'Save Client Logo'}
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
          <h1 className="text-2xl font-bold text-slate-900">
            Our Clients — Logo Wall (ক্লায়েন্ট লোগো)
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            হোম পেজের "Our clients" সেকশনের জন্য ক্লায়েন্টের লোগো এড, এডিট ও সিরিয়াল করুন।
          </p>
        </div>
        <div className="flex items-center gap-3">
          {clients.length > 1 && (
            <Button
              variant="outline"
              onClick={() => saveOrderToBackend(clients)}
              disabled={isSavingOrder}
              className={`transition-all ${
                orderSavedSuccess
                  ? 'border-green-500 text-green-700 bg-green-50'
                  : hasOrderChanges
                    ? 'border-blue-500 text-blue-600 bg-blue-50 font-semibold'
                    : ''
              }`}
            >
              {isSavingOrder ? (
                'Saving...'
              ) : orderSavedSuccess ? (
                <>
                  <Check size={16} className="mr-1.5 text-green-600" /> Order Saved!
                </>
              ) : (
                <>
                  <Save size={16} className="mr-1.5" /> Save Order
                </>
              )}
            </Button>
          )}
          <Button
            onClick={() => {
              setErrorMsg('');
              setCurrentClient({
                logo_style: 'invert',
                featured: false,
                published: true,
              });
              setIsEditing(true);
            }}
          >
            <Plus size={18} className="mr-2" /> Add Client Logo
          </Button>
        </div>
      </div>

      {errorMsg && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-2">
          <AlertCircle size={16} className="shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Section Title & Subtitle Editor */}
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="font-bold text-slate-900 text-base">
            Section Heading & Subtitle
          </h3>
          {sectionSaved && (
            <span className="text-xs font-semibold text-green-600">
              Saved successfully!
            </span>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Section Heading
            </label>
            <Input
              value={sectionTitle}
              onChange={(e) => setSectionTitle(e.target.value)}
              placeholder="Our clients"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Section Subtitle
            </label>
            <Input
              value={sectionSubtitle}
              onChange={(e) => setSectionSubtitle(e.target.value)}
              placeholder="Trusted by ambitious brands and businesses worldwide."
            />
          </div>
        </div>
        <div className="flex justify-end">
          <Button
            size="sm"
            variant="outline"
            onClick={handleSaveSectionText}
            disabled={savingSection}
          >
            {savingSection ? 'Saving...' : 'Save Heading & Subtitle'}
          </Button>
        </div>
      </div>

      {/* Client Logos Reorderable List */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        {loadingList ? (
          <div className="p-8 text-center text-slate-500">Loading client logos...</div>
        ) : (
          <Reorder.Group
            axis="y"
            values={clients}
            onReorder={handleReorder}
            className="divide-y divide-slate-200"
          >
            {clients.map((item, index) => (
              <Reorder.Item
                key={item.id}
                value={item}
                className="p-4 flex items-center justify-between hover:bg-slate-50 bg-white cursor-grab active:cursor-grabbing transition-colors"
              >
                <div className="flex items-center gap-3 md:gap-4 flex-1 min-w-0 pr-4">
                  <div className="text-slate-400 hover:text-slate-600 p-1">
                    <GripVertical size={20} />
                  </div>
                  <div className="w-7 h-7 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-600 shrink-0">
                    {index + 1}
                  </div>
                  <div className="w-32 h-14 rounded-lg bg-[#0e1f4a] border border-[#2e4f8c] flex items-center justify-center p-2 shrink-0 oc-logo-item overflow-hidden">
                    <ClientLogoMark
                      name={item.name}
                      logoUrl={item.logo_url}
                      logoStyle={item.logo_style || 'invert'}
                      featured={false}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-bold text-slate-900 truncate">
                        {item.name}
                      </h3>
                      {(Number(item.featured) === 1 || item.featured === true) && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-800">
                          <Star size={11} className="fill-amber-600" /> Featured Row
                        </span>
                      )}
                      {(Number(item.published) === 0 || item.published === false) && (
                        <span className="inline-flex px-2 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-500">
                          Hidden
                        </span>
                      )}
                    </div>
                    {item.website_url && (
                      <a
                        href={item.website_url}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-xs text-blue-600 hover:underline inline-flex items-center gap-1 mt-0.5"
                      >
                        <span className="truncate max-w-[260px]">
                          {item.website_url}
                        </span>
                        <ExternalLink size={11} />
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-1 sm:space-x-2 shrink-0">
                  <div className="flex flex-col border border-slate-200 rounded-lg overflow-hidden mr-1">
                    <button
                      type="button"
                      disabled={index === 0}
                      onClick={(e) => {
                        e.stopPropagation();
                        moveItem(index, 'up');
                      }}
                      className="p-1 hover:bg-slate-100 disabled:opacity-30 text-slate-600"
                      title="Move Up"
                    >
                      <ChevronUp size={14} />
                    </button>
                    <button
                      type="button"
                      disabled={index === clients.length - 1}
                      onClick={(e) => {
                        e.stopPropagation();
                        moveItem(index, 'down');
                      }}
                      className="p-1 hover:bg-slate-100 disabled:opacity-30 text-slate-600 border-t border-slate-100"
                      title="Move Down"
                    >
                      <ChevronDown size={14} />
                    </button>
                  </div>

                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => {
                      setErrorMsg('');
                      setCurrentClient({
                        ...item,
                        featured: Number(item.featured) === 1 || item.featured === true,
                        published: Number(item.published) !== 0 && item.published !== false,
                      });
                      setIsEditing(true);
                    }}
                    title="Edit Client"
                  >
                    <Edit2 size={16} />
                  </Button>
                  <Button
                    variant="danger"
                    size="icon"
                    onClick={() => handleDelete(item.id)}
                    title="Delete Client"
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              </Reorder.Item>
            ))}
          </Reorder.Group>
        )}

        {!loadingList && clients.length === 0 && (
          <div className="p-10 text-center space-y-3">
            <p className="text-slate-500">
              No client logos added yet. Click "Add Client Logo" above to display your clients on the Home page.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
