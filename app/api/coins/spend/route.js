/* ============================================================
   POST /api/coins/spend
   Server-authoritative unlock & coin-deduction scaffold.
   - Validates `productType` strictly against SERVER_PRODUCT_PRICES.
   - Computes `expiresAt = purchasedAt + 90 days` for watch validity.
   - Fails closed with 503 until Firebase Admin SDK is connected so
     no spoofed client balance can ever mint a real unlock.
   ============================================================ */
import { NextResponse } from 'next/server';
import { getServerProductPrice, NINETY_DAYS_MS } from '@/lib/server-catalog';

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const uid = String(body?.uid || '').trim();
    const productType = String(body?.productType || '').trim();
    const itemId = String(body?.itemId || '').trim();
    const price = getServerProductPrice(productType);

    if (!uid) {
      return NextResponse.json({ ok: false, error: 'Authentication required.' }, { status: 401 });
    }
    if (!itemId || price === null) {
      return NextResponse.json({ ok: false, error: 'Invalid product or item.' }, { status: 400 });
    }

    const purchasedAt = Date.now();
    const expiresAt = purchasedAt + NINETY_DAYS_MS;

    if (!process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Server wallet transactions are not active yet. Configure FIREBASE_SERVICE_ACCOUNT_KEY and firebase-admin.',
          preview: { key: `${productType}:${itemId}`, pricePaid: price, purchasedAt, expiresAt },
        },
        { status: 503 }
      );
    }

    /* Live atomic Firestore transaction plugs in here using firebase-admin. */
    return NextResponse.json({
      ok: false,
      error: 'firebase-admin transaction handler not yet connected.',
    }, { status: 503 });
  } catch (err) {
    return NextResponse.json({ ok: false, error: err?.message || 'Unexpected error.' }, { status: 500 });
  }
}

