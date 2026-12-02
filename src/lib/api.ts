
import { db, auth } from './firebase';
import { collection, doc, getDoc, getDocs, setDoc, updateDoc, deleteDoc, addDoc, query, orderBy, where, serverTimestamp } from 'firebase/firestore';
import { signInWithEmailAndPassword, signOut } from 'firebase/auth';

export async function apiFetch(url: string, options: RequestInit = {}) {
  const method = options.method || 'GET';
  const body = options.body ? JSON.parse(options.body as string) : undefined;
  
  // Helper for formatting responses to match what fetch().json() does
  const jsonResponse = (data: any, status = 200) => ({ ok: true, status, json: async () => data });
  const errorResponse = (msg: string, status = 500) => ({ ok: false, status, json: async () => ({ error: msg }) });

  try {
    // Auth
    if (url === '/api/auth/login' && method === 'POST') {
      const { username, password } = body;
      await signInWithEmailAndPassword(auth, username, password);
      return jsonResponse({ success: true });
    }
    if (url === '/api/auth/logout' && method === 'POST') {
      await signOut(auth);
      return jsonResponse({ success: true });
    }
    if (url === '/api/auth/me' && method === 'GET') {
      const user = await new Promise((resolve) => {
        const unsubscribe = auth.onAuthStateChanged(u => {
          unsubscribe();
          resolve(u);
        });
      });
      return jsonResponse({ authenticated: !!user, user: user ? { id: (user as any).uid, username: (user as any).email } : null });
    }

    // Settings
    if (url === '/api/settings' || url === '/api/admin/settings') {
      if (method === 'GET') {
        const snap = await getDocs(collection(db, 'settings'));
        const obj: any = {};
        snap.forEach(d => obj[d.id] = d.data().value);
        return jsonResponse(obj);
      }
      if (method === 'POST') {
        for (const [key, value] of Object.entries(body)) {
          await setDoc(doc(db, 'settings', key), { value: value ?? '' });
        }
        return jsonResponse({ success: true });
      }
    }

    // Dashboard
    if (url === '/api/admin/dashboard' && method === 'GET') {
      const [portSnap, leadSnap, servSnap, testSnap, clientSnap] = await Promise.all([
        getDocs(collection(db, 'portfolio')),
        getDocs(collection(db, 'leads')),
        getDocs(collection(db, 'services')),
        getDocs(collection(db, 'testimonials')),
        getDocs(collection(db, 'clients'))
      ]);
      const allLeads = leadSnap.docs.map(d => ({ id: d.id, ...d.data() }));
      const newLeadsCount = allLeads.filter((l: any) => l.status === 'New').length;
      const convertedCount = allLeads.filter((l: any) => l.status === 'Converted').length;
      const recentLeads = [...allLeads]
        .sort((a: any, b: any) => (b.created_at || 0) - (a.created_at || 0))
        .slice(0, 5);
      return jsonResponse({
        stats: {
          services: servSnap.size,
          portfolio: portSnap.size,
          feedback: testSnap.size,
          leads: leadSnap.size,
          newLeads: newLeadsCount,
          convertedLeads: convertedCount,
          clients: clientSnap.size,
          totalProjects: portSnap.size,
          totalLeads: leadSnap.size,
          totalServices: servSnap.size,
          totalTestimonials: testSnap.size,
          totalClients: clientSnap.size
        },
        recentLeads
      });
    }

    // Reorder
    const reorderMatch = url.match(/^\/api\/admin\/reorder\/(.+)$/);
    if (reorderMatch && method === 'POST') {
      const collName = reorderMatch[1];
      const items = body.items || [];
      await Promise.all(items.map((item: any) => 
        setDoc(doc(db, collName, String(item.id)), { display_order: Number(item.display_order) }, { merge: true })
      ));
      return jsonResponse({ success: true });
    }

    // CRUD entities
    const routeMatch = url.match(/^\/api\/(admin\/)?(services|portfolio|testimonials|faqs|leads|clients)(?:\/(.+))?$/);
    if (routeMatch) {
      const isAdminRoute = Boolean(routeMatch[1]);
      const collName = routeMatch[2];
      const docId = routeMatch[3];
      
      if (method === 'GET') {
        const q = query(collection(db, collName));
        const snap = await getDocs(q);
        let items: any[] = snap.docs.map(d => ({ ...d.data(), id: d.id }));

        if (docId) {
          const found = items.find((item: any) => String(item.id) === docId || item.slug === docId);
          return found ? jsonResponse(found) : errorResponse('Not found', 404);
        }

        if (!isAdminRoute) {
          if (collName === 'services') {
            items = items.filter((item: any) => item.active !== 0 && item.active !== false);
          } else if (collName === 'clients' || collName === 'portfolio' || collName === 'testimonials' || collName === 'faqs') {
            items = items.filter((item: any) => item.published !== 0 && item.published !== false);
          }
        }

        items.sort((a: any, b: any) => {
          const orderA = typeof a.display_order === 'number' && !isNaN(a.display_order) ? a.display_order : 999999;
          const orderB = typeof b.display_order === 'number' && !isNaN(b.display_order) ? b.display_order : 999999;
          if (orderA !== orderB) return orderA - orderB;
          return (b.created_at || 0) - (a.created_at || 0);
        });
        return jsonResponse(items);
      }

      const sanitizePayload = (obj: Record<string, any>) => {
        const clean: Record<string, any> = {};
        for (const [k, v] of Object.entries(obj || {})) {
          if (k === 'id') continue;
          if (v !== undefined) clean[k] = v;
        }
        return clean;
      };
      
      if (method === 'POST' && !docId) {
        const cleanBody = sanitizePayload(body);
        const newRef = await addDoc(collection(db, collName), { ...cleanBody, created_at: Date.now() });
        return jsonResponse({ success: true, id: newRef.id, ...cleanBody });
      }
      
      if (method === 'PUT' && docId) {
        const cleanBody = sanitizePayload(body);
        await updateDoc(doc(db, collName, docId), cleanBody);
        return jsonResponse({ id: docId, ...cleanBody });
      }
      
      if (method === 'DELETE' && docId) {
        await deleteDoc(doc(db, collName, docId));
        return jsonResponse({ success: true });
      }
    }

    console.warn('Unhandled apiFetch:', method, url);
    return jsonResponse({});
  } catch (err: any) {
    console.error('apiFetch Error:', err);
    return errorResponse(err.message);
  }
}
