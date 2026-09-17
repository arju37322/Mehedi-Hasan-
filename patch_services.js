import fs from 'fs';

let code = fs.readFileSync('src/pages/admin/AdminServices.tsx', 'utf8');

// Add Reorder import
code = code.replace("import { Trash2, Edit2, Plus, X } from 'lucide-react';", "import { Trash2, Edit2, Plus, X, GripVertical } from 'lucide-react';\nimport { Reorder } from 'framer-motion';");

// Add handleReorder function
const reorderFunc = `
  const handleReorder = async (newOrder) => {
    setServices(newOrder);
    const updated = newOrder.map((item, index) => ({ id: item.id, display_order: index }));
    await apiFetch('/api/admin/reorder/services', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: updated })
    });
  };
`;

code = code.replace("const handleSave = async", reorderFunc + "\n  const handleSave = async");

// Replace the render list with Reorder.Group
const listSearch = `<div className="divide-y divide-slate-200">
          {services.map(service => (
            <div key={service.id} className="p-4 flex items-center justify-between hover:bg-slate-50">`;

const listReplace = `<Reorder.Group axis="y" values={services} onReorder={handleReorder} className="divide-y divide-slate-200">
          {services.map(service => (
            <Reorder.Item key={service.id} value={service} className="p-4 flex items-center justify-between hover:bg-slate-50 bg-white cursor-grab active:cursor-grabbing">
              <div className="flex items-center gap-4">
                <GripVertical size={20} className="text-slate-400" />`;

code = code.replace(listSearch, listReplace);

code = code.replace(`</div>
          ))}
          {services.length === 0`, `</Reorder.Item>
          ))}
          </Reorder.Group>
          {services.length === 0`);

fs.writeFileSync('src/pages/admin/AdminServices.tsx', code);
