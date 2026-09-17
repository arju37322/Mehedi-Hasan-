import fs from 'fs';

let serverCode = fs.readFileSync('server.ts', 'utf8');
const search = "// Portfolio CRUD";
const replace = `
  app.post('/api/admin/reorder/:table', requireAdmin, async (req, res) => {
    const table = req.params.table;
    const { items } = req.body;
    await db.run(\`UPDATE_ORDER \${table}\`, [items]);
    res.json({ success: true });
  });

  // Portfolio CRUD
`;

serverCode = serverCode.replace(search, replace);
fs.writeFileSync('server.ts', serverCode);
