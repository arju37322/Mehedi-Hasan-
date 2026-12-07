import fs from 'fs/promises';
import path from 'path';
import bcrypt from 'bcryptjs';

const dbPath = path.resolve(process.cwd(), 'database.json');

let dbState: any = null;

async function saveDb() {
  await fs.writeFile(dbPath, JSON.stringify(dbState, null, 2), 'utf-8');
}

export async function getDb() {
  if (dbState) return createDbInterface();

  try {
    const data = await fs.readFile(dbPath, 'utf-8');
    dbState = JSON.parse(data);
  } catch (err) {
    dbState = {
      users: [],
      services: [],
      portfolio: [],
      testimonials: [],
      leads: [],
      settings: [],
      faqs: [],
      clients: []
    };
  }

  await seedDb();
  return createDbInterface();
}

function createDbInterface() {
  return {
    async get(query: string, params: any[] = []) {
      const match = query.match(/SELECT \* FROM (\w+) WHERE (\w+) = \?/i);
      if (match) {
        const [, table, col] = match;
        return dbState[table].find((r: any) => r[col] === params[0]);
      }
      
      const countMatch = query.match(/SELECT COUNT\(\*\) as c FROM (\w+)(?: WHERE (\w+) = "(.*?)")?/i);
      if (countMatch) {
        const [, table, col, val] = countMatch;
        let items = dbState[table];
        if (col && val) items = items.filter((r: any) => r[col] === val);
        return { c: items.length };
      }
      
      if (query.match(/SELECT COUNT\(\*\) as count FROM/)) {
         const table = query.split('FROM ')[1].trim();
         return { count: dbState[table]?.length || 0 };
      }

      return null;
    },
    
    async all(query: string, params: any[] = []) {
      const match = query.match(/SELECT \* FROM (\w+)/i);
      if (match) {
        const table = match[1];
        let res = [...(dbState[table] || [])];
        if (query.includes('WHERE active = 1')) res = res.filter(r => r.active === 1);
        if (query.includes('WHERE published = 1')) res = res.filter(r => r.published === 1);
        if (query.includes('ORDER BY display_order ASC, created_at DESC')) {
          res.sort((a, b) => {
            const orderA = a.display_order !== undefined && a.display_order !== null ? Number(a.display_order) : 9999;
            const orderB = b.display_order !== undefined && b.display_order !== null ? Number(b.display_order) : 9999;
            if (orderA !== orderB) return orderA - orderB;
            return new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime();
          });
        } else if (query.includes('ORDER BY project_date DESC, created_at DESC')) {
          res.sort((a, b) => {
            const dateA = a.project_date ? new Date(a.project_date).getTime() : new Date(a.created_at).getTime();
            const dateB = b.project_date ? new Date(b.project_date).getTime() : new Date(b.created_at).getTime();
            return dateB - dateA;
          });
        } else if (query.includes('ORDER BY created_at DESC')) {
          res.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
        }
        if (query.includes('LIMIT')) {
          const limit = parseInt(query.split('LIMIT')[1].trim());
          res = res.slice(0, limit);
        }
        return res;
      }
      return [];
    },
    
    async run(query: string, params: any[] = []) {
      const insertMatch = query.match(/INSERT INTO (\w+) \((.*?)\) VALUES/i);
      if (insertMatch) {
        const table = insertMatch[1];
        const cols = insertMatch[2].split(',').map(c => c.trim());
        const row: any = { id: Date.now() + Math.floor(Math.random() * 1000), created_at: new Date().toISOString() };
        cols.forEach((c, i) => row[c] = params[i]);
        dbState[table].push(row);
        await saveDb();
        return;
      }
      
      const insertSettingsMatch = query.match(/INSERT INTO settings \(key, value\) VALUES \(\?, \?\) ON CONFLICT/i);
      if (insertSettingsMatch) {
        dbState.settings = (dbState.settings || []).filter((s: any) => s.key !== params[0]);
        dbState.settings.push({ key: params[0], value: params[1] });
        await saveDb();
        return;
      }

      const updateMatch = query.match(/UPDATE (\w+) SET (.*?) WHERE id\s*=\s*\?/i);
      if (updateMatch) {
        const table = updateMatch[1];
        const sets = updateMatch[2].split(',').map(s => s.trim().split('=')[0].trim());
        const id = params[params.length - 1];
        const row = dbState[table].find((r:any) => r.id === parseInt(id));
        if (row) {
          sets.forEach((c, i) => row[c] = params[i]);
          await saveDb();
        }
        return;
      }
      
      const updatePassword = query.match(/UPDATE users SET password_hash = \? WHERE username = \?/i);
      if (updatePassword) {
        const user = dbState.users.find((u:any) => u.username === params[1]);
        if (user) {
          user.password_hash = params[0];
          await saveDb();
        }
        return;
      }
      
      const updateLead = query.match(/UPDATE leads SET status = \? WHERE id = \?/i);
      if(updateLead) {
        const lead = dbState.leads.find((l:any) => l.id == params[1]);
        if(lead) {
          lead.status = params[0];
          await saveDb();
        }
        return;
      }
      
      
      const reorderMatch = query.match(/UPDATE_ORDER (\w+)/i);
      if (reorderMatch) {
        const table = reorderMatch[1];
        if (dbState[table] && Array.isArray(params[0])) {
          params[0].forEach((item: any, idx: number) => {
            const row = dbState[table].find((r: any) => String(r.id) === String(item.id));
            if (row) {
              row.display_order = item.display_order !== undefined && item.display_order !== null ? Number(item.display_order) : idx;
            }
          });
          await saveDb();
        }
        return;
      }
      const deleteMatch = query.match(/DELETE FROM (\w+) WHERE id = \?/i);

      if (deleteMatch) {
        const table = deleteMatch[1];
        dbState[table] = dbState[table].filter((r:any) => r.id != params[0]);
        await saveDb();
        return;
      }
    }
  };
}

async function seedDb() {
  // Check if admin exists
  const admin = dbState.users.find((u:any) => u.username === 'MehediHasan');
  if (!admin) {
    const hash = await bcrypt.hash('*Mehedi2003#', 10);
    dbState.users.push({ id: 1, username: 'MehediHasan', password_hash: hash, created_at: new Date().toISOString() });
    await saveDb();
  }

  // Seed default settings
  if (dbState.settings.length === 0) {
    const defaultSettings = [
      ['hero_headline', 'Scale Revenue With Smarter Facebook Ads & Conversion API'],
      ['hero_description', 'I help e-commerce brands and service businesses cut wasted ad spend and scale profitable sales with Facebook Ads powered by accurate server-side Conversion API (CAPI) tracking.'],
      ['about_text', 'Most ad accounts waste 25–35% of their budget because browser pixels miss iOS and ad-blocked purchases. I rebuild your tracking foundation with server-side Conversion API (CAPI) first—then launch and scale Facebook Ads trained on real revenue.'],
      ['contact_email', 'hello@mehedihasan.com'],
      ['contact_phone', '+1234567890'],
      ['linkedin_url', '#'],
      ['facebook_url', '#'],
      ['instagram_url', '#'],
      ['youtube_url', '#'],
      ['whatsapp_url', '#']
    ];
    for (const [key, value] of defaultSettings) {
      dbState.settings.push({ key, value });
    }
    await saveDb();
  }

  // Seed default services if empty
  if (dbState.services.length === 0) {
    const services = [
      ['Facebook Ads Management', 'facebook-ads-management', 'Target', 'Full-funnel Facebook campaign strategy, creative testing, and ROAS scaling.', 'Full-funnel strategy, audience targeting, creative testing, ROAS optimization.', 1, 1],
      ['Meta Pixel & Conversion Tracking', 'conversion-tracking', 'Activity', 'Accurate browser & custom event tracking with deduplication.', 'Pixel setup, standard/custom events, deduplication, accurate data.', 1, 2],
      ['Conversion API (CAPI) Setup', 'conversion-api', 'Server', 'Server-side tracking via GTM server container to lift Event Match Quality.', 'Bypass ad blockers, improve attribution, higher Event Match Quality (EMQ).', 1, 3],
      ['Facebook Retargeting & Scaling', 'retargeting', 'Repeat', 'Re-engage high-intent website visitors and cart abandoners with dynamic ads.', 'Lower CPA, higher conversion rates, dynamic catalog ads.', 0, 4]
    ];
    for (const [title, slug, icon, short_desc, benefits, featured, order] of services) {
      dbState.services.push({
        id: Date.now() + Math.floor(Math.random() * 1000),
        title, slug, icon, short_description: short_desc, description: short_desc, image_url: '', benefits, featured, display_order: order, active: 1, created_at: new Date().toISOString()
      });
    }
    await saveDb();
  }

  // Seed default FAQs if empty
  if (!dbState.faqs) {
    dbState.faqs = [];
  }
  if (!dbState.clients) {
    dbState.clients = [];
    await saveDb();
  }
  if (dbState.faqs.length === 0) {
    const faqs = [
      ['What services do you offer?', 'I specialize in Facebook Ads Management, Meta Pixel & Server-Side Conversion API (CAPI) Setup, and Retargeting campaigns built to maximize your ROAS and data accuracy.', 1, 1],
      ['Do you offer guarantees on ad performance?', 'While I cannot guarantee specific ROAS or conversions due to market variables, I do guarantee data-driven strategies, rigorous testing, and continuous optimization to achieve the best possible results.', 2, 1],
      ['What is your minimum ad spend requirement?', 'I typically work with clients who have a minimum monthly ad budget of $500, though this can vary based on your specific goals and industry.', 3, 1],
      ['How do you track conversions?', 'I implement both browser-side (Meta Pixel) and server-side tracking (Facebook Conversion API) to ensure accurate data collection, better attribution, and improved ad optimization.', 4, 1]
    ];
    for (const [question, answer, display_order, published] of faqs) {
      dbState.faqs.push({
        id: Date.now() + Math.floor(Math.random() * 1000),
        question, answer, display_order, published, created_at: new Date().toISOString()
      });
    }
    await saveDb();
  }
}
