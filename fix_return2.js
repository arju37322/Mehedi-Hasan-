import fs from 'fs';

let code = fs.readFileSync('src/pages/admin/AdminServices.tsx', 'utf8');

const returnStatement = `  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Manage Services</h1>
        <Button onClick={() => { setCurrentService({}); setIsEditing(true); }}><Plus size={18} className="mr-2" />Add Service</Button>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <Reorder.Group axis="y" values={services} onReorder={handleReorder} className="divide-y divide-slate-200">
          {services.map(service => (
            <Reorder.Item key={service.id} value={service} className="p-4 flex items-center justify-between hover:bg-slate-50 bg-white cursor-grab active:cursor-grabbing">
              <div className="flex items-center gap-4">
                <GripVertical size={20} className="text-slate-400" />
                <div>
                  <h3 className="font-bold text-slate-900">{service.title}</h3>
                  <p className="text-sm text-slate-500">{service.short_description}</p>
                </div>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="icon" onClick={() => { setCurrentService(service); setIsEditing(true); }}><Edit2 size={16} /></Button>
                <Button variant="danger" size="icon" onClick={() => handleDelete(service.id)}><Trash2 size={16} /></Button>
              </div>
            </Reorder.Item>
          ))}
        </Reorder.Group>
        {services.length === 0 && <div className="p-6 text-slate-500 text-center">No services found. Add one above.</div>}
      </div>
    </div>
  );
}`;

code = code.substring(0, code.indexOf("  return (")) + returnStatement;
fs.writeFileSync('src/pages/admin/AdminServices.tsx', code);


let code3 = fs.readFileSync('src/pages/admin/AdminTestimonials.tsx', 'utf8');
const returnStatement3 = `  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Manage Testimonials</h1>
        <Button onClick={() => { setCurrentTestimonial({}); setIsEditing(true); }}><Plus size={18} className="mr-2" />Add Feedback</Button>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <Reorder.Group axis="y" values={testimonials} onReorder={handleReorder} className="divide-y divide-slate-200">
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
        </Reorder.Group>
        {testimonials.length === 0 && <div className="p-6 text-slate-500 text-center">No testimonials found. Add one above.</div>}
      </div>
    </div>
  );
}`;

code3 = code3.substring(0, code3.indexOf("  return (")) + returnStatement3;
fs.writeFileSync('src/pages/admin/AdminTestimonials.tsx', code3);
