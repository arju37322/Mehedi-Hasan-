import fs from 'fs';

let code = fs.readFileSync('src/lib/api.ts', 'utf8');

const routeMatchBlock = `    // CRUD entities
    const routeMatch = url.match(/^\\/api\\/(admin\\/)?(services|portfolio|testimonials|faqs|leads)(?:\\/(.+))?$/);`;

const newReorderBlock = `    // Reorder
    const reorderMatch = url.match(/^\\/api\\/admin\\/reorder\\/(.+)$/);
    if (reorderMatch && method === 'POST') {
      const collName = reorderMatch[1];
      const items = body.items;
      await Promise.all(items.map((item) => 
        updateDoc(doc(db, collName, item.id), { display_order: item.display_order })
      ));
      return jsonResponse({ success: true });
    }

    // CRUD entities
    const routeMatch = url.match(/^\\/api\\/(admin\\/)?(services|portfolio|testimonials|faqs|leads)(?:\\/(.+))?$/);`;

code = code.replace(routeMatchBlock, newReorderBlock);

const sortBlock = `        let items = snap.docs.map(d => ({ id: d.id, ...d.data() }));
        return jsonResponse(items);`;

const newSortBlock = `        let items = snap.docs.map(d => ({ id: d.id, ...d.data() }));
        items.sort((a, b) => ((a.display_order || 0) - (b.display_order || 0)) || ((b.created_at || 0) - (a.created_at || 0)));
        return jsonResponse(items);`;

code = code.replace(sortBlock, newSortBlock);

fs.writeFileSync('src/lib/api.ts', code);
