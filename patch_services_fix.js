import fs from 'fs';

let code = fs.readFileSync('src/pages/admin/AdminServices.tsx', 'utf8');

const search = `              <div>
                <h3 className="font-bold text-slate-900">{service.title}</h3>
                <p className="text-sm text-slate-500">{service.short_description}</p>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="icon" onClick={() => { setCurrentService(service); setIsEditing(true); }}><Edit2 size={16} /></Button>
                <Button variant="danger" size="icon" onClick={() => handleDelete(service.id)}><Trash2 size={16} /></Button>
              </div>
            </div>
          ))}
        </div>`;

const replace = `              <div>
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
          </Reorder.Group>`;

code = code.replace(search, replace);
fs.writeFileSync('src/pages/admin/AdminServices.tsx', code);
