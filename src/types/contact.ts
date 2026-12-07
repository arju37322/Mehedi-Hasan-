export interface FormFieldItem {
  id: string;
  name: string; // key in form submission (e.g., "name", "email", "phone", "business", "website", "budget", "target_market")
  label: string; // Display label (e.g., "Full Name", "Phone / WhatsApp", "Monthly Ad Budget")
  type: 'text' | 'email' | 'tel' | 'url' | 'number' | 'select' | 'textarea';
  placeholder?: string;
  required: boolean;
  enabled: boolean;
  isCore?: boolean; // Core fields (name, email, message) cannot be deleted, but label/placeholder can be customized
  options?: string; // For select/dropdown: options separated by pipe '|' (e.g. "Under $100 | $100 - $500 | $500+")
  width: 'half' | 'full'; // 'half' (1 col) or 'full' (2 cols)
  display_order: number;
}

export interface ContactItem {
  id: string;
  label: string;
  value: string;
  type: 'email' | 'phone' | 'address' | 'url' | 'other';
  icon?: string;
}

export interface SocialItem {
  id: string;
  platform: string;
  url: string;
  active: boolean;
}

export interface FormConfig {
  formHeading: string;
  submitButtonText: string;
  successTitle: string;
  successMessage: string;
}

export const DEFAULT_FORM_FIELDS: FormFieldItem[] = [
  {
    id: 'field-name',
    name: 'name',
    label: 'Full Name',
    type: 'text',
    placeholder: 'John Doe',
    required: true,
    enabled: true,
    isCore: true,
    width: 'half',
    display_order: 1
  },
  {
    id: 'field-email',
    name: 'email',
    label: 'Email Address',
    type: 'email',
    placeholder: 'john@example.com',
    required: true,
    enabled: true,
    isCore: true,
    width: 'half',
    display_order: 2
  },
  {
    id: 'field-phone',
    name: 'phone',
    label: 'Phone / WhatsApp',
    type: 'tel',
    placeholder: '+1 234 567 890',
    required: false,
    enabled: true,
    isCore: false,
    width: 'half',
    display_order: 3
  },
  {
    id: 'field-business',
    name: 'business',
    label: 'Business Name',
    type: 'text',
    placeholder: 'Company Ltd.',
    required: false,
    enabled: true,
    isCore: false,
    width: 'half',
    display_order: 4
  },
  {
    id: 'field-website',
    name: 'website',
    label: 'Website URL',
    type: 'url',
    placeholder: 'https://example.com',
    required: false,
    enabled: true,
    isCore: false,
    width: 'half',
    display_order: 5
  },
  {
    id: 'field-budget',
    name: 'budget',
    label: 'Monthly Ad Budget',
    type: 'select',
    placeholder: 'Select budget range',
    options: 'Under $100 | $100 - $500 | $500 - $1,000 | $1,000 - $5,000 | $5,000 - $10,000 | $10,000+',
    required: false,
    enabled: true,
    isCore: false,
    width: 'half',
    display_order: 6
  },
  {
    id: 'field-message',
    name: 'message',
    label: 'How can I help you?',
    type: 'textarea',
    placeholder: 'Tell me about your Facebook Ads goals, current Meta Pixel / Conversion API setup, and target ROAS...',
    required: true,
    enabled: true,
    isCore: true,
    width: 'full',
    display_order: 7
  }
];

export const DEFAULT_FORM_CONFIG: FormConfig = {
  formHeading: 'Send a Message',
  submitButtonText: 'Send Message',
  successTitle: 'Message Received!',
  successMessage: "Thank you! Your message has been received. I'll get back to you as soon as possible."
};

/**
 * Parses pipe-separated options, filtering out empty items and stray '000' residues.
 * Supports pipe '|' as primary delimiter, and falls back to newline or comma.
 */
export function parsePipeOptions(raw: string | undefined | null): string[] {
  if (!raw || typeof raw !== 'string') return [];

  let parts: string[] = [];
  if (raw.includes('|')) {
    parts = raw.split('|');
  } else if (raw.includes('\n')) {
    parts = raw.split('\n');
  } else {
    parts = raw.split(',');
  }

  return parts
    .map(p => p.trim())
    .filter(p => p.length > 0 && p !== '000' && p !== '00' && p !== '0');
}
