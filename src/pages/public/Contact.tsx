import { apiFetch } from '../../lib/api';
import React, { useState, useEffect } from 'react';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { Textarea } from '@/src/components/ui/Textarea';
import { 
  CheckCircle2, Mail, Phone, MapPin, Globe, MessageSquare, 
  ExternalLink, Share2, Send, Clock, Sparkles
} from 'lucide-react';
import { 
  FormFieldItem, ContactItem, SocialItem, FormConfig,
  DEFAULT_FORM_FIELDS, DEFAULT_FORM_CONFIG, parsePipeOptions 
} from '@/src/types/contact';
import { SocialButton } from '@/src/components/common/SocialButton';
import { motion } from 'framer-motion';
import { useSettings } from '@/src/context/SettingsContext';

export default function Contact() {
  const [formData, setFormData] = useState<Record<string, string>>({});
  const { settings } = useSettings();
  const [contactItems, setContactItems] = useState<ContactItem[]>([]);
  const [socialItems, setSocialItems] = useState<SocialItem[]>([]);
  const [formFields, setFormFields] = useState<FormFieldItem[]>(DEFAULT_FORM_FIELDS);
  const [formConfig, setFormConfig] = useState<FormConfig>(DEFAULT_FORM_CONFIG);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // Contact items
    if (settings.contact_details_list) {
      try {
        setContactItems(JSON.parse(settings.contact_details_list));
      } catch (e) {
        fallbackContacts(settings);
      }
    } else {
      fallbackContacts(settings);
    }

    // Social items
    if (settings.social_links_list) {
      try {
        const parsed = JSON.parse(settings.social_links_list);
        setSocialItems(parsed.filter((s: SocialItem) => s.active !== false));
      } catch (e) {
        fallbackSocials(settings);
      }
    } else {
      fallbackSocials(settings);
    }

    // Form Fields
    if (settings.contact_form_fields) {
      try {
        const parsedFields: FormFieldItem[] = JSON.parse(settings.contact_form_fields);
        parsedFields.sort((a, b) => (a.display_order || 0) - (b.display_order || 0));
        setFormFields(parsedFields);
      } catch (e) {
        fallbackFormFields(settings);
      }
    } else {
      fallbackFormFields(settings);
    }

    // Form Config (Headings & Messages)
    if (settings.contact_form_config) {
      try {
        const parsedConfig = JSON.parse(settings.contact_form_config);
        setFormConfig({
          formHeading: parsedConfig.formHeading || DEFAULT_FORM_CONFIG.formHeading,
          submitButtonText: parsedConfig.submitButtonText || DEFAULT_FORM_CONFIG.submitButtonText,
          successTitle: parsedConfig.successTitle || DEFAULT_FORM_CONFIG.successTitle,
          successMessage: parsedConfig.successMessage || DEFAULT_FORM_CONFIG.successMessage
        });
      } catch (e) {
        setFormConfig(DEFAULT_FORM_CONFIG);
      }
    }
  }, [settings]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get('service');
    if (serviceParam) {
      setFormData(prev => ({
        ...prev,
        service: serviceParam,
        message: prev.message || `Hi Mehedi, I am interested in getting started with your "${serviceParam}" service package. Please let me know how we can proceed.`
      }));
    }
  }, []);

  const fallbackContacts = (data: Record<string, string>) => {
    const list: ContactItem[] = [];
    if (data.contact_email) {
      list.push({ id: 'c-email', label: 'Email', value: data.contact_email, type: 'email' });
    }
    if (data.contact_phone) {
      list.push({ id: 'c-phone', label: 'WhatsApp', value: data.contact_phone, type: 'phone' });
    }
    if (list.length === 0) {
      list.push({ id: 'c-default-email', label: 'Email', value: 'mehedihasanofficial.mkt@gmail.com', type: 'email' });
      list.push({ id: 'c-default-phone', label: 'WhatsApp', value: '+8801895424172', type: 'phone' });
    }
    setContactItems(list);
  };

  const fallbackSocials = (data: Record<string, string>) => {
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

  const fallbackFormFields = (data: Record<string, string>) => {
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
        // default
      }
    }
    setFormFields(fields);
  };

  const handleInputChange = (fieldName: string, value: string) => {
    setFormData(prev => ({ ...prev, [fieldName]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      // Standardize payload for root compatibility + custom fields dictionary
      const payload: Record<string, any> = {
        name: formData.name || '',
        email: formData.email || '',
        phone: formData.phone || '',
        business: formData.business || '',
        website: formData.website || '',
        budget: formData.budget || '',
        message: formData.message || '',
        custom_fields: {} as Record<string, string>
      };

      // Add all submitted fields
      Object.entries(formData).forEach(([key, val]) => {
        if (!['name', 'email', 'phone', 'business', 'website', 'budget', 'message'].includes(key)) {
          payload.custom_fields[key] = val;
          payload[key] = val;
        }
      });

      const res = await apiFetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      const data = await res.json();
      if (res.ok && data.success) {
        setSuccess(true);
        setFormData({});
      } else {
        setError(data.error || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getContactIcon = (type: string) => {
    switch (type) {
      case 'email': return <Mail size={20} />;
      case 'phone': return <Phone size={20} />;
      case 'address': return <MapPin size={20} />;
      case 'url': return <Globe size={20} />;
      default: return <MessageSquare size={20} />;
    }
  };

  const getContactHref = (item: ContactItem) => {
    if (item.type === 'email') return `mailto:${item.value}`;
    if (item.type === 'phone') return `tel:${item.value}`;
    if (item.type === 'url') return item.value.startsWith('http') ? item.value : `https://${item.value}`;
    return null;
  };

  const pageTitle = settings.contact_page_title || "Let's Work Together";
  const pageSubtitle = settings.contact_page_subtitle || "Ready to scale your business? Fill out the form below and I'll get back to you within 24 hours.";

  // Only render active/enabled form fields
  const activeFormFields = formFields.filter(f => f.enabled !== false);

  return (
    <div className="py-12 sm:py-16 md:py-24 bg-slate-50 min-h-screen relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-emerald-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-semibold mb-3.5 shadow-xs"
          >
            <Sparkles size={14} className="text-emerald-600" />
            <span>{settings.contact_badge || 'Direct Communication & Inquiries'}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 mb-3 sm:mb-4 tracking-tight"
          >
            {pageTitle}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-600 leading-relaxed"
          >
            {pageSubtitle}
          </motion.p>
        </div>

        {/* 12-Column Responsive Layout: Left 5 cols (spacious Contact Info), Right 7 cols (Form) */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Left Column: Contact Cards matching Screenshot 2 */}
          <motion.div 
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 flex flex-col gap-4 sm:gap-5"
          >
            {(() => {
              const emailItem = contactItems.find(i => i.type === 'email') || (settings.contact_email ? { id: 'c-email', label: 'Email', value: settings.contact_email, type: 'email' } : { id: 'def-email', label: 'Email', value: 'mehedihasanofficial.mkt@gmail.com', type: 'email' });
              const phoneItem = contactItems.find(i => i.type === 'phone') || (settings.contact_phone ? { id: 'c-phone', label: 'WhatsApp / Phone', value: settings.contact_phone, type: 'phone' } : { id: 'def-phone', label: 'WhatsApp / Phone', value: '+8801895424172', type: 'phone' });
              
              const otherItems = contactItems.filter(i => i.type !== 'email' && i.type !== 'phone');

              const emailDisplayMode = settings.contact_email_display || 'short';
              const phoneDisplayMode = settings.contact_phone_display || 'short';

              // Build comprehensive list of social platforms for the official B&W buttons
              let socials: { platform: string; url: string }[] = [];
              if (socialItems.length > 0) {
                socials = socialItems.filter(s => s.active !== false && s.url && s.url !== '#').map(s => ({ platform: s.platform, url: s.url }));
              }
              if (socials.length === 0) {
                if (settings.facebook_url && settings.facebook_url !== '#') socials.push({ platform: 'Facebook', url: settings.facebook_url });
                if (settings.instagram_url && settings.instagram_url !== '#') socials.push({ platform: 'Instagram', url: settings.instagram_url });
                if (settings.linkedin_url && settings.linkedin_url !== '#') socials.push({ platform: 'LinkedIn', url: settings.linkedin_url });
                if (settings.youtube_url && settings.youtube_url !== '#') socials.push({ platform: 'YouTube', url: settings.youtube_url });
                if (settings.whatsapp_url && settings.whatsapp_url !== '#') socials.push({ platform: 'WhatsApp', url: settings.whatsapp_url });
              }

              // Ensure base social profiles are available if none specified
              if (socials.length === 0) {
                socials.push(
                  { platform: 'Facebook', url: 'https://www.facebook.com/mehedihasanofficial.mkt/' },
                  { platform: 'Instagram', url: 'https://www.instagram.com/mehedihasanofficial.mkt/' },
                  { platform: 'LinkedIn', url: 'https://www.linkedin.com/in/mehedihasanofficial-mkt/' },
                  { platform: 'YouTube', url: 'https://www.youtube.com/@mehedihasanofficial-mkt' }
                );
              }

              return (
                <>
                  {/* Card 1: EMAIL */}
                  {emailItem && (
                    <div className="bg-white p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-2xs hover:shadow-sm hover:border-slate-300 transition-all flex items-center gap-4 sm:gap-5">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100/70">
                        <Mail size={22} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 font-heading">
                          EMAIL
                        </p>
                        <a 
                          href={`mailto:${emailItem.value}`}
                          className="text-slate-900 font-bold text-base sm:text-lg hover:text-emerald-600 transition-colors inline-block mt-0.5 break-all"
                          title={emailItem.value}
                        >
                          {emailDisplayMode === 'full' ? emailItem.value : 'Email'}
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Card 2: WHATSAPP / PHONE */}
                  {phoneItem && (
                    <div className="bg-white p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-2xs hover:shadow-sm hover:border-slate-300 transition-all flex items-center gap-4 sm:gap-5">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100/70">
                        <MessageSquare size={22} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 font-heading">
                          WHATSAPP / PHONE
                        </p>
                        <a 
                          href={`https://wa.me/${phoneItem.value.replace(/[^0-9]/g, '')}`}
                          target="_blank"
                          rel="noreferrer"
                          className="text-slate-900 font-bold text-base sm:text-lg hover:text-emerald-600 transition-colors inline-block mt-0.5"
                          title={phoneItem.value}
                        >
                          {phoneDisplayMode === 'full' ? phoneItem.value : 'WhatsApp'}
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Card 3: SOCIAL MEDIA matching Screenshot 2 */}
                  <div className="bg-white p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-2xs hover:shadow-sm hover:border-slate-300 transition-all">
                    <div className="flex items-start gap-4 sm:gap-5">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100/70 mt-0.5">
                        <Share2 size={22} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 font-heading mb-2.5">
                          SOCIAL MEDIA
                        </p>
                        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                          {socials.map((social, idx) => (
                            <SocialButton 
                              key={idx} 
                              platform={social.platform} 
                              url={social.url} 
                              variant="light" 
                              size="md" 
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card 4: LOCATION */}
                  <div className="bg-white p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-2xs hover:shadow-sm hover:border-slate-300 transition-all flex items-center gap-4 sm:gap-5">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100/70">
                      <MapPin size={22} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 font-heading">
                        LOCATION
                      </p>
                      <p className="text-slate-900 font-bold text-base sm:text-lg mt-0.5">
                        {settings.contact_location || "Bangladesh"}
                      </p>
                    </div>
                  </div>

                  {/* Card 5: RESPONSE */}
                  <div className="bg-white p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-2xs hover:shadow-sm hover:border-slate-300 transition-all flex items-center gap-4 sm:gap-5">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100/70">
                      <Clock size={22} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 font-heading">
                        RESPONSE
                      </p>
                      <p className="text-slate-900 font-bold text-base sm:text-lg mt-0.5">
                        {settings.contact_response_time || "Within 24 hours"}
                      </p>
                    </div>
                  </div>

                  {/* Any additional custom contact items */}
                  {otherItems.map(item => (
                    <div key={item.id} className="bg-white p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-2xs hover:shadow-sm hover:border-slate-300 transition-all flex items-center gap-4 sm:gap-5">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100/70">
                        {getContactIcon(item.type)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 font-heading">
                          {item.label}
                        </p>
                        <p className="text-slate-900 font-bold text-base sm:text-lg mt-0.5 break-all">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  ))}
                </>
              );
            })()}
          </motion.div>

          {/* Right Column: Dynamic Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="bg-white p-5 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              {success ? (
                <div className="text-center py-12">
                  <div className="inline-flex h-16 w-16 bg-emerald-100 rounded-full items-center justify-center text-emerald-600 mb-6">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">
                    {formConfig.successTitle || 'Message Received!'}
                  </h3>
                  <p className="text-slate-600 mb-8 max-w-md mx-auto">
                    {formConfig.successMessage || "Thank you! Your message has been received. I'll get back to you as soon as possible."}
                  </p>
                  <Button onClick={() => setSuccess(false)}>Send Another Message</Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="border-b border-slate-100 pb-4">
                    <h2 className="text-xl font-bold text-slate-900">
                      {formConfig.formHeading || 'Send a Message'}
                    </h2>
                  </div>

                  {error && (
                    <div className="p-4 bg-red-50 text-red-700 rounded-xl text-sm font-medium">
                      {error}
                    </div>
                  )}
                  
                  {/* Dynamic Form Fields Grid */}
                  <div className="grid md:grid-cols-2 gap-6">
                    {activeFormFields.map(field => {
                      const isFullWidth = field.width === 'full' || field.type === 'textarea';
                      const colSpanClass = isFullWidth ? 'md:col-span-2' : 'md:col-span-1';
                      const val = formData[field.name] || '';

                      return (
                        <div key={field.id} className={colSpanClass}>
                          <label className="block text-sm font-medium text-slate-700 mb-1.5">
                            {field.label} {field.required && <span className="text-red-500">*</span>}
                          </label>

                          {/* Field rendering based on type */}
                          {field.type === 'select' ? (
                            <select
                              name={field.name}
                              value={val}
                              required={field.required}
                              onChange={e => handleInputChange(field.name, e.target.value)}
                              className="flex h-10 w-full rounded-md border border-slate-300 bg-transparent px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent"
                            >
                              <option value="">{field.placeholder || `Select ${field.label}`}</option>
                              {parsePipeOptions(field.options).map((opt, i) => (
                                <option key={i} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          ) : field.type === 'textarea' ? (
                            <Textarea
                              name={field.name}
                              value={val}
                              required={field.required}
                              rows={5}
                              placeholder={field.placeholder || ''}
                              onChange={e => handleInputChange(field.name, e.target.value)}
                            />
                          ) : (
                            <Input
                              type={field.type}
                              name={field.name}
                              value={val}
                              required={field.required}
                              placeholder={field.placeholder || ''}
                              onChange={e => handleInputChange(field.name, e.target.value)}
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full text-base font-semibold shadow-sm" 
                    disabled={loading}
                  >
                    {loading ? (
                      'Sending...'
                    ) : (
                      <>
                        <Send size={16} className="mr-2" />
                        {formConfig.submitButtonText || 'Send Message'}
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
