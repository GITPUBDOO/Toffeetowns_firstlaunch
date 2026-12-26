/* ============================================================
   POST /api/coins/create-order
   Creates a Razorpay INR order strictly from server catalog prices.
   - Verifies Firebase ID token via verifyBearerUser() — NEVER trusts
     `body.uid` from the browser!
   - Fails closed with 503 until FIREBASE_SERVICE_ACCOUNT_KEY and
     RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET are configured.
   ============================================================ */
import { NextResponse } from 'next/server';
import { verifyBearerUser } from '@/lib/firebase-admin';
import { getServerPack } from '@/lib/server-catalog';

export async function POST(request) {
  try {
    const check = await verifyBearerUser(request);
    if (!check.ok) {
      return NextResponse.json({ ok: false, error: check.error }, { status: check.status });
    }

    const body = await request.json().catch(() => ({}));
    const pack = getServerPack(body?.packId);
    if (!pack) {
      return NextResponse.json({ ok: false, error: 'Unknown coin pack.' }, { status: 400 });
    }

    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keyId || !keySecret) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Razorpay checkout is not configured yet. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to enable live orders.',
        },
        { status: 503 }
      );
    }

    const uid = check.user.uid;
    const auth = Buffer.from(`${keyId}:${keySecret}`).toString('base64');
    const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${auth}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: pack.amountPaise,
        currency: pack.currency,
        receipt: `tt_${pack.id}_${Date.now()}`,
        notes: { app: 'toffeetowns', uid, packId: pack.id, coins: String(pack.coins) },
      }),
    });

    const data = await rzpRes.json();
    if (!rzpRes.ok) {
      return NextResponse.json(
        { ok: false, error: data?.error?.description || 'Razorpay order failed.' },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      orderId: data.id,
      amount: data.amount,
      currency: data.currency,
      packId: pack.id,
      coins: pack.coins,
      keyId,
    });
  } catch (err) {
    return NextResponse.json({ ok: false, error: err?.message || 'Unexpected error.' }, { status: 500 });
  }
}
