/* ============================================================
   POST /api/coins/spend
   Server-authoritative unlock & coin-deduction transaction.
   - Verifies Firebase ID token (never trusts body.uid)
   - Validates `productType` strictly against SERVER_PRODUCT_PRICES
   - Atomic Firestore balance check + deduction + 90-day unlock
   - Fails closed (503) if FIREBASE_SERVICE_ACCOUNT_KEY is missing
   ============================================================ */
import { NextResponse } from 'next/server';
import { verifyBearerUser, ttUserRoot } from '@/lib/firebase-admin';
import { getServerProductPrice, NINETY_DAYS_MS } from '@/lib/server-catalog';

export async function POST(request) {
  const check = await verifyBearerUser(request);
  if (!check.ok) {
    return NextResponse.json({ ok: false, error: check.error }, { status: check.status });
  }

  const body = await request.json().catch(() => ({}));
  const productType = String(body?.productType || '').trim();
  const itemId = String(body?.itemId || '').trim();
  const price = getServerProductPrice(productType);

  if (!itemId || price === null) {
    return NextResponse.json({ ok: false, error: 'Invalid product or item.' }, { status: 400 });
  }

  const { user, services } = check;
  const { db, ns } = services;
  const unlockKey = `${productType}:${itemId}`;
  const userRoot = ttUserRoot(db, ns, user.uid);
  const walletRef = userRoot.collection('wallet').doc('summary');
  const unlockRef = userRoot.collection('unlocks').doc(unlockKey.replace(/[^a-zA-Z0-9:_-]/g, '_'));

  try {
    const result = await db.runTransaction(async (tx) => {
      const unlockSnap = await tx.get(unlockRef);
      const now = Date.now();
      if (unlockSnap.exists && Number(unlockSnap.data()?.expiresAt || 0) > now) {
        const walletSnap = await tx.get(walletRef);
        return { ok: true, alreadyOwned: true, balance: Number(walletSnap.data()?.balance || 0) };
      }

      const walletSnap = await tx.get(walletRef);
      const currentBalance = Number(walletSnap.data()?.balance || 0);
      if (currentBalance < price) {
        return { ok: false, status: 402, error: 'Insufficient Cocoa Coins.', balance: currentBalance, needed: price };
      }

      const nextBalance = currentBalance - price;
      const expiresAt = now + NINETY_DAYS_MS;
      const txId = `spend-${productType}-${itemId}-${now}`;
      const ledgerTx = { id: txId, kind: 'spend', amount: -price, label: `${productType} · ${itemId}`, at: now };

      tx.set(walletRef, { balance: nextBalance, updatedAt: now }, { merge: true });
      tx.set(unlockRef, { key: unlockKey, productType, itemId, pricePaid: price, purchasedAt: now, expiresAt });
      tx.set(userRoot.collection('transactions').doc(txId), ledgerTx);

      return { ok: true, alreadyOwned: false, balance: nextBalance, expiresAt, tx: ledgerTx };
    });

    if (!result.ok) {
      return NextResponse.json(result, { status: result.status || 400 });
    }
    return NextResponse.json(result);
  } catch (err) {
    console.error('[coins/spend]', err);
    return NextResponse.json({ ok: false, error: 'Could not process unlock transaction.' }, { status: 500 });
  }
}
