import { db, auth } from './firebase';
import {
  collection,
  doc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  addDoc,
  query,
  limit,
} from 'firebase/firestore';
import { signInWithEmailAndPassword, signOut } from 'firebase/auth';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

function isPermissionError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message.toLowerCase() : String(err).toLowerCase();
  const code = (err as any)?.code ? String((err as any).code).toLowerCase() : '';
  return code.includes('permission-denied') || msg.includes('missing or insufficient permissions');
}

function isOfflineOrNetworkError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message.toLowerCase() : String(err).toLowerCase();
  const code = (err as any)?.code ? String((err as any).code).toLowerCase() : '';
  return (
    code.includes('unavailable') ||
    msg.includes('client is offline') ||
    msg.includes('could not reach cloud firestore') ||
    msg.includes('network')
  );
}

async function withTimeout<T>(promise: Promise<T>, ms = 8000): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error('Request timed out (client is offline)')), ms);
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export async function apiFetch(url: string, options: RequestInit = {}) {
  const method = options.method || 'GET';
  const body = options.body ? JSON.parse(options.body as string) : undefined;

  const jsonResponse = (data: any, status = 200) => ({
    ok: true,
    status,
    json: async () => data,
  });
  const errorResponse = (msg: string, status = 500) => ({
    ok: false,
    status,
    json: async () => ({ error: msg }),
  });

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
        const unsubscribe = auth.onAuthStateChanged((u) => {
          unsubscribe();
          resolve(u);
        });
      });
      return jsonResponse({
        authenticated: !!user,
        user: user ? { id: (user as any).uid, username: (user as any).email } : null,
      });
    }

    // Settings
    if (url === '/api/settings' || url === '/api/admin/settings') {
      if (method === 'GET') {
        try {
          const snap = await withTimeout(getDocs(query(collection(db, 'settings'), limit(200))));
          const obj: any = {};
          snap.forEach((d) => {
            obj[d.id] = d.data().value;
          });
          return jsonResponse(obj);
        } catch (err) {
          if (isPermissionError(err)) {
            handleFirestoreError(err, OperationType.LIST, 'settings');
          }
          if (isOfflineOrNetworkError(err)) {
            const fallback = await window.fetch('/api/settings');
            if (fallback.ok) return jsonResponse(await fallback.json());
          }
          throw err;
        }
      }
      if (method === 'POST' || method === 'PUT') {
        try {
          await withTimeout(
            Promise.all(
              Object.entries(body || {}).map(([key, value]) =>
                setDoc(doc(db, 'settings', key), { value: value ?? '' })
              )
            ),
            10000
          );
          return jsonResponse({ success: true });
        } catch (err) {
          if (isPermissionError(err)) {
            handleFirestoreError(err, OperationType.WRITE, 'settings');
          }
          throw err;
        }
      }
    }

    // Dashboard
    if (url === '/api/admin/dashboard' && method === 'GET') {
      try {
        const [portSnap, leadSnap, servSnap, testSnap, clientSnap] = await withTimeout(
          Promise.all([
            getDocs(query(collection(db, 'portfolio'), limit(100))),
            getDocs(query(collection(db, 'leads'), limit(200))),
            getDocs(query(collection(db, 'services'), limit(100))),
            getDocs(query(collection(db, 'testimonials'), limit(100))),
            getDocs(query(collection(db, 'clients'), limit(100))),
          ])
        );
        const allLeads = leadSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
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
            totalClients: clientSnap.size,
          },
          recentLeads,
        });
      } catch (err) {
        if (isPermissionError(err)) {
          handleFirestoreError(err, OperationType.LIST, 'admin/dashboard');
        }
        throw err;
      }
    }

    // Reorder
    const reorderMatch = url.match(/^\/api\/admin\/reorder\/(.+)$/);
    if (reorderMatch && method === 'POST') {
      const collName = reorderMatch[1];
      const items = body.items || [];
      try {
        await Promise.all(
          items.map((item: any) =>
            setDoc(
              doc(db, collName, String(item.id)),
              { display_order: Number(item.display_order) },
              { merge: true }
            )
          )
        );
        return jsonResponse({ success: true });
      } catch (err) {
        if (isPermissionError(err)) {
          handleFirestoreError(err, OperationType.UPDATE, collName);
        }
        throw err;
      }
    }

    // CRUD entities
    const routeMatch = url.match(
      /^\/api\/(admin\/)?(services|portfolio|testimonials|faqs|leads|clients)(?:\/(.+))?$/
    );
    if (routeMatch) {
      const isAdminRoute = Boolean(routeMatch[1]);
      const collName = routeMatch[2];
      const docId = routeMatch[3];

      if (method === 'GET') {
        try {
          const q = query(collection(db, collName), limit(150));
          const snap = await withTimeout(getDocs(q));
          let items: any[] = snap.docs.map((d) => ({ ...d.data(), id: d.id }));

          if (docId) {
            const found = items.find(
              (item: any) => String(item.id) === docId || item.slug === docId
            );
            return found ? jsonResponse(found) : errorResponse('Not found', 404);
          }

          if (!isAdminRoute) {
            if (collName === 'services') {
              items = items.filter((item: any) => item.active !== 0 && item.active !== false);
            } else if (
              collName === 'clients' ||
              collName === 'portfolio' ||
              collName === 'testimonials' ||
              collName === 'faqs'
            ) {
              items = items.filter((item: any) => item.published !== 0 && item.published !== false);
            }
          }

          items.sort((a: any, b: any) => {
            const orderA =
              typeof a.display_order === 'number' && !isNaN(a.display_order)
                ? a.display_order
                : 999999;
            const orderB =
              typeof b.display_order === 'number' && !isNaN(b.display_order)
                ? b.display_order
                : 999999;
            if (orderA !== orderB) return orderA - orderB;
            return (b.created_at || 0) - (a.created_at || 0);
          });
          return jsonResponse(items);
        } catch (err) {
          if (isPermissionError(err)) {
            handleFirestoreError(err, OperationType.LIST, collName);
          }
          if (!isAdminRoute && isOfflineOrNetworkError(err)) {
            const fallback = await window.fetch(url);
            if (fallback.ok) return jsonResponse(await fallback.json());
          }
          throw err;
        }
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
        try {
          const cleanBody = sanitizePayload(body);
          const newRef = await addDoc(collection(db, collName), {
            ...cleanBody,
            created_at: Date.now(),
          });
          return jsonResponse({ success: true, id: newRef.id, ...cleanBody });
        } catch (err) {
          if (isPermissionError(err)) {
            handleFirestoreError(err, OperationType.CREATE, collName);
          }
          throw err;
        }
      }

      if (method === 'PUT' && docId) {
        try {
          const cleanBody = sanitizePayload(body);
          await updateDoc(doc(db, collName, docId), cleanBody);
          return jsonResponse({ id: docId, ...cleanBody });
        } catch (err) {
          if (isPermissionError(err)) {
            handleFirestoreError(err, OperationType.UPDATE, `${collName}/${docId}`);
          }
          throw err;
        }
      }

      if (method === 'DELETE' && docId) {
        try {
          await deleteDoc(doc(db, collName, docId));
          return jsonResponse({ success: true });
        } catch (err) {
          if (isPermissionError(err)) {
            handleFirestoreError(err, OperationType.DELETE, `${collName}/${docId}`);
          }
          throw err;
        }
      }
    }

    console.warn('Unhandled apiFetch:', method, url);
    return jsonResponse({});
  } catch (err: any) {
    console.error('apiFetch Error:', err);
    return errorResponse(err.message || 'Request failed');
  }
}
