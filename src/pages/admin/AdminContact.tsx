import { useState, useEffect } from 'react';
import { apiFetch } from '../../lib/api';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { Textarea } from '@/src/components/ui/Textarea';
import { 
  Mail, Phone, MapPin, Globe, MessageSquare, Send, 
  Plus, Trash2, Edit2, Check, Share2, FileText, X,
  ExternalLink, Sparkles, ArrowUp, ArrowDown, MoveVertical,
  CheckCircle2, HelpCircle, Layers, Eye, EyeOff
} from 'lucide-react';
import { 
  FormFieldItem, ContactItem, SocialItem, FormConfig,
  DEFAULT_FORM_FIELDS, DEFAULT_FORM_CONFIG, parsePipeOptions 
} from '@/src/types/contact';
import { useSettings } from '@/src/context/SettingsContext';

const POPULAR_PLATFORMS = [
  'Fiverr', 'Upwork', 'LinkedIn', 'Facebook', 'Instagram', 'YouTube', 'Twitter / X', 
  'WhatsApp', 'Telegram', 'TikTok', 'GitHub', 'Behance', 'Pinterest', 'Discord'
];

export default function AdminContact() {
  const [activeTab, setActiveTab] = useState<'contact' | 'social' | 'form'>('contact');
  const [, setSettings] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const { refreshSettings, updateSettings, settings: currentSettings } = useSettings();
  const [success, setSuccess] = useState(false);

  // Email & Phone display modes ('short' vs 'full')
  const [emailDisplayMode, setEmailDisplayMode] = useState<'short' | 'full'>('short');
  const [phoneDisplayMode, setPhoneDisplayMode] = useState<'short' | 'full'>('short');

  // Dynamic Contact Items
  const [contactItems, setContactItems] = useState<ContactItem[]>([]);
  const [editingContact, setEditingContact] = useState<ContactItem | null>(null);
  const [showContactModal, setShowContactModal] = useState(false);

  // Dynamic Social Links
  const [socialItems, setSocialItems] = useState<SocialItem[]>([]);
  const [editingSocial, setEditingSocial] = useState<SocialItem | null>(null);
  const [showSocialModal, setShowSocialModal] = useState(false);

  // Dynamic Form Fields
  const [formFields, setFormFields] = useState<FormFieldItem[]>(DEFAULT_FORM_FIELDS);
  const [editingField, setEditingField] = useState<FormFieldItem | null>(null);
  const [showFieldModal, setShowFieldModal] = useState(false);

  // Contact Form Settings
  const [formConfig, setFormConfig] = useState<FormConfig>(DEFAULT_FORM_CONFIG);
  const [pageTitle, setPageTitle] = useState("Let's Work Together");
  const [pageSubtitle, setPageSubtitle] = useState("Ready to scale your business? Fill out the form below and I'll get back to you within 24 hours.");

  useEffect(() => {
    apiFetch('/api/settings')
      .then(res => res.json())
      .then(data => {
        setSettings(data);

        // Parse Contact Items
        if (data.contact_details_list) {
          try {
            setContactItems(JSON.parse(data.contact_details_list));
          } catch (e) {
            initDefaultContacts(data);
          }
        } else {
          initDefaultContacts(data);
        }

        // Parse Social Links
        if (data.social_links_list) {
          try {
            setSocialItems(JSON.parse(data.social_links_list));
          } catch (e) {
            initDefaultSocials(data);
          }
        } else {
          initDefaultSocials(data);
        }

        // Parse Form Fields
        if (data.contact_form_fields) {
          try {
            const parsedFields: FormFieldItem[] = JSON.parse(data.contact_form_fields);
            // Sanitize budget or dropdown options to remove any stray '000' and ensure pipe formatting
            const cleaned = parsedFields.map(f => {
              if (f.type === 'select' && f.options) {
                const parts = parsePipeOptions(f.options);
                return { ...f, options: parts.join(' | ') };
              }
              return f;
            });
            cleaned.sort((a, b) => (a.display_order || 0) - (b.display_order || 0));
            setFormFields(cleaned);
          } catch (e) {
            migrateLegacyFormFields(data);
          }
        } else {
          migrateLegacyFormFields(data);
        }

        // Page Headings
        if (data.contact_page_title) setPageTitle(data.contact_page_title);
        if (data.contact_page_subtitle) setPageSubtitle(data.contact_page_subtitle);

        // General Form Config
        if (data.contact_form_config) {
          try {
            const parsed = JSON.parse(data.contact_form_config);
            setFormConfig({
              formHeading: parsed.formHeading || DEFAULT_FORM_CONFIG.formHeading,
              submitButtonText: parsed.submitButtonText || DEFAULT_FORM_CONFIG.submitButtonText,
              successTitle: parsed.successTitle || DEFAULT_FORM_CONFIG.successTitle,
              successMessage: parsed.successMessage || DEFAULT_FORM_CONFIG.successMessage
            });
          } catch (e) {
            setFormConfig(DEFAULT_FORM_CONFIG);
          }
        }
        // Display modes
        if (data.contact_email_display) {
          setEmailDisplayMode(data.contact_email_display === 'full' ? 'full' : 'short');
        }
        if (data.contact_phone_display) {
          setPhoneDisplayMode(data.contact_phone_display === 'full' ? 'full' : 'short');
        }
      })
      .catch(console.error);
  }, []);

  const initDefaultContacts = (data: Record<string, string>) => {
    const list: ContactItem[] = [];
    if (data.contact_email) {
      list.push({ id: 'c-email', label: 'Email', value: data.contact_email, type: 'email' });
    }
    if (data.contact_phone) {
      list.push({ id: 'c-phone', label: 'Phone / WhatsApp', value: data.contact_phone, type: 'phone' });
    }
    if (list.length === 0) {
      list.push({ id: 'c-default-email', label: 'Email', value: 'mehedihasanofficial.mkt@gmail.com', type: 'email' });
      list.push({ id: 'c-default-phone', label: 'Phone / WhatsApp', value: '+8801895424172', type: 'phone' });
    }
    setContactItems(list);
  };

  const initDefaultSocials = (data: Record<string, string>) => {
    const list: SocialItem[] = [];
    if (data.linkedin_url && data.linkedin_url !== '#') {
      list.push({ id: 's-linkedin', platform: 'LinkedIn', url: data.linkedin_url, active: true });
    }
    if (data.facebook_url && data.facebook_url !== '#') {
      list.push({ id: 's-facebook', platform: 'Facebook', url: data.facebook_url, active: true });
    }
    if (data.instagram_url && data.instagram_url !== '#') {
      list.push({ id: 's-instagram', platform: 'Instagram', url: data.instagram_url, active: true });
    }
    if (data.youtube_url && data.youtube_url !== '#') {
      list.push({ id: 's-youtube', platform: 'YouTube', url: data.youtube_url, active: true });
    }
    if (list.length === 0) {
      list.push(
        { id: 's-li', platform: 'LinkedIn', url: 'https://www.linkedin.com/in/mehedihasanofficial-mkt/', active: true },
        { id: 's-fb', platform: 'Facebook', url: 'https://www.facebook.com/mehedihasanofficial.mkt/', active: true },
        { id: 's-ig', platform: 'Instagram', url: 'https://www.instagram.com/mehedihasanofficial.mkt/', active: true },
        { id: 's-yt', platform: 'YouTube', url: 'https://www.youtube.com/@mehedihasanofficial-mkt', active: true }
      );
    }
    setSocialItems(list);
  };

  const migrateLegacyFormFields = (data: Record<string, string>) => {
    let fields = [...DEFAULT_FORM_FIELDS];
    if (data.contact_form_config) {
      try {
        const parsed = JSON.parse(data.contact_form_config);
        fields = fields.map(f => {
          if (f.name === 'phone') {
            return { ...f, enabled: parsed.showPhone !== false, required: !!parsed.reqPhone };
          }
          if (f.name === 'business') {
            return { ...f, enabled: parsed.showBusiness !== false, required: !!parsed.reqBusiness };
          }
          if (f.name === 'website') {
            return { ...f, enabled: parsed.showWebsite !== false, required: !!parsed.reqWebsite };
          }
          if (f.name === 'budget') {
            const rawOpts = parsed.budgetOptions || f.options;
            const parsedOpts = parsePipeOptions(rawOpts);
            return { 
              ...f, 
              enabled: parsed.showBudget !== false, 
              required: !!parsed.reqBudget,
              options: parsedOpts.length > 0 ? parsedOpts.join(' | ') : f.options
            };
          }
          return f;
        });
      } catch (e) {
        // use default
      }
    }
    setFormFields(fields);
  };

  // --- SAVE ALL CONTACT SETTINGS ---
  const handleSaveAll = async () => {
    setLoading(true);
    setSuccess(false);

    try {
      // Find primary email & phone for top-level backward compatibility
      const primaryEmail = contactItems.find(i => i.type === 'email')?.value || '';
      const primaryPhone = contactItems.find(i => i.type === 'phone')?.value || '';

      // Backward compatible legacy form config
      const phoneField = formFields.find(f => f.name === 'phone');
      const businessField = formFields.find(f => f.name === 'business');
      const websiteField = formFields.find(f => f.name === 'website');
      const budgetField = formFields.find(f => f.name === 'budget');

      const legacyConfig = {
        showPhone: phoneField ? phoneField.enabled : true,
        reqPhone: phoneField ? phoneField.required : false,
        showBusiness: businessField ? businessField.enabled : true,
        reqBusiness: businessField ? businessField.required : false,
        showWebsite: websiteField ? websiteField.enabled : true,
        reqWebsite: websiteField ? websiteField.required : false,
        showBudget: budgetField ? budgetField.enabled : true,
        reqBudget: budgetField ? budgetField.required : false,
        budgetOptions: budgetField?.options || '',
        formHeading: formConfig.formHeading,
        submitButtonText: formConfig.submitButtonText,
        successTitle: formConfig.successTitle,
        successMessage: formConfig.successMessage
      };

      const payload: Record<string, string> = {
        contact_details_list: JSON.stringify(contactItems),
        social_links_list: JSON.stringify(socialItems),
        contact_form_fields: JSON.stringify(formFields),
        contact_form_config: JSON.stringify(legacyConfig),
        contact_page_title: pageTitle,
        contact_page_subtitle: pageSubtitle,
        contact_email_display: emailDisplayMode,
        contact_phone_display: phoneDisplayMode
      };

      if (primaryEmail) payload.contact_email = primaryEmail;
      if (primaryPhone) payload.contact_phone = primaryPhone;

      await apiFetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      updateSettings({ ...currentSettings, ...payload });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 4000);
    } catch (err) {
      console.error(err);
      alert('Failed to save settings. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // --- CONTACT DETAIL HANDLERS ---
  const saveContactItem = (item: ContactItem) => {
    if (item.id) {
      setContactItems(contactItems.map(c => c.id === item.id ? item : c));
    } else {
      setContactItems([...contactItems, { ...item, id: 'c-' + Date.now() }]);
    }
    setShowContactModal(false);
    setEditingContact(null);
  };

  const deleteContactItem = (id: string) => {
    setContactItems(contactItems.filter(c => c.id !== id));
  };

  // --- SOCIAL ITEM HANDLERS ---
  const saveSocialItem = (item: SocialItem) => {
    if (item.id) {
      setSocialItems(socialItems.map(s => s.id === item.id ? item : s));
    } else {
      setSocialItems([...socialItems, { ...item, id: 's-' + Date.now() }]);
    }
    setShowSocialModal(false);
    setEditingSocial(null);
  };

  const deleteSocialItem = (id: string) => {
    setSocialItems(socialItems.filter(s => s.id !== id));
  };

  const toggleSocialActive = (id: string) => {
    setSocialItems(socialItems.map(s => s.id === id ? { ...s, active: !s.active } : s));
  };

  // --- FORM FIELDS BUILDER HANDLERS ---
  const openAddFieldModal = () => {
    setEditingField({
      id: '',
      name: '',
      label: '',
      type: 'text',
      placeholder: '',
      required: false,
      enabled: true,
      isCore: false,
      options: '',
      width: 'half',
      display_order: formFields.length + 1
    });
    setShowFieldModal(true);
  };

  const openEditFieldModal = (field: FormFieldItem) => {
    setEditingField({ ...field });
    setShowFieldModal(true);
  };

  const saveFormField = (field: FormFieldItem) => {
    if (!field.label.trim()) {
      alert('Field label is required');
      return;
    }

    // Sanitize options if select
    let cleanOptions = field.options || '';
    if (field.type === 'select') {
      const parts = parsePipeOptions(cleanOptions);
      cleanOptions = parts.join(' | ');
    }

    // Auto-generate name if empty
    let fieldName = field.name.trim();
    if (!fieldName) {
      fieldName = field.label
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '');
    }

    const preparedField: FormFieldItem = {
      ...field,
      name: fieldName,
      options: cleanOptions
    };

    if (field.id) {
      // Update existing
      setFormFields(formFields.map(f => f.id === field.id ? preparedField : f));
    } else {
      // Create new
      const newField: FormFieldItem = {
        ...preparedField,
        id: 'f-custom-' + Date.now(),
        display_order: formFields.length + 1
      };
      setFormFields([...formFields, newField]);
    }

    setShowFieldModal(false);
    setEditingField(null);
  };

  const deleteFormField = (id: string) => {
    const field = formFields.find(f => f.id === id);
    if (field?.isCore) {
      alert('This is a core field and cannot be deleted. You can edit its label or placeholder instead.');
      return;
    }
    setFormFields(formFields.filter(f => f.id !== id));
  };

  const toggleFieldEnabled = (id: string) => {
    setFormFields(formFields.map(f => f.id === id ? { ...f, enabled: !f.enabled } : f));
  };

  const moveField = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= formFields.length) return;

    const updated = [...formFields];
    const [moved] = updated.splice(index, 1);
    updated.splice(targetIndex, 0, moved);

    // re-assign display orders
    const ordered = updated.map((f, i) => ({ ...f, display_order: i + 1 }));
    setFormFields(ordered);
  };

  const resetFormFieldsToDefault = () => {
    if (confirm('Are you sure you want to reset form fields to defaults? Any custom added fields will be replaced.')) {
      setFormFields([...DEFAULT_FORM_FIELDS]);
    }
  };

  const getContactIcon = (type: string) => {
    switch (type) {
      case 'email': return <Mail size={16} className="text-blue-600" />;
      case 'phone': return <Phone size={16} className="text-emerald-600" />;
      case 'address': return <MapPin size={16} className="text-rose-600" />;
      case 'url': return <Globe size={16} className="text-indigo-600" />;
      default: return <MessageSquare size={16} className="text-purple-600" />;
    }
  };

  return (
    <div className="space-y-8 max-w-6xl pb-16">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">Contact & Form Management</h1>
          <p className="text-slate-500 mt-1 text-sm md:text-base">
            Customize your contact information, social media channels, and dynamic contact form fields.
          </p>
        </div>

        <Button 
          onClick={handleSaveAll} 
          disabled={loading}
          className="shrink-0 flex items-center gap-2 shadow-sm"
        >
          {loading ? (
            'Saving...'
          ) : success ? (
            <>
              <Check size={16} className="text-white" /> Saved Successfully!
            </>
          ) : (
            <>
              <Send size={16} /> Save Changes
            </>
          )}
        </Button>
      </div>

      {success && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-sm font-medium flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
          <span>All changes have been successfully saved to the live site!</span>
        </div>
      )}

      {/* Tabs Navigation */}
      <div className="flex border-b border-slate-200 gap-2 bg-slate-100/70 p-1.5 rounded-2xl w-fit">
        <button
          onClick={() => setActiveTab('contact')}
          className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
            activeTab === 'contact' 
              ? 'bg-white text-blue-600 shadow-xs' 
              : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
          }`}
        >
          <Mail size={16} />
          <span>Contact Details ({contactItems.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('social')}
          className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
            activeTab === 'social' 
              ? 'bg-white text-blue-600 shadow-xs' 
              : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
          }`}
        >
          <Share2 size={16} />
          <span>Social Media ({socialItems.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('form')}
          className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
            activeTab === 'form' 
              ? 'bg-white text-blue-600 shadow-xs' 
              : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
          }`}
        >
          <Layers size={16} />
          <span>Form Fields & Page ({formFields.length})</span>
        </button>
      </div>

      {/* TAB 1: CONTACT DETAILS */}
      {activeTab === 'contact' && (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-6">
          {/* DISPLAY FORMAT TOGGLES: SHORT vs FULL */}
          <div className="bg-gradient-to-r from-blue-50/80 to-indigo-50/60 border border-blue-200/80 rounded-2xl p-5 sm:p-6">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles size={18} className="text-blue-600 shrink-0" />
              <h3 className="font-bold text-slate-900 text-base sm:text-lg">
                Contact Page Display Format (কন্টাক্ট পেজের জন্য প্রদর্শন ফরম্যাট)
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mb-5 leading-relaxed">
              এখানে আপনি নির্ধারণ করতে পারবেন <strong>কন্টাক্ট পেজে (ফর্মের পাশে)</strong> ইমেইল এবং হোয়াটসঅ্যাপ কিভাবে দেখাবে: শর্ট লেবেল (যেমন শুধু "Email" বা "WhatsApp") নাকি সম্পূর্ণ ইমেইল অ্যাড্রেস ও ফোন নম্বর। <em>(উল্লেখ্য: ফুটার সবসময় ক্লিন ও পরিচ্ছন্ন রাখতে ফুটারে স্থায়ীভাবে শর্ট লেবেল "Email" ও "WhatsApp" রাখা হয়েছে)</em>।
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Email Display Mode */}
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Contact Page Email Mode (কন্টাক্ট পেজে ইমেইল)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setEmailDisplayMode('short')}
                    className={`px-3 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border transition-all text-center ${
                      emailDisplayMode === 'short'
                        ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <span className="block font-bold">Short Label</span>
                    <span className="text-[11px] opacity-85 block mt-0.5">শুধু "Email" থাকবে</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setEmailDisplayMode('full')}
                    className={`px-3 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border transition-all text-center ${
                      emailDisplayMode === 'full'
                        ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <span className="block font-bold">Full Address</span>
                    <span className="text-[11px] opacity-85 block mt-0.5">পুরো ইমেইল শো করবে</span>
                  </button>
                </div>
                <div className="mt-3 text-xs text-slate-500 flex items-center gap-1.5 flex-wrap">
                  <span className="font-medium">কন্টাক্ট পেজে শো করবে:</span>
                  <span className="font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-100 break-all">
                    {emailDisplayMode === 'full' ? (contactItems.find(i => i.type === 'email')?.value || 'mehedihasanofficial.mkt@gmail.com') : 'Email'}
                  </span>
                </div>
              </div>

              {/* Phone / WhatsApp Display Mode */}
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Contact Page WhatsApp Mode (কন্টাক্ট পেজে হোয়াটসঅ্যাপ)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPhoneDisplayMode('short')}
                    className={`px-3 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border transition-all text-center ${
                      phoneDisplayMode === 'short'
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <span className="block font-bold">Short Label</span>
                    <span className="text-[11px] opacity-85 block mt-0.5">শুধু "WhatsApp" থাকবে</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPhoneDisplayMode('full')}
                    className={`px-3 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border transition-all text-center ${
                      phoneDisplayMode === 'full'
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <span className="block font-bold">Full Number</span>
                    <span className="text-[11px] opacity-85 block mt-0.5">পুরো নম্বর শো করবে</span>
                  </button>
                </div>
                <div className="mt-3 text-xs text-slate-500 flex items-center gap-1.5 flex-wrap">
                  <span className="font-medium">কন্টাক্ট পেজে শো করবে:</span>
                  <span className="font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 break-all">
                    {phoneDisplayMode === 'full' ? (contactItems.find(i => i.type === 'phone')?.value || '+8801895424172') : 'WhatsApp'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Custom Contact Details</h2>
              <p className="text-sm text-slate-500">
                Manage all contact methods displayed in the "Contact Information" card. Long emails display cleanly on one line.
              </p>
            </div>
            <Button 
              onClick={() => { 
                setEditingContact({ id: '', label: '', value: '', type: 'email' }); 
                setShowContactModal(true); 
              }}
              size="sm"
            >
              <Plus size={16} className="mr-1.5" /> Add Contact Detail
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {contactItems.map(item => (
              <div 
                key={item.id} 
                className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 flex items-start justify-between hover:border-slate-300 transition-colors"
              >
                <div className="flex items-start gap-3 min-w-0 pr-2">
                  <div className="p-2.5 bg-white rounded-lg border border-slate-200 shrink-0">
                    {getContactIcon(item.type)}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        {item.label}
                      </span>
                      <span className="text-[10px] bg-slate-200 text-slate-700 px-1.5 py-0.5 rounded font-medium">
                        {item.type}
                      </span>
                    </div>
                    <p className="text-base font-semibold text-slate-900 mt-0.5 truncate" title={item.value}>
                      {item.value}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => { setEditingContact(item); setShowContactModal(true); }}
                    title="Edit"
                  >
                    <Edit2 size={15} />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-red-500 hover:text-red-700 hover:bg-red-50"
                    onClick={() => deleteContactItem(item.id)}
                    title="Delete"
                  >
                    <Trash2 size={15} />
                  </Button>
                </div>
              </div>
            ))}

            {contactItems.length === 0 && (
              <div className="col-span-2 p-8 text-center text-slate-500 border border-dashed border-slate-200 rounded-xl">
                No contact details configured. Click "Add Contact Detail" to add your email, phone, Telegram, or address.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: SOCIAL MEDIA LINKS */}
      {activeTab === 'social' && (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Social Media Links</h2>
              <p className="text-sm text-slate-500">
                Add any social media platforms. Toggle active/inactive or remove unused profiles anytime.
              </p>
            </div>
            <Button 
              onClick={() => { 
                setEditingSocial({ id: '', platform: 'LinkedIn', url: '', active: true }); 
                setShowSocialModal(true); 
              }}
              size="sm"
            >
              <Plus size={16} className="mr-1.5" /> Add Social Media
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {socialItems.map(item => (
              <div 
                key={item.id} 
                className={`p-4 rounded-xl border transition-colors flex items-center justify-between ${
                  item.active ? 'bg-white border-slate-200 shadow-xs' : 'bg-slate-50 border-slate-200 opacity-60'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0 pr-2">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm shrink-0">
                    {item.platform.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-slate-900 truncate">{item.platform}</h4>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${
                        item.active ? 'bg-green-100 text-green-800' : 'bg-slate-200 text-slate-600'
                      }`}>
                        {item.active ? 'Visible' : 'Hidden'}
                      </span>
                    </div>
                    <a 
                      href={item.url.startsWith('http') ? item.url : `https://${item.url}`} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="text-xs text-slate-500 hover:text-blue-600 flex items-center gap-1 truncate mt-0.5"
                    >
                      <span className="truncate">{item.url}</span>
                      <ExternalLink size={11} className="shrink-0" />
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleSocialActive(item.id)}
                    className={`text-xs px-2.5 py-1.5 rounded-lg font-medium border ${
                      item.active 
                        ? 'border-slate-200 text-slate-600 hover:bg-slate-100' 
                        : 'border-green-300 text-green-700 bg-green-50 hover:bg-green-100'
                    }`}
                  >
                    {item.active ? 'Hide' : 'Show'}
                  </button>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => { setEditingSocial(item); setShowSocialModal(true); }}
                    title="Edit"
                  >
                    <Edit2 size={15} />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-red-500 hover:text-red-700 hover:bg-red-50"
                    onClick={() => deleteSocialItem(item.id)}
                    title="Delete"
                  >
                    <Trash2 size={15} />
                  </Button>
                </div>
              </div>
            ))}

            {socialItems.length === 0 && (
              <div className="col-span-2 p-8 text-center text-slate-500 border border-dashed border-slate-200 rounded-xl">
                No social links added. Click "Add Social Media" to connect your profiles.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: CONTACT FORM & DYNAMIC FIELDS BUILDER */}
      {activeTab === 'form' && (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-8">
          {/* Page Headings */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">
              Contact Page Header & Titles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Page Title</label>
                <Input 
                  value={pageTitle} 
                  onChange={e => setPageTitle(e.target.value)} 
                  placeholder="e.g. Let's Work Together"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Form Heading</label>
                <Input 
                  value={formConfig.formHeading} 
                  onChange={e => setFormConfig({ ...formConfig, formHeading: e.target.value })} 
                  placeholder="e.g. Send a Message"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Page Subtitle / Description</label>
              <Textarea 
                rows={2}
                value={pageSubtitle} 
                onChange={e => setPageSubtitle(e.target.value)} 
                placeholder="Ready to scale your business? Fill out the form below..."
              />
            </div>
          </div>

          {/* DYNAMIC FORM FIELDS BUILDER */}
          <div className="space-y-4 pt-4 border-t border-slate-200">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <span>Contact Form Fields Builder</span>
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-semibold">
                    {formFields.length} Fields
                  </span>
                </h2>
                <p className="text-sm text-slate-500">
                  নিজে নতুন যেকোনো ফিল্ড যোগ করুন, ডিলিট করুন, ড্রপডাউন অপশনগুলো পাইপ (|) দিয়ে সেট করুন অথবা ক্রমানুসার পরিবর্তন করুন।
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Button 
                  variant="outline"
                  size="sm"
                  onClick={resetFormFieldsToDefault}
                  title="Reset to default fields"
                >
                  Reset Defaults
                </Button>
                <Button 
                  onClick={openAddFieldModal}
                  size="sm"
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <Plus size={16} className="mr-1.5" /> + Add Form Field
                </Button>
              </div>
            </div>

            {/* List of Form Fields */}
            <div className="space-y-3">
              {formFields.map((field, idx) => (
                <div 
                  key={field.id}
                  className={`p-4 rounded-xl border transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                    field.enabled ? 'bg-white border-slate-200 shadow-xs' : 'bg-slate-50 border-slate-200 opacity-60'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {/* Move Up / Down Buttons */}
                    <div className="flex flex-col gap-1 shrink-0">
                      <button 
                        type="button"
                        onClick={() => moveField(idx, 'up')}
                        disabled={idx === 0}
                        className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded disabled:opacity-20"
                        title="Move Up"
                      >
                        <ArrowUp size={14} />
                      </button>
                      <button 
                        type="button"
                        onClick={() => moveField(idx, 'down')}
                        disabled={idx === formFields.length - 1}
                        className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded disabled:opacity-20"
                        title="Move Down"
                      >
                        <ArrowDown size={14} />
                      </button>
                    </div>

                    {/* Field Info */}
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-slate-900 text-sm md:text-base">
                          {field.label}
                        </span>
                        {field.required && (
                          <span className="text-red-500 font-bold text-sm">*</span>
                        )}
                        <span className="text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-mono font-medium">
                          type: {field.type}
                        </span>
                        <span className="text-[11px] bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-medium">
                          {field.width === 'full' ? 'Full Width (2 col)' : 'Half Width (1 col)'}
                        </span>
                        {field.isCore && (
                          <span className="text-[10px] bg-amber-50 text-amber-700 px-1.5 py-0.5 rounded font-semibold">
                            Core
                          </span>
                        )}
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                          field.enabled ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                        }`}>
                          {field.enabled ? 'Active' : 'Hidden'}
                        </span>
                      </div>

                      {/* Subtitle details: Placeholder & dropdown options preview */}
                      <div className="text-xs text-slate-500 mt-1 flex flex-wrap gap-x-4 gap-y-1">
                        {field.placeholder && (
                          <span>Placeholder: <code className="text-slate-700 bg-slate-100 px-1 rounded">{field.placeholder}</code></span>
                        )}
                        {field.type === 'select' && field.options && (
                          <div className="w-full mt-1.5 flex flex-wrap gap-1 items-center">
                            <span className="font-medium text-slate-600">Options ({parsePipeOptions(field.options).length}):</span>
                            {parsePipeOptions(field.options).map((opt, i) => (
                              <span key={i} className="inline-block bg-slate-100 border border-slate-200 px-2 py-0.5 rounded text-[11px] text-slate-800">
                                {opt}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1 self-end md:self-center shrink-0">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleFieldEnabled(field.id)}
                      className="text-xs text-slate-600 hover:text-slate-900"
                      title={field.enabled ? 'Hide from public form' : 'Show on public form'}
                    >
                      {field.enabled ? (
                        <>
                          <EyeOff size={14} className="mr-1 text-slate-400" /> Hide
                        </>
                      ) : (
                        <>
                          <Eye size={14} className="mr-1 text-emerald-600" /> Show
                        </>
                      )}
                    </Button>

                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => openEditFieldModal(field)}
                      title="Edit Field"
                    >
                      <Edit2 size={15} />
                    </Button>

                    {!field.isCore ? (
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-red-500 hover:text-red-700 hover:bg-red-50"
                        onClick={() => deleteFormField(field.id)}
                        title="Delete Field"
                      >
                        <Trash2 size={15} />
                      </Button>
                    ) : (
                      <div className="w-8" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Submission & Feedback Messages */}
          <div className="space-y-4 pt-4 border-t border-slate-200">
            <h2 className="text-lg font-bold text-slate-900">Submission & Feedback Messages</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Submit Button Text</label>
                <Input 
                  value={formConfig.submitButtonText} 
                  onChange={e => setFormConfig({ ...formConfig, submitButtonText: e.target.value })} 
                  placeholder="Send Message"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Success Title</label>
                <Input 
                  value={formConfig.successTitle} 
                  onChange={e => setFormConfig({ ...formConfig, successTitle: e.target.value })} 
                  placeholder="Message Received!"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Success Message Description</label>
              <Textarea 
                rows={2}
                value={formConfig.successMessage} 
                onChange={e => setFormConfig({ ...formConfig, successMessage: e.target.value })} 
                placeholder="Thank you! Your message has been received..."
              />
            </div>
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT FORM FIELD */}
      {showFieldModal && editingField && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-slate-200 animate-in fade-in zoom-in-95 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-lg">
                {editingField.id ? `Edit Field: ${editingField.label}` : 'Add New Contact Form Field'}
              </h3>
              <Button variant="ghost" size="icon" onClick={() => setShowFieldModal(false)}>
                <X size={18} />
              </Button>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); saveFormField(editingField); }} className="space-y-4">
              {/* Field Label */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Field Label <span className="text-red-500">*</span>
                </label>
                <Input 
                  required
                  value={editingField.label}
                  onChange={e => setEditingField({ ...editingField, label: e.target.value })}
                  placeholder="e.g. Target Country, Current ROAS, Company Size"
                />
              </div>

              {/* Field Key / Variable Name */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Field ID / Name (for submissions)
                </label>
                <Input 
                  value={editingField.name}
                  disabled={editingField.isCore}
                  onChange={e => setEditingField({ ...editingField, name: e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, '') })}
                  placeholder="e.g. target_country, current_roas"
                />
                <p className="text-xs text-slate-400 mt-1">Unique key used in inbox submissions.</p>
              </div>

              {/* Field Type */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Field Type</label>
                <select
                  disabled={editingField.isCore}
                  value={editingField.type}
                  onChange={e => setEditingField({ ...editingField, type: e.target.value as any })}
                  className="w-full rounded-lg border border-slate-300 p-2.5 text-sm bg-white disabled:bg-slate-100"
                >
                  <option value="text">Single Line Text</option>
                  <option value="select">Dropdown Menu (Select options with pipe |)</option>
                  <option value="textarea">Multi-line Text (Textarea)</option>
                  <option value="tel">Phone Number</option>
                  <option value="email">Email Address</option>
                  <option value="url">Website / URL</option>
                  <option value="number">Number</option>
                </select>
              </div>

              {/* Dropdown Options (if select) */}
              {editingField.type === 'select' && (
                <div className="p-4 bg-blue-50/50 rounded-xl border border-blue-200 space-y-2">
                  <label className="block text-sm font-bold text-slate-900">
                    Dropdown Options (পাইপ '|' দিয়ে ভাগ করুন)
                  </label>
                  <Textarea 
                    rows={3}
                    value={editingField.options || ''}
                    onChange={e => setEditingField({ ...editingField, options: e.target.value })}
                    placeholder="Under $100 | $100 - $500 | $500 - $1,000 | $1,000 - $5,000 | $5,000 - $10,000 | $10,000+"
                  />
                  <p className="text-xs text-blue-700">
                    প্রতিটি অপশনকে পাইপ ( <strong>|</strong> ) চিহ্ন দিয়ে ভাগ করুন। যেমন: <br />
                    <code>Under $100 | $100 - $500 | $500 - $1,000 | $1,000 - $5,000 | $5,000+</code>
                  </p>

                  {/* Real-time Preview of options */}
                  {editingField.options && (
                    <div className="mt-2 pt-2 border-t border-blue-200">
                      <span className="text-xs font-semibold text-slate-700 block mb-1">Preview of Options:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {parsePipeOptions(editingField.options).map((opt, i) => (
                          <span key={i} className="inline-block bg-white text-slate-800 text-xs px-2 py-0.5 rounded border border-blue-300 shadow-2xs font-medium">
                            {opt}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Placeholder */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Placeholder Text</label>
                <Input 
                  value={editingField.placeholder || ''}
                  onChange={e => setEditingField({ ...editingField, placeholder: e.target.value })}
                  placeholder="e.g. Enter your target audience..."
                />
              </div>

              {/* Width / Grid Layout */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Field Layout Width</label>
                <div className="grid grid-cols-2 gap-3">
                  <label className={`p-3 rounded-xl border flex items-center gap-2 cursor-pointer text-sm font-medium ${
                    editingField.width === 'half' ? 'border-blue-600 bg-blue-50 text-blue-900' : 'border-slate-200 text-slate-700'
                  }`}>
                    <input 
                      type="radio" 
                      name="fieldWidth"
                      checked={editingField.width === 'half'}
                      onChange={() => setEditingField({ ...editingField, width: 'half' })}
                      className="text-blue-600"
                    />
                    <span>1 Column (Half Width)</span>
                  </label>

                  <label className={`p-3 rounded-xl border flex items-center gap-2 cursor-pointer text-sm font-medium ${
                    editingField.width === 'full' ? 'border-blue-600 bg-blue-50 text-blue-900' : 'border-slate-200 text-slate-700'
                  }`}>
                    <input 
                      type="radio" 
                      name="fieldWidth"
                      checked={editingField.width === 'full'}
                      onChange={() => setEditingField({ ...editingField, width: 'full' })}
                      className="text-blue-600"
                    />
                    <span>2 Columns (Full Width)</span>
                  </label>
                </div>
              </div>

              {/* Checkboxes: Required and Enabled */}
              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="checkbox"
                    checked={editingField.required}
                    disabled={editingField.isCore && (editingField.name === 'name' || editingField.name === 'email' || editingField.name === 'message')}
                    onChange={e => setEditingField({ ...editingField, required: e.target.checked })}
                    className="h-4 w-4 rounded text-blue-600"
                  />
                  <span className="text-sm font-medium text-slate-700">Required Field</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="checkbox"
                    checked={editingField.enabled}
                    disabled={editingField.isCore && (editingField.name === 'name' || editingField.name === 'email' || editingField.name === 'message')}
                    onChange={e => setEditingField({ ...editingField, enabled: e.target.checked })}
                    className="h-4 w-4 rounded text-blue-600"
                  />
                  <span className="text-sm font-medium text-slate-700">Visible on Form</span>
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <Button type="button" variant="outline" onClick={() => setShowFieldModal(false)}>Cancel</Button>
                <Button type="submit">Save Field</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT CONTACT DETAIL */}
      {showContactModal && editingContact && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200 animate-in fade-in zoom-in-95">
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-lg">
                {editingContact.id ? 'Edit Contact Detail' : 'Add Contact Detail'}
              </h3>
              <Button variant="ghost" size="icon" onClick={() => setShowContactModal(false)}>
                <X size={18} />
              </Button>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); saveContactItem(editingContact); }} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Type of Contact</label>
                <select
                  value={editingContact.type}
                  onChange={e => setEditingContact({ ...editingContact, type: e.target.value as any })}
                  className="w-full rounded-lg border border-slate-300 p-2.5 text-sm bg-white"
                >
                  <option value="email">Email Address</option>
                  <option value="phone">Phone / WhatsApp</option>
                  <option value="address">Address / Office Location</option>
                  <option value="url">Website / Booking Link</option>
                  <option value="other">Other (Telegram, Skype, etc.)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Label</label>
                <Input 
                  required
                  value={editingContact.label}
                  onChange={e => setEditingContact({ ...editingContact, label: e.target.value })}
                  placeholder="e.g. Email, WhatsApp, Telegram, Office"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Value / Address</label>
                <Input 
                  required
                  value={editingContact.value}
                  onChange={e => setEditingContact({ ...editingContact, value: e.target.value })}
                  placeholder="e.g. hello@example.com, +1 234 567 890, @telegram_id"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <Button type="button" variant="outline" onClick={() => setShowContactModal(false)}>Cancel</Button>
                <Button type="submit">Save Detail</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT SOCIAL LINK */}
      {showSocialModal && editingSocial && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200 animate-in fade-in zoom-in-95">
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-lg">
                {editingSocial.id ? 'Edit Social Link' : 'Add Social Link'}
              </h3>
              <Button variant="ghost" size="icon" onClick={() => setShowSocialModal(false)}>
                <X size={18} />
              </Button>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); saveSocialItem(editingSocial); }} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Platform</label>
                <Input 
                  required
                  value={editingSocial.platform}
                  onChange={e => setEditingSocial({ ...editingSocial, platform: e.target.value })}
                  placeholder="e.g. LinkedIn, Twitter / X, TikTok, GitHub"
                  list="popular-platforms"
                />
                <datalist id="popular-platforms">
                  {POPULAR_PLATFORMS.map(p => <option key={p} value={p} />)}
                </datalist>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Profile / Channel URL</label>
                <Input 
                  required
                  type="url"
                  value={editingSocial.url}
                  onChange={e => setEditingSocial({ ...editingSocial, url: e.target.value })}
                  placeholder="https://..."
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input 
                  type="checkbox"
                  id="socialActive"
                  checked={editingSocial.active}
                  onChange={e => setEditingSocial({ ...editingSocial, active: e.target.checked })}
                  className="h-4 w-4 rounded text-blue-600"
                />
                <label htmlFor="socialActive" className="text-sm font-medium text-slate-700">
                  Visible on site
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <Button type="button" variant="outline" onClick={() => setShowSocialModal(false)}>Cancel</Button>
                <Button type="submit">Save Link</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
