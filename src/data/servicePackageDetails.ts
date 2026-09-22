export interface ServiceInclusion {
  title: string;
  desc: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  desc: string;
}

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface ServicePackageDetails {
  tagline: string;
  scopeOverview: string;
  deliveryFormat: string;
  turnaroundTime: string;
  communicationChannel: string;
  reportingFrequency: string;
  inclusions: ServiceInclusion[];
  process: ServiceProcessStep[];
  deliverables: string[];
  faqs: ServiceFaq[];
  customCtaTitle?: string;
  customCtaDesc?: string;
}

export const DEFAULT_PACKAGE_DETAILS: Record<string, ServicePackageDetails> = {
  'meta-ads-management': {
    tagline: 'End-to-End High-Performance Advertising on Facebook & Instagram',
    scopeOverview: 'Complete account architecture, audience segmentation, conversion tracking, creative testing, and strategic budget scaling designed to maximize your Return on Ad Spend (ROAS).',
    deliveryFormat: '1-on-1 Implementation',
    turnaroundTime: '3 – 5 Business Days',
    communicationChannel: 'WhatsApp & Email',
    reportingFrequency: 'Weekly Dashboard',
    inclusions: [
      { title: 'Full Ad Account & Pixel Audit', desc: 'Thorough inspection of historical ad data, past campaigns, tracking accuracy, and account health.' },
      { title: 'Target Audience Research & Custom Segmenting', desc: 'Creation of high-intent custom audiences, lookalikes (1%-5%), interest clusters, and excluded segments.' },
      { title: 'Full-Funnel Campaign Architecture (TOFU / MOFU / BOFU)', desc: 'Structuring campaigns specifically for cold prospect discovery, warm consideration, and high-conversion retargeting.' },
      { title: 'Creative Testing & Copy Angles Framework', desc: 'Systematic testing of visual formats (carousels, reels/shorts, static graphics) and persuasive copy angles.' },
      { title: 'Bid & Budget Optimization (CBO / ABO)', desc: 'Smart budget reallocation towards winning ad sets and cutting unprofitable ad spend daily.' },
      { title: 'Weekly Transparent ROAS & KPI Reporting', desc: 'Custom live dashboard and weekly breakdown of CPA, ROAS, purchases, and strategic next steps.' }
    ],
    process: [
      { step: '01', title: 'Onboarding & Asset Access', desc: 'Gathering Business Manager permissions, catalog access, and clarifying primary target metrics (target CPA & ROAS).' },
      { step: '02', title: 'Technical Audit & Tracking Check', desc: 'Verifying Meta Pixel, CAPI, event prioritization, and domain safety before spending a single dollar.' },
      { step: '03', title: 'Campaign Build & Launch', desc: 'Deploying initial testing rounds with targeted copy angles, custom audiences, and conversion-optimized ad sets.' },
      { step: '04', title: 'Daily Optimization & Scaling', desc: 'Scaling winning audiences vertically & horizontally while optimizing spend efficiency and eliminating ad fatigue.' }
    ],
    deliverables: [
      'Custom Ad Account Strategy Blueprint',
      'Advanced Funnel Structure (Cold to Retargeting)',
      'Custom & Lookalike Audience Library',
      'Weekly Live Performance Dashboard',
      'Direct WhatsApp / Email Communication Support'
    ],
    faqs: [
      { q: 'What is the recommended minimum ad budget?', a: 'I generally recommend starting with at least $500–$1,000/month in ad spend so the Meta algorithm has sufficient data to exit learning phase and deliver optimal conversions.' },
      { q: 'How quickly will I see results?', a: 'Initial data and optimization insights typically begin within the first 7 to 14 days, with stable scaling and predictable ROAS established over 30 to 60 days.' },
      { q: 'Do you create the ad creatives and images?', a: 'I provide high-converting copy angles, creative direction, and formatting templates. If you have existing product photos/videos, I optimize them into high-performing ads.' }
    ]
  },
  'conversion-tracking': {
    tagline: 'Precision Browser & Event Tracking Setup for Maximum Attribution',
    scopeOverview: 'Eliminate lost sales data and inaccurate reports. Flawless setup of Meta Pixel, Google Analytics 4, and Google Tag Manager to capture every customer touchpoint and fuel ad optimization algorithms.',
    deliveryFormat: 'Direct Setup & Verification',
    turnaroundTime: '2 – 3 Business Days',
    communicationChannel: 'WhatsApp & Email',
    reportingFrequency: 'Real-time Analytics',
    inclusions: [
      { title: 'Meta Pixel Standard & Custom Events Setup', desc: 'Proper configuration of ViewContent, AddToCart, InitiateCheckout, Purchase, Lead, and custom trigger events.' },
      { title: 'Event Deduplication Architecture', desc: 'Syncing browser-side pixel and server-side events using unique event IDs to prevent duplicate counting.' },
      { title: 'Domain Verification & Aggregated Event Measurement', desc: 'Setting up domain ownership and prioritizing core conversion events in Meta Events Manager.' },
      { title: 'Google Tag Manager (GTM) Container Configuration', desc: 'Centralized tag deployment for lightning-fast site speed and clean tracking code maintenance.' },
      { title: 'Google Analytics 4 (GA4) Conversion Integration', desc: 'Configuring GA4 enhanced measurement, custom event parameters, and purchase transaction recording.' },
      { title: 'End-to-End Test Purchases & Quality Assurance', desc: 'Real-time validation using Meta Pixel Helper and GTM Preview mode to ensure 100% accuracy before going live.' }
    ],
    process: [
      { step: '01', title: 'Tracking Architecture Review', desc: 'Inspecting current website code, CMS (Shopify, WordPress/WooCommerce, custom site), and identifying tracking leaks.' },
      { step: '02', title: 'GTM & Pixel Deployment', desc: 'Configuring tags, triggers, and variables inside Google Tag Manager with clean naming conventions.' },
      { step: '03', title: 'Event Deduplication & Verification', desc: 'Passing parameters (currency, value, content_ids) and verifying deduplication rates in Meta Events Manager.' },
      { step: '04', title: 'Handover & Diagnostic Report', desc: 'Delivering a verified tracking test report confirming all conversion events are firing cleanly.' }
    ],
    deliverables: [
      'GTM Container Setup with Custom Variables & Triggers',
      'Meta Pixel Standard & Custom Conversion Events',
      'Accurate Dynamic Value & Currency Parameter Tracking',
      'Domain Verification & Aggregated Event Setup',
      'Video Walkthrough / Testing Documentation'
    ],
    faqs: [
      { q: 'Which website platforms do you support?', a: 'I support all major platforms including Shopify, WooCommerce / WordPress, Wix, Webflow, and custom React/Next.js web applications.' },
      { q: 'Why is standard browser pixel tracking no longer enough?', a: 'Ad blockers, privacy updates (iOS 14.5+), and third-party cookie restrictions now block up to 30-40% of browser events. Combining Pixel with CAPI ensures you capture full revenue.' }
    ]
  },
  'conversion-api': {
    tagline: 'Server-Side Meta Tracking to Bypass Ad Blockers & iOS Privacy Restrictions',
    scopeOverview: 'Connect your website backend or server directly to Meta Ads. Server-side tracking increases Event Match Quality (EMQ), captures blocked sales, and supplies Facebook with real-time conversion data for superior AI bidding.',
    deliveryFormat: 'Cloud Server Deployment',
    turnaroundTime: '2 – 4 Business Days',
    communicationChannel: 'WhatsApp & Email',
    reportingFrequency: 'EMQ & Server Health',
    inclusions: [
      { title: 'Server-Side CAPI Gateway Setup', desc: 'Direct server connection (via Cloud, Stape, or native CMS integration) sending events straight to Meta without third-party cookie dependence.' },
      { title: 'Event Match Quality (EMQ) Score Optimization', desc: 'Hedge attribution by sending hashed customer data (email, phone, city, IP address, external ID) for 8.0+ match quality.' },
      { title: 'Browser & Server Deduplication Setup', desc: 'Ensuring Meta recognizes identical actions from browser and server as single conversions without double-counting.' },
      { title: 'Ad Blocker & iOS 14.5+ Resilience', desc: 'Events execute server-to-server, rendering browser ad-blockers and privacy extensions completely ineffective.' },
      { title: 'Offline & Delayed Conversion Pipeline', desc: 'Enabling tracking of delayed purchases, subscription renewals, or offline converted leads back to original ad sets.' },
      { title: 'Server Health Monitoring & Diagnostics', desc: 'Continuous error logging and latency monitoring to prevent tracking drop-offs.' }
    ],
    process: [
      { step: '01', title: 'Architecture Selection', desc: 'Evaluating server options (Cloud Run, AWS, Stape, or Partner Integrations) based on your site traffic and budget.' },
      { step: '02', title: 'Server Container Deployment', desc: 'Configuring server-side Google Tag Manager (sGTM) or direct API tokens with secure credentials.' },
      { step: '03', title: 'Customer Parameter Hashing (SHA-256)', desc: 'Implementing privacy-compliant hashing of customer parameters to maximize Meta Event Match Quality.' },
      { step: '04', title: 'Live Verification & Quality Audit', desc: 'Running test orders and verifying high EMQ scores (typically 8.0/10 or higher) in Events Manager.' }
    ],
    deliverables: [
      'Functional Server-Side Conversion API Setup',
      'Deduplicated Browser + Server Event Pipeline',
      'High Event Match Quality (EMQ) Optimization',
      'Ad-Blocker & iOS Privacy Bypass',
      'Full Technical Documentation & Testing Log'
    ],
    faqs: [
      { q: 'Will this slow down my website?', a: 'No, server-side tracking actually improves website load times by offloading heavy JavaScript execution from the visitor browser to the cloud server.' },
      { q: 'Does this help lower my advertising cost per acquisition (CPA)?', a: 'Yes! When Meta receives 20-30% more verified purchase events with high match rates, its AI algorithm finds buyers much faster and cheaper.' }
    ]
  },
  'retargeting': {
    tagline: 'High-Conversion Retargeting to Win Back Abandoned Visitors & Past Buyers',
    scopeOverview: 'Turn lost visitors into paying customers. Hyper-targeted campaigns designed to re-engage cart abandoners, recent store visitors, and existing customers with compelling offers and dynamic product ads.',
    deliveryFormat: 'Full Retargeting Setup',
    turnaroundTime: '3 – 5 Business Days',
    communicationChannel: 'WhatsApp & Email',
    reportingFrequency: 'Weekly Dashboard',
    inclusions: [
      { title: 'Cart & Checkout Abandonment Recovery Flow', desc: 'Specific ad sequences targeting shoppers who added to cart or initiated checkout in the last 3 to 14 days.' },
      { title: 'Dynamic Product Ads (DPA) Catalog Setup', desc: 'Serving personalized ads showing the exact products users viewed on your website with dynamic pricing.' },
      { title: 'Custom Audience Segmentation by Intent Level', desc: 'Dividing audiences by depth of engagement: page visitors, engaged Instagram/Facebook followers, video viewers, and VIP customers.' },
      { title: 'Frequency Capping & Ad Fatigue Safeguards', desc: 'Carefully regulating ad delivery frequency so prospects see fresh angles without getting annoyed by repeated ads.' },
      { title: 'Cross-Sell & Up-Sell Customer Audiences', desc: 'Targeting existing customers with complementary products to dramatically increase Customer Lifetime Value (LTV).' },
      { title: 'Irresistible Offer & Urgency Framing', desc: 'Crafting limited-time incentives, social proof carousels, and risk-reversal guarantees for undecided buyers.' }
    ],
    process: [
      { step: '01', title: 'Audience Size & Data Check', desc: 'Auditing your pixel traffic volume, customer email lists, and active catalog feeds to size audiences accurately.' },
      { step: '02', title: 'Audience Segment Creation', desc: 'Building segmented 7-day, 14-day, 30-day, and 60-day custom audiences with proper exclusions.' },
      { step: '03', title: 'Creative Sequence Strategy', desc: 'Designing multi-stage creatives: Reminder ads (days 1-3), Social Proof & Reviews (days 4-7), Special Incentive (days 8-14).' },
      { step: '04', title: 'Live Optimization & ROAS Maximization', desc: 'Adjusting bids and audience decay to harvest high ROAS while keeping CPA at rock bottom.' }
    ],
    deliverables: [
      'High-Intent Retargeting Campaign Setup',
      'Dynamic Product Ads (DPA) Integration',
      'Custom Audience Segmentation Hierarchy',
      'Ad Fatigue & Frequency Management Strategy',
      'Customer Lifetime Value (LTV) Re-engagement Plan'
    ],
    faqs: [
      { q: 'Why is retargeting usually the highest ROAS campaign?', a: 'Because you are reaching people who already know your brand, visited your website, and expressed intent. They are much warmer than cold traffic, resulting in 3x to 8x higher conversion rates.' },
      { q: 'How many monthly website visitors do I need for retargeting?', a: 'Ideally at least 1,000 to 2,000 monthly unique visitors, but even smaller stores can run targeted cart recovery campaigns effectively.' }
    ]
  }
};

export const GENERIC_DEFAULT_PACKAGE: ServicePackageDetails = {
  tagline: 'Professional Tailored Package Designed for High Performance & Measurable ROI',
  scopeOverview: 'Complete end-to-end execution, strategic consultation, custom implementation, and quality assurance to deliver guaranteed results.',
  deliveryFormat: '1-on-1 Implementation',
  turnaroundTime: '3 – 5 Business Days',
  communicationChannel: 'WhatsApp & Email',
  reportingFrequency: 'Weekly Updates',
  inclusions: [
    { title: 'Initial Strategy & Consultation', desc: 'In-depth consultation to map out objectives, scope, and technical requirements.' },
    { title: 'Custom Implementation', desc: 'Tailored setup and execution strictly aligned with industry best practices.' },
    { title: 'Quality Assurance & Testing', desc: 'Rigorous testing to ensure error-free performance and optimal reliability.' },
    { title: 'Ongoing Support & Reporting', desc: 'Direct support and transparent performance reporting throughout the engagement.' }
  ],
  process: [
    { step: '01', title: 'Discovery & Briefing', desc: 'Understanding your requirements, assets, target goals, and expectations.' },
    { step: '02', title: 'Strategy & Planning', desc: 'Designing the optimal action plan and workflow tailored to your service.' },
    { step: '03', title: 'Execution & Setup', desc: 'Deploying the package deliverables with high precision and attention to detail.' },
    { step: '04', title: 'Review & Delivery', desc: 'Thorough QA testing, walkthrough with you, and handover with full documentation.' }
  ],
  deliverables: [
    'Complete Custom Service Implementation',
    'Strategy Blueprint & Documentation',
    'Tested & Verified Setup',
    'Direct Support via WhatsApp & Email'
  ],
  faqs: [
    { q: 'How do we get started?', a: 'Simply reach out through the contact form or WhatsApp. We will discuss your specific needs and begin immediate onboarding.' },
    { q: 'Can this package be customized?', a: 'Yes, every project can be tailored to suit your exact platform, tools, and business goals.' }
  ]
};

// Helper function to resolve final package details for any service
export function resolveServicePackageDetails(service: any): ServicePackageDetails {
  if (!service) return GENERIC_DEFAULT_PACKAGE;

  // 1. Determine fallback base
  const slug = (service.slug || '').toLowerCase();
  const title = (service.title || '').toLowerCase();

  const matchedKey = Object.keys(DEFAULT_PACKAGE_DETAILS).find(k => 
    slug.includes(k) || title.includes(k.replace(/-/g, ' '))
  );

  const fallback: ServicePackageDetails = matchedKey 
    ? DEFAULT_PACKAGE_DETAILS[matchedKey] 
    : GENERIC_DEFAULT_PACKAGE;

  // 2. Parse database fields if provided
  let customInclusions: ServiceInclusion[] | null = null;
  if (service.package_inclusions) {
    try {
      const parsed = typeof service.package_inclusions === 'string' ? JSON.parse(service.package_inclusions) : service.package_inclusions;
      if (Array.isArray(parsed) && parsed.length > 0) {
        customInclusions = parsed.filter((item: any) => item && (item.title || item.desc));
      }
    } catch {
      // not json, ignore
    }
  }

  let customProcess: ServiceProcessStep[] | null = null;
  if (service.process_steps) {
    try {
      const parsed = typeof service.process_steps === 'string' ? JSON.parse(service.process_steps) : service.process_steps;
      if (Array.isArray(parsed) && parsed.length > 0) {
        customProcess = parsed.filter((item: any) => item && (item.title || item.desc));
      }
    } catch {
      // not json, ignore
    }
  }

  let customDeliverables: string[] | null = null;
  if (service.deliverables) {
    try {
      const parsed = typeof service.deliverables === 'string' ? JSON.parse(service.deliverables) : service.deliverables;
      if (Array.isArray(parsed) && parsed.length > 0) {
        customDeliverables = parsed.map(String).filter(Boolean);
      }
    } catch {
      // maybe plain text lines
      if (typeof service.deliverables === 'string' && service.deliverables.trim()) {
        customDeliverables = service.deliverables.split('\n').map((s: string) => s.trim()).filter(Boolean);
      }
    }
  }

  let customFaqs: ServiceFaq[] | null = null;
  if (service.package_faqs) {
    try {
      const parsed = typeof service.package_faqs === 'string' ? JSON.parse(service.package_faqs) : service.package_faqs;
      if (Array.isArray(parsed) && parsed.length > 0) {
        customFaqs = parsed.filter((item: any) => item && (item.q || item.a));
      }
    } catch {
      // not json, ignore
    }
  }

  return {
    tagline: (service.package_tagline && service.package_tagline.trim()) || fallback.tagline,
    scopeOverview: (service.description && service.description.trim()) || fallback.scopeOverview,
    deliveryFormat: (service.delivery_format && service.delivery_format.trim()) || fallback.deliveryFormat,
    turnaroundTime: (service.turnaround_time && service.turnaround_time.trim()) || fallback.turnaroundTime,
    communicationChannel: (service.communication_channel && service.communication_channel.trim()) || fallback.communicationChannel,
    reportingFrequency: (service.reporting_frequency && service.reporting_frequency.trim()) || fallback.reportingFrequency,
    inclusions: customInclusions && customInclusions.length > 0 ? customInclusions : fallback.inclusions,
    process: customProcess && customProcess.length > 0 ? customProcess : fallback.process,
    deliverables: customDeliverables && customDeliverables.length > 0 ? customDeliverables : fallback.deliverables,
    faqs: customFaqs !== null ? customFaqs : fallback.faqs,
    customCtaTitle: service.custom_cta_title || undefined,
    customCtaDesc: service.custom_cta_desc || undefined
  };
}
