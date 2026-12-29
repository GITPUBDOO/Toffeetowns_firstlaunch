/* ============================================================
   POST /api/coins/claim-welcome
   Server-controlled one-time 200 Cocoa Coin welcome grant.
   - Verifies Firebase ID token (never trusts body.uid)
   - Requires email_verified === true
   - Atomic Firestore transaction guarantees ONE grant per uid
   - Fails closed (503) if FIREBASE_SERVICE_ACCOUNT_KEY is missing
   ============================================================ */
import { NextResponse } from 'next/server';
import { verifyBearerUser, ttUserRoot } from '@/lib/firebase-admin';

const WELCOME_BONUS_COINS = 200;

export async function POST(request) {
  const check = await verifyBearerUser(request);
  if (!check.ok) {
    return NextResponse.json({ ok: false, error: check.error }, { status: check.status });
  }

  const { user, services } = check;
  if (!user.email_verified) {
    return NextResponse.json(
      { ok: false, error: 'Please verify your email address before claiming your 200 welcome coins.' },
      { status: 403 }
    );
  }

  const { db, ns } = services;
  const claimRef = db.collection('apps').doc(ns).collection('welcomeClaims').doc(user.uid);
  const walletRef = ttUserRoot(db, ns, user.uid).collection('wallet').doc('summary');
  const txRef = ttUserRoot(db, ns, user.uid).collection('transactions').doc(`welcome-${user.uid}`);

  try {
    const result = await db.runTransaction(async (tx) => {
      const claimSnap = await tx.get(claimRef);
      if (claimSnap.exists) {
        return { alreadyClaimed: true, status: claimSnap.data()?.status || 'granted' };
      }

      const walletSnap = await tx.get(walletRef);
      const currentBalance = Number(walletSnap.data()?.balance || 0);
      const nextBalance = currentBalance + WELCOME_BONUS_COINS;
      const now = Date.now();

      tx.set(claimRef, {
        uid: user.uid,
        email: user.email || null,
        status: 'granted',
        amount: WELCOME_BONUS_COINS,
        hasAppCheck: Boolean(request.headers.get('x-firebase-appcheck')),
        at: now,
      });
      tx.set(walletRef, { balance: nextBalance, updatedAt: now }, { merge: true });
      tx.set(txRef, {
        id: `welcome-${user.uid}`,
        kind: 'welcome',
        amount: WELCOME_BONUS_COINS,
        label: 'Welcome Bonus (One-Time)',
        at: now,
      });

      return { alreadyClaimed: false, balance: nextBalance, tx: { id: `welcome-${user.uid}`, kind: 'welcome', amount: WELCOME_BONUS_COINS, label: 'Welcome Bonus (One-Time)', at: now } };
    });

    if (result.alreadyClaimed) {
      return NextResponse.json({ ok: false, alreadyClaimed: true, error: 'Welcome bonus already claimed for this account.' }, { status: 409 });
    }
    return NextResponse.json({ ok: true, ...result });
  } catch (err) {
    console.error('[claim-welcome]', err);
    return NextResponse.json({ ok: false, error: 'Could not grant welcome bonus.' }, { status: 500 });
  }
}
