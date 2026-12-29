/* ============================================================
   TOFFEETOWNS · lib/firebase-auth.js
   Real Firebase Authentication + Firestore Citizen Profile sync
   scoped under `apps/toffeetowns/users/{uid}`.
   ============================================================ */
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut as fbSignOut,
  updateProfile,
  onAuthStateChanged,
} from 'firebase/auth';
import { getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { getFirebaseAuth, ttDoc, isFirebaseConfigured } from '@/lib/firebase';

function friendlyAuthError(err) {
  const code = err?.code || '';
  switch (code) {
    case 'auth/email-already-in-use':
      return 'That email is already registered! Switch to "Sign In" to open your Passport.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/weak-password':
      return 'Please choose a password with at least 6 characters.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Email or password did not match. Please try again.';
    case 'auth/operation-not-allowed':
      return 'Email/Password sign-in is not enabled yet in Firebase Console (Authentication → Sign-in method).';
    case 'auth/too-many-requests':
      return 'Too many attempts — please pause a moment and try again.';
    default:
      return err?.message || 'Could not reach Firebase right now. Please try again.';
  }
}

/** Register a new citizen in Firebase Auth + create apps/toffeetowns/users/{uid} */
export async function registerCitizen({ name, email, password }) {
  if (!isFirebaseConfigured) {
    return { ok: false, error: 'Firebase environment keys are not configured.' };
  }
  const auth = getFirebaseAuth();
  if (!auth) return { ok: false, error: 'Firebase Auth is unavailable.' };

  const cleanName = String(name || '').trim();
  const cleanEmail = String(email || '').trim().toLowerCase();

  try {
    const cred = await createUserWithEmailAndPassword(auth, cleanEmail, password);
    const user = cred.user;
    await updateProfile(user, { displayName: cleanName });

    const profileRef = ttDoc('users', user.uid);
    if (profileRef) {
      await setDoc(
        profileRef,
        {
          uid: user.uid,
          name: cleanName,
          email: cleanEmail,
          role: 'citizen',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
    }

    return {
      ok: true,
      user: {
        uid: user.uid,
        name: cleanName,
        email: cleanEmail,
        registeredAt: Date.now(),
      },
    };
  } catch (err) {
    return { ok: false, error: friendlyAuthError(err), code: err?.code || '' };
  }
}

/** Sign in an existing citizen + read their Firestore profile */
export async function signInCitizen({ email, password }) {
  if (!isFirebaseConfigured) {
    return { ok: false, error: 'Firebase environment keys are not configured.' };
  }
  const auth = getFirebaseAuth();
  if (!auth) return { ok: false, error: 'Firebase Auth is unavailable.' };

  const cleanEmail = String(email || '').trim().toLowerCase();

  try {
    const cred = await signInWithEmailAndPassword(auth, cleanEmail, password);
    const user = cred.user;
    let profileName = user.displayName || cleanEmail.split('@')[0];

    const profileRef = ttDoc('users', user.uid);
    if (profileRef) {
      try {
        const snap = await getDoc(profileRef);
        if (snap.exists() && snap.data()?.name) {
          profileName = snap.data().name;
        }
      } catch {
        /* rules or offline — fall back to Auth displayName */
      }
    }

    return {
      ok: true,
      user: {
        uid: user.uid,
        name: profileName,
        email: user.email || cleanEmail,
        registeredAt: Date.now(),
      },
    };
  } catch (err) {
    return { ok: false, error: friendlyAuthError(err), code: err?.code || '' };
  }
}

/** Send a Firebase Auth password-reset email cleanly */
export async function resetCitizenPassword(email) {
  if (!isFirebaseConfigured) {
    return { ok: false, error: 'Password reset is unavailable right now.' };
  }
  const auth = getFirebaseAuth();
  if (!auth) return { ok: false, error: 'Sign-in service is unavailable right now.' };

  const cleanEmail = String(email || '').trim().toLowerCase();
  if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return { ok: false, error: 'Please type your email address above first, then click Forgot password.' };
  }

  try {
    await sendPasswordResetEmail(auth, cleanEmail);
    return { ok: true, message: `Reset link sent to ${cleanEmail}! Check your inbox (and spam folder).` };
  } catch (err) {
    return { ok: false, error: friendlyAuthError(err), code: err?.code || '' };
  }
}

/** Sign out of Firebase Auth cleanly */
export async function signOutCitizen() {
  const auth = getFirebaseAuth();
  if (!auth) return;
  try {
    await fbSignOut(auth);
  } catch {
    /* ignore sign-out error */
  }
}

/** Update non-financial profile metadata (name, preferences, bookmarks) in Firestore */
export async function syncCitizenProfile(uid, patch) {
  if (!uid) return { ok: false };
  const profileRef = ttDoc('users', uid);
  if (!profileRef) return { ok: false };
  try {
    await setDoc(
      profileRef,
      { ...patch, updatedAt: serverTimestamp() },
      { merge: true }
    );
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err?.message || 'Profile sync failed.' };
  }
}

/** Subscribe to Firebase Auth session changes */
export function onCitizenAuthChange(handler) {
  const auth = getFirebaseAuth();
  if (!auth) return () => {};
  return onAuthStateChanged(auth, async (user) => {
    if (!user) {
      handler(null);
      return;
    }
    let name = user.displayName || (user.email ? user.email.split('@')[0] : 'Citizen');
    const profileRef = ttDoc('users', user.uid);
    if (profileRef) {
      try {
        const snap = await getDoc(profileRef);
        if (snap.exists() && snap.data()?.name) name = snap.data().name;
      } catch {
        /* ignore offline/rules read errors */
      }
    }
    handler({ uid: user.uid, name, email: user.email || '' });
  });
}

