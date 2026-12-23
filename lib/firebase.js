/* ============================================================
   TOFFEETOWNS · lib/firebase.js
   SSR-safe Firebase initialization (Firestore + Storage) for the
   "toffeetowns" Web App inside GraphInside (graphinside-8b85f).

   Because GraphInside hosts multiple apps (speederslane,
   graphinside-web, toffeetowns), every Firestore path and
   Storage object is automatically scoped under the `toffeetowns`
   namespace via the helpers below.
   ============================================================ */
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, collection, doc } from 'firebase/firestore';
import { getStorage, ref } from 'firebase/storage';

export const FIREBASE_NAMESPACE =
  process.env.NEXT_PUBLIC_FIREBASE_NAMESPACE || 'toffeetowns';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId
);

let cachedApp = null;
let cachedAuth = null;
let cachedDb = null;
let cachedStorage = null;

/** Get (or lazily initialize) the Firebase App instance. */
export function getFirebaseApp() {
  if (!isFirebaseConfigured) return null;
  if (cachedApp) return cachedApp;
  cachedApp = getApps().length ? getApp() : initializeApp(firebaseConfig);
  return cachedApp;
}

/** Get the Firebase Authentication instance. */
export function getFirebaseAuth() {
  if (cachedAuth) return cachedAuth;
  const app = getFirebaseApp();
  if (!app) return null;
  cachedAuth = getAuth(app);
  return cachedAuth;
}

/** Get the Firestore database instance. */
export function getDb() {
  if (cachedDb) return cachedDb;
  const app = getFirebaseApp();
  if (!app) return null;
  cachedDb = getFirestore(app);
  return cachedDb;
}

/** Get the Firebase Cloud Storage instance. */
export function getCloudStorage() {
  if (cachedStorage) return cachedStorage;
  const app = getFirebaseApp();
  if (!app) return null;
  cachedStorage = getStorage(app);
  return cachedStorage;
}

/**
 * Namespaced Firestore collection under:
 *   apps/toffeetowns/<collectionName>
 * Example: ttCollection('towns') -> apps/toffeetowns/towns
 */
export function ttCollection(collectionName) {
  const db = getDb();
  if (!db) return null;
  return collection(db, 'apps', FIREBASE_NAMESPACE, collectionName);
}

/**
 * Namespaced Firestore document under:
 *   apps/toffeetowns/<collectionName>/<docId>
 * Example: ttDoc('towns', 'caramel-cove')
 */
export function ttDoc(collectionName, docId) {
  const db = getDb();
  if (!db) return null;
  return doc(db, 'apps', FIREBASE_NAMESPACE, collectionName, docId);
}

/**
 * Namespaced Firebase Storage reference under:
 *   toffeetowns/<path>
 * Example: ttStorageRef('towns/caramel-cove.webp')
 */
export function ttStorageRef(path) {
  const storage = getCloudStorage();
  if (!storage) return null;
  const clean = String(path || '').replace(/^\/+/, '');
  return ref(storage, `${FIREBASE_NAMESPACE}/${clean}`);
}

