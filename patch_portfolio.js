import fs from 'fs';

let code = fs.readFileSync('src/pages/admin/AdminPortfolio.tsx', 'utf8');

if (!code.includes("import { Reorder } from 'framer-motion';")) {
  code = code.replace("import { Trash2, Edit2, Plus, X, GripVertical } from 'lucide-react';", "import { Trash2, Edit2, Plus, X, GripVertical } from 'lucide-react';\nimport { Reorder } from 'framer-motion';");
}

const reorderFunc = `
  const handleReorder = async (newOrder) => {
    setPortfolio(newOrder);
    const updated = newOrder.map((item, index) => ({ id: item.id, display_order: index }));
    await apiFetch('/api/admin/reorder/portfolio', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: updated })
    });
  };
`;

code = code.replace("const handleSave = async", reorderFunc + "\n  const handleSave = async");

const listSearch = `<div className="divide-y divide-slate-200">
          {portfolio.map(project => (
            <div key={project.id} className="p-4 flex items-center justify-between hover:bg-slate-50">
              <div className="flex items-center gap-4">
                {project.thumbnail ? <img src={project.thumbnail} className="w-16 h-12 object-cover rounded-md" /> : <div className="w-16 h-12 bg-slate-200 rounded-md"></div>}`;

const listReplace = `<Reorder.Group axis="y" values={portfolio} onReorder={handleReorder} className="divide-y divide-slate-200">
          {portfolio.map(project => (
            <Reorder.Item key={project.id} value={project} className="p-4 flex items-center justify-between hover:bg-slate-50 bg-white cursor-grab active:cursor-grabbing">
              <div className="flex items-center gap-4">
                <GripVertical size={20} className="text-slate-400" />
                {project.thumbnail ? <img src={project.thumbnail} className="w-16 h-12 object-cover rounded-md" /> : <div className="w-16 h-12 bg-slate-200 rounded-md"></div>}`;

code = code.replace(listSearch, listReplace);

code = code.replace(`</div>
          ))}
          {portfolio.length === 0`, `</div>
            </Reorder.Item>
          ))}
          </Reorder.Group>
          {portfolio.length === 0`);

fs.writeFileSync('src/pages/admin/AdminPortfolio.tsx', code);
