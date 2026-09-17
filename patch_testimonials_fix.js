import fs from 'fs';

let code = fs.readFileSync('src/pages/admin/AdminTestimonials.tsx', 'utf8');

const search = `<div className="divide-y divide-slate-200">
          {testimonials.map(item => (
            <div key={item.id} className="p-4 flex items-center justify-between hover:bg-slate-50">
              <div>
                <h3 className="font-bold text-slate-900">{item.client_name}</h3>
                <p className="text-sm text-slate-500">{item.company}</p>
                <p className="text-sm text-slate-700 mt-1 line-clamp-1">{item.feedback}</p>
              </div>
              <div className="flex space-x-2 shrink-0">
                <Button variant="outline" size="icon" onClick={() => { setCurrentTestimonial(item); setIsEditing(true); }}><Edit2 size={16} /></Button>
                <Button variant="danger" size="icon" onClick={() => handleDelete(item.id)}><Trash2 size={16} /></Button>
              </div>
            </div>
            </Reorder.Item>
          ))}
          </Reorder.Group>`;

const replace = `<Reorder.Group axis="y" values={testimonials} onReorder={handleReorder} className="divide-y divide-slate-200">
          {testimonials.map(item => (
            <Reorder.Item key={item.id} value={item} className="p-4 flex items-center justify-between hover:bg-slate-50 bg-white cursor-grab active:cursor-grabbing">
              <div className="flex items-center gap-4">
                <GripVertical size={20} className="text-slate-400" />
                <div>
                  <h3 className="font-bold text-slate-900">{item.client_name}</h3>
                  <p className="text-sm text-slate-500">{item.company}</p>
                  <p className="text-sm text-slate-700 mt-1 line-clamp-1">{item.feedback}</p>
                </div>
              </div>
              <div className="flex space-x-2 shrink-0">
                <Button variant="outline" size="icon" onClick={() => { setCurrentTestimonial(item); setIsEditing(true); }}><Edit2 size={16} /></Button>
                <Button variant="danger" size="icon" onClick={() => handleDelete(item.id)}><Trash2 size={16} /></Button>
              </div>
            </Reorder.Item>
          ))}
          </Reorder.Group>`;

code = code.replace(search, replace);
fs.writeFileSync('src/pages/admin/AdminTestimonials.tsx', code);
