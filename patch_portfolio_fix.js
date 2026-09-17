import fs from 'fs';

let code = fs.readFileSync('src/pages/admin/AdminPortfolio.tsx', 'utf8');

const search = `            <Reorder.Item key={project.id} value={project} className="p-4 flex items-center justify-between hover:bg-slate-50 bg-white cursor-grab active:cursor-grabbing">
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
            </div>
            </Reorder.Item>`;

const replace = `            <Reorder.Item key={project.id} value={project} className="p-4 flex items-center justify-between hover:bg-slate-50 bg-white cursor-grab active:cursor-grabbing">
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
            </Reorder.Item>`;

code = code.replace(search, replace);
fs.writeFileSync('src/pages/admin/AdminPortfolio.tsx', code);
