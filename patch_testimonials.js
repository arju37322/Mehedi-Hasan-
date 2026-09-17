import fs from 'fs';

let code = fs.readFileSync('src/pages/admin/AdminTestimonials.tsx', 'utf8');

code = code.replace("import { Trash2, Edit2, Plus, X } from 'lucide-react';", "import { Trash2, Edit2, Plus, X, GripVertical } from 'lucide-react';\nimport { Reorder } from 'framer-motion';");

const reorderFunc = `
  const handleReorder = async (newOrder) => {
    setTestimonials(newOrder);
    const updated = newOrder.map((item, index) => ({ id: item.id, display_order: index }));
    await apiFetch('/api/admin/reorder/testimonials', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: updated })
    });
  };
`;

code = code.replace("const handleSave = async", reorderFunc + "\n  const handleSave = async");

const listSearch = `<div className="divide-y divide-slate-200">
          {testimonials.map(item => (
            <div key={item.id} className="p-4 flex items-center justify-between hover:bg-slate-50">
              <div className="flex items-center gap-4">`;

const listReplace = `<Reorder.Group axis="y" values={testimonials} onReorder={handleReorder} className="divide-y divide-slate-200">
          {testimonials.map(item => (
            <Reorder.Item key={item.id} value={item} className="p-4 flex items-center justify-between hover:bg-slate-50 bg-white cursor-grab active:cursor-grabbing">
              <div className="flex items-center gap-4">
                <GripVertical size={20} className="text-slate-400" />`;

code = code.replace(listSearch, listReplace);

code = code.replace(`</div>
          ))}
          {testimonials.length === 0`, `</div>
            </Reorder.Item>
          ))}
          </Reorder.Group>
          {testimonials.length === 0`);

fs.writeFileSync('src/pages/admin/AdminTestimonials.tsx', code);
