import { apiFetch } from '../../lib/api';
import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  Mail,
  Phone,
  MapPin,
  Globe,
  MessageSquare,
  Share2,
  Send,
  Clock,
} from 'lucide-react';
import {
  FormFieldItem,
  ContactItem,
  SocialItem,
  FormConfig,
  DEFAULT_FORM_FIELDS,
  DEFAULT_FORM_CONFIG,
  parsePipeOptions,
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
    if (settings.contact_details_list) {
      try {
        setContactItems(JSON.parse(settings.contact_details_list));
      } catch (e) {
        fallbackContacts(settings);
      }
    } else {
      fallbackContacts(settings);
    }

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

    if (settings.contact_form_config) {
      try {
        const parsedConfig = JSON.parse(settings.contact_form_config);
        setFormConfig({
          formHeading: parsedConfig.formHeading || DEFAULT_FORM_CONFIG.formHeading,
          submitButtonText:
            parsedConfig.submitButtonText || DEFAULT_FORM_CONFIG.submitButtonText,
          successTitle: parsedConfig.successTitle || DEFAULT_FORM_CONFIG.successTitle,
          successMessage: parsedConfig.successMessage || DEFAULT_FORM_CONFIG.successMessage,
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
      setFormData((prev) => ({
        ...prev,
        service: serviceParam,
        message:
          prev.message ||
          `Hi Mehedi, I am interested in getting started with your "${serviceParam}" service package. Please let me know how we can proceed.`,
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
      list.push({
        id: 'c-default-email',
        label: 'Email',
        value: 'mehedihasanofficial.mkt@gmail.com',
        type: 'email',
      });
      list.push({
        id: 'c-default-phone',
        label: 'WhatsApp',
        value: '+8801895424172',
        type: 'phone',
      });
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
        {
          id: 's-li',
          platform: 'LinkedIn',
          url: 'https://www.linkedin.com/in/mehedihasanofficial-mkt/',
          active: true,
        },
        {
          id: 's-fb',
          platform: 'Facebook',
          url: 'https://www.facebook.com/mehedihasanofficial.mkt/',
          active: true,
        },
        {
          id: 's-ig',
          platform: 'Instagram',
          url: 'https://www.instagram.com/mehedihasanofficial.mkt/',
          active: true,
        },
        {
          id: 's-yt',
          platform: 'YouTube',
          url: 'https://www.youtube.com/@mehedihasanofficial-mkt',
          active: true,
        }
      );
    }
    setSocialItems(list);
  };

  const fallbackFormFields = (data: Record<string, string>) => {
    let fields = [...DEFAULT_FORM_FIELDS];
    if (data.contact_form_config) {
      try {
        const parsed = JSON.parse(data.contact_form_config);
        fields = fields.map((f) => {
          if (f.name === 'phone') {
            return { ...f, enabled: parsed.showPhone !== false, required: !!parsed.reqPhone };
          }
          if (f.name === 'business') {
            return {
              ...f,
              enabled: parsed.showBusiness !== false,
              required: !!parsed.reqBusiness,
            };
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
              options: parsedOpts.length > 0 ? parsedOpts.join(' | ') : f.options,
            };
          }
          return f;
        });
      } catch (e) {}
    }
    setFormFields(fields);
  };

  const handleInputChange = (fieldName: string, value: string) => {
    setFormData((prev) => ({ ...prev, [fieldName]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const payload: Record<string, any> = {
        name: formData.name || '',
        email: formData.email || '',
        phone: formData.phone || '',
        business: formData.business || '',
        website: formData.website || '',
        budget: formData.budget || '',
        message: formData.message || '',
        custom_fields: {} as Record<string, string>,
      };

      Object.entries(formData).forEach(([key, val]) => {
        if (
          !['name', 'email', 'phone', 'business', 'website', 'budget', 'message'].includes(key)
        ) {
          payload.custom_fields[key] = val;
          payload[key] = val;
        }
      });

      const res = await apiFetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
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
      case 'email':
        return <Mail size={20} />;
      case 'phone':
        return <Phone size={20} />;
      case 'address':
        return <MapPin size={20} />;
      case 'url':
        return <Globe size={20} />;
      default:
        return <MessageSquare size={20} />;
    }
  };

  const pageTitle = settings.contact_page_title || "Let's Work Together";
  const pageSubtitle =
    settings.contact_page_subtitle ||
    "Ready to scale your Facebook Ads and fix Conversion API tracking? Fill out the form below and I'll get back to you within 24 hours.";

  const activeFormFields = formFields.filter((f) => f.enabled !== false);

  return (
    <div className="bg-[#ffffff] min-h-screen">
      {/* Page Header */}
      <section className="py-16 sm:py-24 bg-[#ffffff] border-b border-[#a9bddd]/45 relative overflow-hidden">
        <span
          className="kf-blob"
          style={{
            width: '170px',
            height: '170px',
            background: 'var(--ink-faint)',
            top: '8%',
            right: '8%',
            animationDuration: '10s',
          }}
        />
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 relative z-10">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="eyebrow mb-4"
            >
              {settings.contact_badge || 'Direct Communication & Inquiries'}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="display-l mb-6"
            >
              {pageTitle}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="body-lead max-w-2xl"
            >
              {pageSubtitle}
            </motion.p>
          </div>
        </div>
      </section>

      {/* Contact Layout */}
      <section className="py-16 sm:py-24 bg-[#f2f5fa]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Contact Info Cards */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="lg:col-span-5 flex flex-col gap-4"
            >
              {(() => {
                const emailItem =
                  contactItems.find((i) => i.type === 'email') ||
                  (settings.contact_email
                    ? {
                        id: 'c-email',
                        label: 'Email',
                        value: settings.contact_email,
                        type: 'email',
                      }
                    : {
                        id: 'def-email',
                        label: 'Email',
                        value: 'mehedihasanofficial.mkt@gmail.com',
                        type: 'email',
                      });
                const phoneItem =
                  contactItems.find((i) => i.type === 'phone') ||
                  (settings.contact_phone
                    ? {
                        id: 'c-phone',
                        label: 'WhatsApp / Phone',
                        value: settings.contact_phone,
                        type: 'phone',
                      }
                    : {
                        id: 'def-phone',
                        label: 'WhatsApp / Phone',
                        value: '+8801895424172',
                        type: 'phone',
                      });

                const otherItems = contactItems.filter(
                  (i) => i.type !== 'email' && i.type !== 'phone'
                );

                const emailDisplayMode = settings.contact_email_display || 'short';
                const phoneDisplayMode = settings.contact_phone_display || 'short';

                let socials: { platform: string; url: string }[] = [];
                if (socialItems.length > 0) {
                  socials = socialItems
                    .filter((s) => s.active !== false && s.url && s.url !== '#')
                    .map((s) => ({ platform: s.platform, url: s.url }));
                }
                if (socials.length === 0) {
                  if (settings.facebook_url && settings.facebook_url !== '#')
                    socials.push({ platform: 'Facebook', url: settings.facebook_url });
                  if (settings.instagram_url && settings.instagram_url !== '#')
                    socials.push({ platform: 'Instagram', url: settings.instagram_url });
                  if (settings.linkedin_url && settings.linkedin_url !== '#')
                    socials.push({ platform: 'LinkedIn', url: settings.linkedin_url });
                  if (settings.youtube_url && settings.youtube_url !== '#')
                    socials.push({ platform: 'YouTube', url: settings.youtube_url });
                  if (settings.whatsapp_url && settings.whatsapp_url !== '#')
                    socials.push({ platform: 'WhatsApp', url: settings.whatsapp_url });
                }

                if (socials.length === 0) {
                  socials.push(
                    {
                      platform: 'Facebook',
                      url: 'https://www.facebook.com/mehedihasanofficial.mkt/',
                    },
                    {
                      platform: 'Instagram',
                      url: 'https://www.instagram.com/mehedihasanofficial.mkt/',
                    },
                    {
                      platform: 'LinkedIn',
                      url: 'https://www.linkedin.com/in/mehedihasanofficial-mkt/',
                    },
                    {
                      platform: 'YouTube',
                      url: 'https://www.youtube.com/@mehedihasanofficial-mkt',
                    }
                  );
                }

                return (
                  <>
                    {emailItem && (
                      <div className="bg-[#ffffff] p-5 sm:p-6 rounded-xl border border-[#a9bddd]/60 hover:border-[#1e3a6e] transition-all flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-[#0e1f4a] text-[#e9b85c] flex items-center justify-center shrink-0">
                          <Mail size={20} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="eyebrow !text-[11px]">Email</p>
                          <a
                            href={`mailto:${emailItem.value}`}
                            className="text-[#1e3a6e] font-bold text-base sm:text-lg hover:text-[#e8552e] transition-colors inline-block mt-0.5 break-all"
                            title={emailItem.value}
                          >
                            {emailDisplayMode === 'full' ? emailItem.value : 'Email'}
                          </a>
                        </div>
                      </div>
                    )}

                    {phoneItem && (
                      <div className="bg-[#ffffff] p-5 sm:p-6 rounded-xl border border-[#a9bddd]/60 hover:border-[#1e3a6e] transition-all flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-[#0e1f4a] text-[#e9b85c] flex items-center justify-center shrink-0">
                          <MessageSquare size={20} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="eyebrow !text-[11px]">WhatsApp / Phone</p>
                          <a
                            href={`https://wa.me/${phoneItem.value.replace(/[^0-9]/g, '')}`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[#1e3a6e] font-bold text-base sm:text-lg hover:text-[#e8552e] transition-colors inline-block mt-0.5"
                            title={phoneItem.value}
                          >
                            {phoneDisplayMode === 'full' ? phoneItem.value : 'WhatsApp'}
                          </a>
                        </div>
                      </div>
                    )}

                    <div className="bg-[#ffffff] p-5 sm:p-6 rounded-xl border border-[#a9bddd]/60 hover:border-[#1e3a6e] transition-all">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-[#0e1f4a] text-[#e9b85c] flex items-center justify-center shrink-0 mt-0.5">
                          <Share2 size={20} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="eyebrow !text-[11px] mb-2.5">Social Media</p>
                          <div className="flex flex-wrap items-center gap-2">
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

                    <div className="bg-[#ffffff] p-5 sm:p-6 rounded-xl border border-[#a9bddd]/60 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[#0e1f4a] text-[#e9b85c] flex items-center justify-center shrink-0">
                        <MapPin size={20} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="eyebrow !text-[11px]">Location</p>
                        <p className="text-[#1e3a6e] font-bold text-base sm:text-lg mt-0.5">
                          {settings.contact_location || 'Bangladesh'}
                        </p>
                      </div>
                    </div>

                    <div className="bg-[#ffffff] p-5 sm:p-6 rounded-xl border border-[#a9bddd]/60 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[#0e1f4a] text-[#e9b85c] flex items-center justify-center shrink-0">
                        <Clock size={20} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="eyebrow !text-[11px]">Response</p>
                        <p className="text-[#1e3a6e] font-bold text-base sm:text-lg mt-0.5">
                          {settings.contact_response_time || 'Within 24 hours'}
                        </p>
                      </div>
                    </div>

                    {otherItems.map((item) => (
                      <div
                        key={item.id}
                        className="bg-[#ffffff] p-5 sm:p-6 rounded-xl border border-[#a9bddd]/60 flex items-center gap-4"
                      >
                        <div className="w-12 h-12 rounded-xl bg-[#0e1f4a] text-[#e9b85c] flex items-center justify-center shrink-0">
                          {getContactIcon(item.type)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="eyebrow !text-[11px]">{item.label}</p>
                          <p className="text-[#1e3a6e] font-bold text-base sm:text-lg mt-0.5 break-all">
                            {item.value}
                          </p>
                        </div>
                      </div>
                    ))}
                  </>
                );
              })()}
            </motion.div>

            {/* Right Column: Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="lg:col-span-7"
            >
              <div className="bg-[#ffffff] p-6 sm:p-9 md:p-10 rounded-xl border border-[#a9bddd]/60 shadow-[0_16px_40px_-24px_rgba(14,31,74,0.22)]">
                {success ? (
                  <div className="text-center py-12">
                    <div className="inline-flex h-16 w-16 bg-[#f2f5fa] rounded-full items-center justify-center text-[#e8552e] mb-6 border border-[#a9bddd]">
                      <CheckCircle2 size={32} />
                    </div>
                    <h3 className="heading-lg mb-2">
                      {formConfig.successTitle || 'Message Received!'}
                    </h3>
                    <p className="text-[#5b7cb8] mb-8 max-w-md mx-auto">
                      {formConfig.successMessage ||
                        "Thank you! Your message has been received. I'll get back to you as soon as possible."}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSuccess(false)}
                      className="btn-kf btn-kf-primary"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="border-b border-dashed border-[#a9bddd] pb-4">
                      <h2 className="heading-lg !text-2xl">
                        {formConfig.formHeading || 'Send a Message'}
                      </h2>
                    </div>

                    {error && (
                      <div className="p-4 bg-[#e8552e]/10 border border-[#e8552e]/30 text-[#e8552e] rounded-lg text-sm font-medium">
                        {error}
                      </div>
                    )}

                    <div className="grid md:grid-cols-2 gap-5">
                      {activeFormFields.map((field) => {
                        const isFullWidth = field.width === 'full' || field.type === 'textarea';
                        const colSpanClass = isFullWidth ? 'md:col-span-2' : 'md:col-span-1';
                        const val = formData[field.name] || '';

                        return (
                          <div key={field.id} className={colSpanClass}>
                            <label className="block text-sm font-semibold text-[#1e3a6e] mb-1.5">
                              {field.label}{' '}
                              {field.required && <span className="text-[#e8552e]">*</span>}
                            </label>

                            {field.type === 'select' ? (
                              <select
                                name={field.name}
                                value={val}
                                required={field.required}
                                onChange={(e) => handleInputChange(field.name, e.target.value)}
                                className="flex h-11 w-full rounded-lg border border-[#a9bddd] bg-[#ffffff] px-3.5 py-2 text-sm text-[#1e3a6e] focus:outline-none focus:border-[#1e3a6e] transition-colors"
                              >
                                <option value="">
                                  {field.placeholder || `Select ${field.label}`}
                                </option>
                                {parsePipeOptions(field.options).map((opt, i) => (
                                  <option key={i} value={opt}>
                                    {opt}
                                  </option>
                                ))}
                              </select>
                            ) : field.type === 'textarea' ? (
                              <textarea
                                name={field.name}
                                value={val}
                                required={field.required}
                                rows={5}
                                placeholder={field.placeholder || ''}
                                onChange={(e) => handleInputChange(field.name, e.target.value)}
                                className="flex w-full rounded-lg border border-[#a9bddd] bg-[#ffffff] px-3.5 py-3 text-sm text-[#1e3a6e] placeholder:text-[#a9bddd] focus:outline-none focus:border-[#1e3a6e] transition-colors"
                              />
                            ) : (
                              <input
                                type={field.type}
                                name={field.name}
                                value={val}
                                required={field.required}
                                placeholder={field.placeholder || ''}
                                onChange={(e) => handleInputChange(field.name, e.target.value)}
                                className="flex h-11 w-full rounded-lg border border-[#a9bddd] bg-[#ffffff] px-3.5 py-2 text-sm text-[#1e3a6e] placeholder:text-[#a9bddd] focus:outline-none focus:border-[#1e3a6e] transition-colors"
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-kf btn-kf-primary w-full !py-4 disabled:opacity-60"
                    >
                      {loading ? (
                        'Sending...'
                      ) : (
                        <>
                          <Send size={16} />
                          <span>{formConfig.submitButtonText || 'Send Message'}</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
