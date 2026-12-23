/* ============================================================
   POST /api/coins/webhook
   Verified Razorpay payment webhook endpoint.
   - Verifies HMAC-SHA256 `x-razorpay-signature` using timingSafeEqual.
   - Rejects forged requests with 401.
   - Ready to plug in Firebase Admin SDK atomic transaction under:
       apps/toffeetowns/users/{uid}/wallet/main
       apps/toffeetowns/users/{uid}/transactions/{paymentId}
     using paymentId as idempotency key (zero double-credits!).
   ============================================================ */
import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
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

  /* TODO (live deploy): Install `firebase-admin`, initialize with FIREBASE_SERVICE_ACCOUNT_KEY,
     and execute db.runTransaction() checking if transactions/{payment.id} exists before
     incrementing wallet/main.balance by pack.coins. */
  return NextResponse.json({
    ok: true,
    verified: true,
    status: 'admin-sdk-pending',
    paymentId: payment.id,
    uid: notes.uid,
    coins: pack.coins,
  });
}

