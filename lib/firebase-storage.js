/* ============================================================
   TOFFEETOWNS · lib/firebase-storage.js
   Namespaced Cloud Storage helpers scoped under `toffeetowns/<path>`.
   ============================================================ */
import { getDownloadURL, uploadBytes } from 'firebase/storage';
import { ttStorageRef } from '@/lib/firebase';

/** Upload a citizen's Passport avatar under toffeetowns/avatars/{uid}/... */
export async function uploadCitizenAvatar(uid, file) {
  if (!uid || !file) return { ok: false, error: 'Missing user or file.' };
  const allowed = ['image/jpeg', 'image/png', 'image/webp'];
  if (!allowed.includes(file.type)) {
    return { ok: false, error: 'Please upload a JPG, PNG, or WebP image.' };
  }
  if (file.size > 2 * 1024 * 1024) {
    return { ok: false, error: 'Please choose an image smaller than 2 MB.' };
  }
  const ext = file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : 'jpg';
  const ref = ttStorageRef(`avatars/${uid}/avatar.${ext}`);
  if (!ref) return { ok: false, error: 'Firebase Storage is not configured.' };
  try {
    await uploadBytes(ref, file, { contentType: file.type });
    const url = await getDownloadURL(ref);
    return { ok: true, url };
  } catch (err) {
    return { ok: false, error: err?.message || 'Upload failed.' };
  }
}

/** Resolve a public download URL for any asset inside toffeetowns/<path> */
export async function getToffeeMediaUrl(path) {
  const ref = ttStorageRef(path);
  if (!ref) return null;
  try {
    return await getDownloadURL(ref);
  } catch {
    return null;
  }
}

