/* ============================================================
   TOFFEETOWNS · lib/firebase-admin.js
   Server-only Firebase Admin SDK singleton for verified Auth ID
   token checks + atomic Firestore wallet/unlock transactions.
   Reads FIREBASE_SERVICE_ACCOUNT_KEY from .env.local (single-line
   JSON). Returns null gracefully so routes fail closed with 503
   when the key is not configured yet.
   ============================================================ */
import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

const NAMESPACE = process.env.NEXT_PUBLIC_FIREBASE_NAMESPACE || 'toffeetowns';

let cached = null;

export function getAdminServices() {
  if (cached) return cached;
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
  if (!raw || raw.trim().length < 20) return null;

  let serviceAccount;
  try {
    serviceAccount = JSON.parse(raw);
  } catch (err) {
    console.error('[firebase-admin] Invalid FIREBASE_SERVICE_ACCOUNT_KEY JSON:', err?.message);
    return null;
  }

  const app = getApps().length
    ? getApps()[0]
    : initializeApp({
        credential: cert(serviceAccount),
        projectId: serviceAccount.project_id || process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
      });

  cached = {
    app,
    auth: getAuth(app),
    db: getFirestore(app),
    ns: NAMESPACE,
  };
  return cached;
}

/**
 * Verifies `Authorization: Bearer <Firebase ID token>`.
 * Never trusts client-supplied `body.uid`.
 */
export async function verifyBearerUser(request) {
  const services = getAdminServices();
  if (!services) return { ok: false, status: 503, error: 'Server auth not configured yet.' };

  const header = request.headers.get('authorization') || '';
  if (!header.startsWith('Bearer ')) {
    return { ok: false, status: 401, error: 'Missing Authorization Bearer token.' };
  }
  const token = header.slice(7).trim();
  if (!token) {
    return { ok: false, status: 401, error: 'Empty Bearer token.' };
  }
  try {
    const decoded = await services.auth.verifyIdToken(token);
    return { ok: true, user: decoded, services };
  } catch {
    return { ok: false, status: 401, error: 'Invalid or expired Firebase ID token.' };
  }
}

export function ttUserRoot(db, ns, uid) {
  return db.collection('apps').doc(ns).collection('users').doc(uid);
}

