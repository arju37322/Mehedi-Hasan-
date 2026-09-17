const fs = require('fs');

let dbCode = fs.readFileSync('src/server/db.ts', 'utf8');

// Add reorder logic to run method
const reorderLogic = `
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
`;

dbCode = dbCode.replace(/const deleteMatch = query.match\(\/DELETE FROM/, reorderLogic + '\n      const deleteMatch = query.match(/DELETE FROM');
fs.writeFileSync('src/server/db.ts', dbCode);
