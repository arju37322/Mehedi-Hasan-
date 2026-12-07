import React from 'react';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { Textarea } from '@/src/components/ui/Textarea';
import { Plus, Trash2, HelpCircle } from 'lucide-react';
import { ServiceInclusion, ServiceProcessStep, ServiceFaq } from '@/src/data/servicePackageDetails';

interface PackageDetailsEditorProps {
  formData: any;
  setFormData: React.Dispatch<React.SetStateAction<any>>;
}

export const PackageDetailsEditor: React.FC<PackageDetailsEditorProps> = ({ formData, setFormData }) => {
  // Inclusions array
  const inclusions: ServiceInclusion[] = Array.isArray(formData.package_inclusions) ? formData.package_inclusions : [];
  // Process steps array
  const processSteps: ServiceProcessStep[] = Array.isArray(formData.process_steps) ? formData.process_steps : [];
  // Deliverables array
  const deliverables: string[] = Array.isArray(formData.deliverables) ? formData.deliverables : [];
  // FAQs array
  const faqs: ServiceFaq[] = Array.isArray(formData.package_faqs) ? formData.package_faqs : [];

  const updateField = (field: string, value: any) => {
    setFormData((prev: any) => ({ ...prev, [field]: value }));
  };

  // --- Inclusions Handlers ---
  const addInclusion = () => {
    updateField('package_inclusions', [...inclusions, { title: '', desc: '' }]);
  };

  const updateInclusion = (index: number, key: 'title' | 'desc', val: string) => {
    const next = [...inclusions];
    next[index] = { ...next[index], [key]: val };
    updateField('package_inclusions', next);
  };

  const removeInclusion = (index: number) => {
    updateField('package_inclusions', inclusions.filter((_, i) => i !== index));
  };

  // --- Process Handlers ---
  const addProcessStep = () => {
    const nextNumber = String(processSteps.length + 1).padStart(2, '0');
    updateField('process_steps', [...processSteps, { step: nextNumber, title: '', desc: '' }]);
  };

  const updateProcessStep = (index: number, key: 'step' | 'title' | 'desc', val: string) => {
    const next = [...processSteps];
    next[index] = { ...next[index], [key]: val };
    updateField('process_steps', next);
  };

  const removeProcessStep = (index: number) => {
    updateField('process_steps', processSteps.filter((_, i) => i !== index));
  };

  // --- Deliverables Handlers ---
  const addDeliverable = () => {
    updateField('deliverables', [...deliverables, '']);
  };

  const updateDeliverable = (index: number, val: string) => {
    const next = [...deliverables];
    next[index] = val;
    updateField('deliverables', next);
  };

  const removeDeliverable = (index: number) => {
    updateField('deliverables', deliverables.filter((_, i) => i !== index));
  };

  // --- FAQs Handlers ---
  const addFaq = () => {
    updateField('package_faqs', [...faqs, { q: '', a: '' }]);
  };

  const updateFaq = (index: number, key: 'q' | 'a', val: string) => {
    const next = [...faqs];
    next[index] = { ...next[index], [key]: val };
    updateField('package_faqs', next);
  };

  const removeFaq = (index: number) => {
    updateField('package_faqs', faqs.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-8 pt-4">
      {/* SECTION A: Package Meta & Badges */}
      <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-4">
        <h4 className="font-bold text-slate-900 text-base flex items-center gap-2">
          <span>📦 Package Header & Delivery Settings</span>
        </h4>
        <p className="text-xs text-slate-500">
          Customize the high-level tagline, delivery format, turnaround time, communication, and reporting schedule shown on the package details card.
        </p>

        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
            Package Tagline (Sub-headline)
          </label>
          <Input 
            placeholder="e.g. Full-Funnel Facebook Ads & Server-Side Conversion API Setup"
            value={formData.package_tagline || ''}
            onChange={e => updateField('package_tagline', e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
              Delivery Format
            </label>
            <Input 
              placeholder="e.g. 1-on-1 Implementation / Done-For-You"
              value={formData.delivery_format || ''}
              onChange={e => updateField('delivery_format', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
              Turnaround Time
            </label>
            <Input 
              placeholder="e.g. 3 – 5 Business Days"
              value={formData.turnaround_time || ''}
              onChange={e => updateField('turnaround_time', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
              Communication Channel
            </label>
            <Input 
              placeholder="e.g. WhatsApp & Email / Zoom Consultation"
              value={formData.communication_channel || ''}
              onChange={e => updateField('communication_channel', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
              Reporting / Delivery Schedule
            </label>
            <Input 
              placeholder="e.g. Weekly Dashboard / Completion Video Walkthrough"
              value={formData.reporting_frequency || ''}
              onChange={e => updateField('reporting_frequency', e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* SECTION B: Package Inclusions ("What's Included in this Package") */}
      <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h4 className="font-bold text-slate-900 text-base">
              1. What's Included in this Package (Inclusions & Scope)
            </h4>
            <p className="text-xs text-slate-500">
              The cards displayed in the "What's Included" section of the details page.
            </p>
          </div>
          <Button type="button" size="sm" variant="outline" onClick={addInclusion} className="text-xs">
            <Plus size={14} className="mr-1" /> Add Inclusion
          </Button>
        </div>

        {inclusions.length === 0 ? (
          <div className="p-4 text-center text-xs text-slate-500 bg-white rounded-lg border border-dashed border-slate-200">
            No custom inclusions defined yet. If left empty, default high-quality items will be displayed. Click "Add Inclusion" to write your own custom items.
          </div>
        ) : (
          <div className="space-y-3">
            {inclusions.map((item, idx) => (
              <div key={idx} className="bg-white p-3.5 rounded-lg border border-slate-200 space-y-2 relative group">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-500">Item #{idx + 1}</span>
                  <button
                    type="button"
                    onClick={() => removeInclusion(idx)}
                    className="text-red-500 hover:text-red-700 p-1 rounded transition-colors"
                    title="Remove inclusion"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
                <Input
                  placeholder="Title: e.g. Full Meta Pixel & Conversion API Audit"
                  value={item.title || ''}
                  onChange={e => updateInclusion(idx, 'title', e.target.value)}
                  className="font-semibold text-sm"
                />
                <Textarea
                  rows={2}
                  placeholder="Description: Detailed explanation of what will be performed..."
                  value={item.desc || ''}
                  onChange={e => updateInclusion(idx, 'desc', e.target.value)}
                  className="text-xs"
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* SECTION C: Step-by-Step Implementation Process */}
      <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h4 className="font-bold text-slate-900 text-base">
              2. Step-by-Step Process (How We Work)
            </h4>
            <p className="text-xs text-slate-500">
              The workflow steps (e.g. 01 Discovery, 02 Setup, 03 Launch, 04 Scaling/Handover).
            </p>
          </div>
          <Button type="button" size="sm" variant="outline" onClick={addProcessStep} className="text-xs">
            <Plus size={14} className="mr-1" /> Add Step
          </Button>
        </div>

        {processSteps.length === 0 ? (
          <div className="p-4 text-center text-xs text-slate-500 bg-white rounded-lg border border-dashed border-slate-200">
            No custom workflow steps defined yet. Click "Add Step" to define your service's custom process.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {processSteps.map((step, idx) => (
              <div key={idx} className="bg-white p-3.5 rounded-lg border border-slate-200 space-y-2">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-500">Step</span>
                    <input
                      type="text"
                      className="w-12 text-xs font-mono font-bold text-emerald-700 bg-slate-100 rounded px-1.5 py-0.5 border border-slate-200 text-center"
                      value={step.step || String(idx + 1).padStart(2, '0')}
                      onChange={e => updateProcessStep(idx, 'step', e.target.value)}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => removeProcessStep(idx)}
                    className="text-red-500 hover:text-red-700 p-1 rounded transition-colors"
                    title="Remove step"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
                <Input
                  placeholder="Step Title: e.g. Business Manager & Pixel Audit"
                  value={step.title || ''}
                  onChange={e => updateProcessStep(idx, 'title', e.target.value)}
                  className="font-semibold text-sm"
                />
                <Textarea
                  rows={2}
                  placeholder="Step Description: e.g. Checking Event Match Quality, deduplication, and ad account health..."
                  value={step.desc || ''}
                  onChange={e => updateProcessStep(idx, 'desc', e.target.value)}
                  className="text-xs"
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* SECTION D: Deliverables Checklist */}
      <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h4 className="font-bold text-slate-900 text-base">
              3. Deliverables Checklist (What You Will Receive)
            </h4>
            <p className="text-xs text-slate-500">
              Clear checkmarked list of final items handed over to the client.
            </p>
          </div>
          <Button type="button" size="sm" variant="outline" onClick={addDeliverable} className="text-xs">
            <Plus size={14} className="mr-1" /> Add Deliverable
          </Button>
        </div>

        {deliverables.length === 0 ? (
          <div className="p-4 text-center text-xs text-slate-500 bg-white rounded-lg border border-dashed border-slate-200">
            No custom deliverables defined yet. Click "Add Deliverable" to add items like "Custom Strategy Blueprint", "Source Files", etc.
          </div>
        ) : (
          <div className="space-y-2">
            {deliverables.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-400 w-5 text-center">{idx + 1}.</span>
                <Input
                  placeholder="e.g. Verified Conversion API Setup & EMQ Report"
                  value={item}
                  onChange={e => updateDeliverable(idx, e.target.value)}
                  className="text-xs flex-1"
                />
                <button
                  type="button"
                  onClick={() => removeDeliverable(idx)}
                  className="text-red-500 hover:text-red-700 p-1.5 rounded transition-colors"
                  title="Remove deliverable"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* SECTION E: Service FAQs */}
      <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h4 className="font-bold text-slate-900 text-base">
              4. Service FAQs (Common Questions for this Package)
            </h4>
            <p className="text-xs text-slate-500">
              Package-specific frequently asked questions and clear answers.
            </p>
          </div>
          <Button type="button" size="sm" variant="outline" onClick={addFaq} className="text-xs">
            <Plus size={14} className="mr-1" /> Add FAQ
          </Button>
        </div>

        {faqs.length === 0 ? (
          <div className="p-4 text-center text-xs text-slate-500 bg-white rounded-lg border border-dashed border-slate-200">
            No custom FAQs defined yet. Click "Add FAQ" to add service-specific questions.
          </div>
        ) : (
          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white p-3.5 rounded-lg border border-slate-200 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-500">Question #{idx + 1}</span>
                  <button
                    type="button"
                    onClick={() => removeFaq(idx)}
                    className="text-red-500 hover:text-red-700 p-1 rounded transition-colors"
                    title="Remove FAQ"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
                <Input
                  placeholder="Question: e.g. Do I need to grant Business Manager & GTM access?"
                  value={faq.q || ''}
                  onChange={e => updateFaq(idx, 'q', e.target.value)}
                  className="font-semibold text-xs"
                />
                <Textarea
                  rows={2}
                  placeholder="Answer: e.g. Yes, partner access to Business Manager, Pixel, and Google Tag Manager is required..."
                  value={faq.a || ''}
                  onChange={e => updateFaq(idx, 'a', e.target.value)}
                  className="text-xs"
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* SECTION F: Custom CTA Banner */}
      <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-3">
        <h4 className="font-bold text-slate-900 text-base">
          5. Bottom Call-to-Action Banner (Optional Customization)
        </h4>
        <p className="text-xs text-slate-500">
          Leave blank to use the default "Let's Scale Your Business with [Service Title]" banner.
        </p>

        <div className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
              Custom CTA Headline
            </label>
            <Input 
              placeholder={`e.g. Ready to Scale Your Facebook Ads & Conversion API?`}
              value={formData.custom_cta_title || ''}
              onChange={e => updateField('custom_cta_title', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
              Custom CTA Sub-text
            </label>
            <Textarea 
              rows={2}
              placeholder="e.g. Send a message today to audit your Pixel & Conversion API tracking and launch profitable campaigns."
              value={formData.custom_cta_desc || ''}
              onChange={e => updateField('custom_cta_desc', e.target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
