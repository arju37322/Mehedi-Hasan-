import fs from 'fs';

let code = fs.readFileSync('src/pages/admin/AdminPortfolio.tsx', 'utf8');

const returnStatement = `  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Manage Case Studies</h1>
        <Button onClick={() => { setCurrentProject({}); setIsEditing(true); }}><Plus size={18} className="mr-2" />Add Case Study</Button>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <Reorder.Group axis="y" values={portfolio} onReorder={handleReorder} className="divide-y divide-slate-200">
          {portfolio.map(project => (
            <Reorder.Item key={project.id} value={project} className="p-4 flex items-center justify-between hover:bg-slate-50 bg-white cursor-grab active:cursor-grabbing">
              <div className="flex items-center gap-4">
                <GripVertical size={20} className="text-slate-400" />
                {project.thumbnail ? <img src={project.thumbnail} className="w-16 h-12 object-cover rounded-md" /> : <div className="w-16 h-12 bg-slate-200 rounded-md"></div>}
                <div>
                  <h3 className="font-bold text-slate-900">{project.title}</h3>
                  <p className="text-sm text-slate-500">{project.category} • {project.client}</p>
                </div>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="icon" onClick={() => { setCurrentProject(project); setIsEditing(true); }}><Edit2 size={16} /></Button>
                <Button variant="danger" size="icon" onClick={() => handleDelete(project.id)}><Trash2 size={16} /></Button>
              </div>
            </Reorder.Item>
          ))}
        </Reorder.Group>
        {portfolio.length === 0 && <div className="p-6 text-slate-500 text-center">No projects found. Add one above.</div>}
      </div>
    </div>
  );
}`;

code = code.substring(0, code.indexOf("  return (")) + returnStatement;
fs.writeFileSync('src/pages/admin/AdminPortfolio.tsx', code);
