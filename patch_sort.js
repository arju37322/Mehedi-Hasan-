import fs from 'fs';

let dbCode = fs.readFileSync('src/server/db.ts', 'utf8');

const search = "res.sort((a, b) => (a.display_order - b.display_order) || (new Date(b.created_at).getTime() - new Date(a.created_at).getTime()));";
const replace = "res.sort((a, b) => ((a.display_order || 0) - (b.display_order || 0)) || (new Date(b.created_at).getTime() - new Date(a.created_at).getTime()));";

dbCode = dbCode.replace(search, replace);
fs.writeFileSync('src/server/db.ts', dbCode);
