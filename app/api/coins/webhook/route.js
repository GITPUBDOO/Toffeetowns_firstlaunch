/* ============================================================
   POST /api/coins/webhook
   Verified Razorpay payment webhook endpoint.
   - Verifies HMAC-SHA256 `x-razorpay-signature` using timingSafeEqual.
   - Rejects forged requests with 401.
   - Executes real atomic Firestore transaction under:
       apps/toffeetowns/users/{uid}/wallet/summary
       apps/toffeetowns/users/{uid}/transactions/{paymentId}
     using paymentId as idempotency key (zero double-credits!).
   - Fails closed with 503 if webhook secret or Admin SDK is missing.
   ============================================================ */
import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { getAdminServices, ttUserRoot } from '@/lib/firebase-admin';
import { getServerPack } from '@/lib/server-catalog';

export async function POST(request) {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret) {
    return NextResponse.json(
      { ok: false, error: 'RAZORPAY_WEBHOOK_SECRET is not configured yet.' },
      { status: 503 }
    );
  }

  const rawBody = await request.text();
  const signature = request.headers.get('x-razorpay-signature') || '';
  if (!signature) {
    return NextResponse.json({ ok: false, error: 'Missing signature header.' }, { status: 401 });
  }

  const expected = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
  const sigBuf = Buffer.from(signature, 'utf8');
  const expBuf = Buffer.from(expected, 'utf8');
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return NextResponse.json({ ok: false, error: 'Invalid webhook signature.' }, { status: 401 });
  }

  let event;
  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON payload.' }, { status: 400 });
  }

  if (event?.event !== 'payment.captured' && event?.event !== 'order.paid') {
    return NextResponse.json({ ok: true, ignored: true, event: event?.event || 'unknown' });
  }

  const payment = event?.payload?.payment?.entity;
  const notes = payment?.notes || {};
  const pack = getServerPack(notes.packId);
  if (!pack || !notes.uid || !payment?.id) {
    return NextResponse.json({ ok: false, error: 'Missing pack, uid, or payment id.' }, { status: 400 });
  }

  const services = getAdminServices();
  if (!services) {
    return NextResponse.json(
      { ok: false, error: 'FIREBASE_SERVICE_ACCOUNT_KEY is not configured yet.' },
      { status: 503 }
    );
  }

  const { db, ns } = services;
  const userRoot = ttUserRoot(db, ns, notes.uid);
  const walletRef = userRoot.collection('wallet').doc('summary');
  const txRef = userRoot.collection('transactions').doc(payment.id);

  try {
    const result = await db.runTransaction(async (tx) => {
      const existing = await tx.get(txRef);
      if (existing.exists) {
        return { duplicate: true, coins: pack.coins };
      }

      const walletSnap = await tx.get(walletRef);
      const currentBalance = Number(walletSnap.data()?.balance || 0);
      const currentTopUp = Number(walletSnap.data()?.topUpCoins ?? currentBalance);
      const nextBalance = currentBalance + pack.coins;
      const nextTopUp = currentTopUp + pack.coins;
      const now = Date.now();

      tx.set(walletRef, { balance: nextBalance, topUpCoins: nextTopUp, updatedAt: now }, { merge: true });
      tx.set(txRef, {
        id: payment.id,
        kind: 'recharge',
        amount: pack.coins,
        label: `${pack.name} (${pack.coins} coins · Razorpay)`,
        amountPaise: pack.amountPaise,
        currency: pack.currency,
        at: now,
      });

      return { duplicate: false, balance: nextBalance, coins: pack.coins };
    });

    return NextResponse.json({ ok: true, verified: true, paymentId: payment.id, ...result });
  } catch (err) {
    console.error('[coins/webhook]', err);
    return NextResponse.json({ ok: false, error: 'Webhook ledger transaction failed.' }, { status: 500 });
  }
}
