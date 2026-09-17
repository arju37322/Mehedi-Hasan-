import fs from 'fs';

let dbCode = fs.readFileSync('src/server/db.ts', 'utf8');
const search = "const deleteMatch = query.match(/DELETE FROM (\\w+) WHERE id = \\?/i);";
const replace = `
      const reorderMatch = query.match(/UPDATE_ORDER (\\w+)/i);
      if (reorderMatch) {
        const table = reorderMatch[1];
        params[0].forEach((item) => {
          const row = dbState[table].find((r) => r.id === item.id);
          if (row) {
            row.display_order = item.display_order;
          }
        });
        await saveDb();
        return;
      }
      const deleteMatch = query.match(/DELETE FROM (\\w+) WHERE id = \\?/i);
`;

dbCode = dbCode.replace(search, replace);
fs.writeFileSync('src/server/db.ts', dbCode);
