import fs from 'fs';

let code = fs.readFileSync('src/pages/admin/AdminPortfolio.tsx', 'utf8');

const arrayEditorSearch = `function ArrayEditor({ items, onChange, titleLabel, descLabel }: any) {`;
const galleryEditorCode = `function GalleryEditor({ items, onChange }: any) {
  const handleAdd = () => onChange([...(items || []), '']);
  const handleRemove = (index: number) => {
    const newItems = [...items];
    newItems.splice(index, 1);
    onChange(newItems);
  };
  const handleChange = (index: number, val: string) => {
    const newItems = [...items];
    newItems[index] = val;
    onChange(newItems);
  };
  return (
    <div className="space-y-4">
      {(items || []).map((url: string, i: number) => (
        <div key={i} className="flex gap-4 items-start p-4 bg-slate-50 border border-slate-200 rounded-lg">
          <div className="flex-1">
            <ImageUpload value={url} onChange={newUrl => handleChange(i, newUrl)} />
          </div>
          <Button type="button" variant="ghost" size="icon" className="text-red-500" onClick={() => handleRemove(i)}><Trash2 size={16} /></Button>
        </div>
      ))}
      <Button type="button" variant="outline" size="sm" onClick={handleAdd}><Plus size={16} className="mr-2" /> Add Image</Button>
    </div>
  );
}

function ArrayEditor({ items, onChange, titleLabel, descLabel }: any) {`;

code = code.replace(arrayEditorSearch, galleryEditorCode);

const customSectionsSearch = `          <div className="space-y-4 pt-4 border-t border-slate-200">
            <h3 className="text-lg font-bold border-b pb-2">Case Study Sections</h3>`;

const insertGalleryEditor = `          <div className="space-y-4 pt-4 border-t border-slate-200">
            <h3 className="text-lg font-bold border-b pb-2">Image Gallery</h3>
            <p className="text-sm text-slate-500 mb-4">Add multiple images to show off your case study.</p>
            <GalleryEditor items={currentProject.gallery} onChange={(v:any) => setCurrentProject({...currentProject, gallery: v})} />
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-200">
            <h3 className="text-lg font-bold border-b pb-2">Case Study Sections</h3>`;

code = code.replace(customSectionsSearch, insertGalleryEditor);

const safeParseBlock = `        custom_sections: safeParse(d.custom_sections),
      }));`;
const safeParseGalleryBlock = `        custom_sections: safeParse(d.custom_sections),
        gallery: safeParse(d.gallery),
      }));`;

code = code.replace(safeParseBlock, safeParseGalleryBlock);

fs.writeFileSync('src/pages/admin/AdminPortfolio.tsx', code);
