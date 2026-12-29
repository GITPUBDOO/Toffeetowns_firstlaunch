'use client';

import Link from 'next/link';
import { useState } from 'react';
import { COCOA_COIN_PACKS, TRAVELLER_PASSES } from '@/content/cocoa-products';
import { useCoinStore } from '@/store/useCoinStore';
import { useUserStore } from '@/store/useUserStore';
import StorybookVine from '@/components/common/storybook_vine';
import CocoaCoin3D from '@/components/common/CocoaCoin3D';

export default function TownTreasury() {
  const [message, setMessage] = useState('');
  const [currency, setCurrency] = useState('INR'); // 'INR' | 'USD' | 'EUR'
  const [showPurseDetails, setShowPurseDetails] = useState(false);
  const [coinBounce, setCoinBounce] = useState(false);

  const balance = useCoinStore((state) => state.balance);
  const passCoins = useCoinStore((state) => state.passCoins);
  const topUpCoins = useCoinStore((state) => state.topUpCoins);
  const activePass = useCoinStore((state) => state.activePass);
  const activatePass = useCoinStore((state) => state.activatePass);
  const hasHydrated = useCoinStore((state) => state.hasHydrated);
  const addTopUpCoins = useCoinStore((state) => state.addTopUpCoins);
  const isRegistered = useUserStore((state) => state.isRegistered);
  const userName = useUserStore((state) => state.name);
  const openRegisterModal = useUserStore((state) => state.openRegisterModal);
  const isDev = process.env.NODE_ENV === 'development';

  const monthlyPass = TRAVELLER_PASSES.find((p) => p.id === 'pass-monthly');
  const passLive = Boolean(activePass && activePass.expiresAt > Date.now());
  const daysLeft = passLive
    ? Math.max(1, Math.ceil((activePass.expiresAt - Date.now()) / (1000 * 60 * 60 * 24)))
    : 0;

  const fmtPrice = (item) => {
    if (!item) return '';
    if (currency === 'USD') return item.priceUsd;
    if (currency === 'EUR') return item.priceEur;
    return item.priceInr;
  };

  const rateText = (pack) => {
    if (!pack || !pack.coins) return '—';
    if (currency === 'USD') return `$${(Number(pack.priceUsd.slice(1)) / pack.coins).toFixed(3)}`;
    if (currency === 'EUR') return `€${(Number(pack.priceEur.slice(1)) / pack.coins).toFixed(3)}`;
    return `₹${(Number(pack.priceInr.slice(1)) / pack.coins).toFixed(2)}`;
  };

  const addCoins = (pack) => {
    if (!isRegistered) {
      openRegisterModal(
        'Please register your free ToffeeTowns Passport first so your Cocoa Coins are safely linked to your name!'
      );
      return;
    }
    const res = addTopUpCoins(pack);
    if (res.ok) {
      setMessage(`+${res.coins} rehearsal Cocoa Coins added to your purse, ${userName}! (No real money charged · coins never expire.)`);
    } else {
      setMessage('Payment checkout is not connected yet — local rehearsal top-ups run in development only.');
    }
  };

  const chooseMonthlyPass = () => {
    if (!monthlyPass) return;
    if (!isRegistered) {
      openRegisterModal(
        'Please register your free ToffeeTowns Passport first so your Monthly Pass is linked to your name!'
      );
      return;
    }
    const res = activatePass(monthlyPass);
    if (res.ok) {
      setMessage(
        res.queued
          ? 'Early renewal queued! Your next Monthly Pass starts right after your current pass expires. (Dev rehearsal)'
          : 'Unlimited Monthly Pass activated for 30 days — zero per-episode popups! (Dev rehearsal — no real charge.)'
      );
    } else {
      setMessage('Checkout is not connected yet — local rehearsal passes run in development only.');
    }
  };

  const explorerPack = COCOA_COIN_PACKS.find((p) => p.name === 'Explorer');
  const residentPack = COCOA_COIN_PACKS.find((p) => p.name === 'Resident');
  const citizenPack = COCOA_COIN_PACKS.find((p) => p.name === 'Citizen');

  const FloralRails = ({ variant }) => {
    const designMap = { 'is-rose': 'rose', 'is-gold': 'daisy', 'is-sky': 'lotus' };
    const vineDesign = designMap[variant] || 'rose';
    return (
      <>
        <div className={`tt-tr-sec-vine is-left ${variant}`} aria-hidden="true">
          <StorybookVine fit="xMidYMid slice" variant={vineDesign} />
        </div>
        <div className={`tt-tr-sec-vine is-right ${variant}`} aria-hidden="true">
          <StorybookVine fit="xMidYMid slice" variant={vineDesign} />
        </div>
      </>
    );
  };

  const handleCoinClick = () => {
    setCoinBounce(true);
    setShowPurseDetails((v) => !v);
    window.setTimeout(() => setCoinBounce(false), 420);
  };

  return (
    <div className="tt-tr-wrap tt-tr-navy-floral">
      {/* Top Full-Bleed Banner */}
      <div className="tt-tr-floral-band">
        <FloralRails variant="is-rose" />
        <section className="tt-tr-banner" aria-labelledby="tt-tr-title">
        <img
          className="tt-tr-banner-img"
          src="/images/toffeetowns/treasury/chocobrook-treasury-hero.jpg"
          alt="The Grand Treasury of ChocoBrook overflowing with gold Cocoa Coins"
        />
        <div className="tt-tr-banner-scrim" aria-hidden="true" />
        <div className="tt-tr-banner-content">
          <span className="tt-tr-banner-kicker"><i></i> Welcome, {isRegistered && userName ? userName : 'Traveller'} · ChocoBrook Coin Bank</span>
          <h2 id="tt-tr-title">Cocoa <em>Coins</em></h2>
          <p>
            Travellers always roam free! Pick a permanent coin purse (<strong>Explorer</strong>, <strong>Resident</strong>, or <strong>Citizen</strong> — coins never expire), or grab the pure <strong>Unlimited Monthly Pass</strong> for 30 days of worry-free reading.
          </p>

          <div className="tt-tr-purse-chip" style={{ gap: 18, padding: '10px 22px 10px 14px', alignItems: 'center' }}>
            <button
              type="button"
              onClick={handleCoinClick}
              title="Tap to inspect your Pass & Top-Up Cocoa Coins"
              aria-expanded={showPurseDetails}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                cursor: 'pointer',
              }}
            >
              <CocoaCoin3D size={86} bouncing={coinBounce} />
            </button>
            <div>
              <small style={{ display: 'block', fontSize: 10.5, letterSpacing: '0.08em', fontWeight: 800, color: '#9a6b0a' }}>
                ✦ TOFFEETOWNS · YOUR CURRENT PURSE
              </small>
              <strong>{hasHydrated ? balance : '…'} Cocoa Coins</strong>
              <span style={{ display: 'block', fontSize: 11, color: '#64748b', marginTop: 1 }}>
                Tap the coin for Pass &amp; Top-Up breakdown
              </span>
            </div>
            <Link href="/town-playhouse" className="tt-tr-purse-link">Browse Stories ↗</Link>
          </div>

          {showPurseDetails && (
            <div
              role="region"
              aria-label="Cocoa Coin wallet breakdown"
              style={{
                marginTop: 12,
                maxWidth: 520,
                padding: '12px 16px',
                borderRadius: 16,
                background: 'rgba(13, 30, 60, 0.90)',
                border: '1.5px solid rgba(253, 224, 71, 0.65)',
                boxShadow: '0 14px 30px rgba(0, 0, 0, 0.36)',
                color: '#f8fafc',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                backdropFilter: 'blur(8px)',
              }}
            >
              <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontSize: 10.5, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#fde68a', fontWeight: 700 }}>
                    Top-Up Coins
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 800 }}>
                    {hasHydrated ? (typeof topUpCoins === 'number' ? topUpCoins : balance) : '…'}
                    <span style={{ fontSize: 11, fontWeight: 500, color: '#cbd5e1', marginLeft: 5 }}>Never expire</span>
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: 10.5, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#93c5fd', fontWeight: 700 }}>
                    Pass Coins
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 800 }}>
                    {hasHydrated ? (typeof passCoins === 'number' ? passCoins : 0) : '…'}
                    <span style={{ fontSize: 11, fontWeight: 500, color: '#cbd5e1', marginLeft: 5 }}>Used first</span>
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <Link
                  href="/profile"
                  style={{
                    padding: '6px 12px',
                    borderRadius: 999,
                    border: '1px solid #fde047',
                    background: 'rgba(253,224,71,0.16)',
                    color: '#fde047',
                    fontSize: 12,
                    fontWeight: 700,
                    textDecoration: 'none',
                  }}
                >
                  Open Passport →
                </Link>
                <a
                  href="#tt-tr-packs-title"
                  style={{
                    padding: '6px 12px',
                    borderRadius: 999,
                    border: 'none',
                    background: '#16a34a',
                    color: '#fff',
                    fontSize: 12,
                    fontWeight: 700,
                    textDecoration: 'none',
                  }}
                >
                  Top Up ↓
                </a>
              </div>
            </div>
          )}

          <div className="tt-tr-banner-trust">
            <span>🛡️ Safe &amp; Parent-Friendly</span>
            <span>⚡ Instant Credit</span>
            <span>💛 Coins Never Expire</span>
          </div>
        </div>
      </section>
      </div>

      {/* 4-Card Emerald Tray: 300 · 700 · 1,200 · Unlimited Monthly Pass */}
      <div className="tt-tr-floral-band">
        <FloralRails variant="is-gold" />
        <section className="tt-tr-packs-section" aria-labelledby="tt-tr-packs-title">
        <div className="tt-tr-packs-head">
          <div className="tt-tr-packs-head-copy">
            <span className="tt-tr-kicker">✦ The Oak Counter · Commonwealth Treasury</span>
            <h2 id="tt-tr-packs-title">Choose Your <em>Purse or Pass</em></h2>
            <p>
              Coin packs never expire — spend them anytime across all towns. Or pick the pure <strong>Unlimited Monthly Pass</strong> for 30 days of non-stop reading with zero per-episode popups!
            </p>
          </div>

          <div className="tt-curr-toggle" role="group" aria-label="Select currency">
            {[
              { code: 'INR', label: '₹ INR' },
              { code: 'USD', label: '$ USD' },
              { code: 'EUR', label: '€ EUR' },
            ].map((c) => (
              <button
                key={c.code}
                type="button"
                className={currency === c.code ? 'is-active' : ''}
                onClick={() => setCurrency(c.code)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="tt-tr-packs-grid is-4col">
          {COCOA_COIN_PACKS.map((pack) => {
            const displayPrice = fmtPrice(pack);
            return (
              <article
                key={pack.id}
                className={`tt-tr-pack${pack.popular ? ' is-popular' : ''}`}
              >
                {pack.badge ? (
                  <span className={`tt-tr-pack-badge${pack.popular ? ' is-popular' : ''}`}>
                    {pack.popular ? '♛ ' : '✦ '}{pack.badge}
                  </span>
                ) : null}

                <div className="tt-tr-pack-img">
                  <img src={pack.image} alt={`${pack.coins} Cocoa Coins`} loading="lazy" />
                </div>

                <strong className="tt-tr-pack-coins">{pack.coins.toLocaleString()}</strong>
                <span className="tt-tr-pack-unit">COINS</span>
                <span className="tt-tr-pack-name">{pack.name}</span>

                <div className="tt-tr-pack-price">
                  <span>{displayPrice}</span>
                </div>

                <ul className="tt-tr-pack-perks">
                  {pack.perks.slice(0, 3).map((perk) => (
                    <li key={perk}><span>✓</span> {perk}</li>
                  ))}
                </ul>

                <button
                  type="button"
                  className={`tt-tr-pack-btn${pack.popular ? ' is-popular' : ''}`}
                  onClick={() => addCoins(pack)}
                  disabled={!isDev}
                >
                  {pack.ctaLabel}
                </button>
              </article>
            );
          })}

          {monthlyPass && (
            <article className="tt-tr-pack is-soon">
              <span className="tt-tr-pack-badge">◷ COMING SOON</span>
              <div className="tt-tr-pack-img">
                <img src="/images/toffeetowns/treasury/treasury-chest.jpg" alt="Unlimited Monthly Pass — Coming Soon" loading="lazy" />
              </div>
              <strong className="tt-tr-pack-coins" style={{ fontSize: 'clamp(1.6rem, 2.2vw, 2.05rem)' }}>UNLIMITED</strong>
              <span className="tt-tr-pack-unit">30 DAYS ACCESS</span>
              <span className="tt-tr-pack-name">Monthly Pass</span>

              <div className="tt-tr-pack-price">
                <span style={{ fontSize: '1.15rem', letterSpacing: '0.04em' }}>Coming Soon</span>
              </div>

              <ul className="tt-tr-pack-perks">
                <li><span>✓</span> Published eligible library · 30 days</li>
                <li><span>✓</span> New releases while active</li>
                <li><span>✓</span> Zero per-episode popups</li>
              </ul>

              <button
                type="button"
                className="tt-tr-pack-btn"
                disabled
              >
                Coming Soon
              </button>
            </article>
          )}
        </div>

        {message ? <p className="tt-tr-status" role="status">{message}</p> : null}
        <p
          style={{
            margin: '12px 6px 0',
            fontSize: 11.5,
            fontStyle: 'italic',
            lineHeight: 1.5,
            color: 'rgba(226, 232, 240, 0.82)',
            textAlign: 'center',
          }}
        >
          Currency &amp; conversion note: Displayed INR, USD, and EUR figures are fixed regional tiers for clear comparison; actual settlement amounts, applicable taxes, and any bank or card foreign-exchange conversion fees are determined by your payment provider at checkout. (Dev mode adds rehearsal coins with zero real charge.)
        </p>
      </section>
      </div>

      {/* Clean Comparison Table */}
      <div className="tt-tr-floral-band">
        <FloralRails variant="is-sky" />
        <section className="tt-tr-compare" aria-label="Compare Explorer, Resident, Citizen and Monthly Pass">
        <div className="tt-tr-compare-head">
          <h2>Compare <em>Explorer · Resident · Citizen · Monthly Pass</em></h2>
          <p>
            Travellers always enjoy The Chocolate Daily &amp; Town Anecdotes FREE. Choose permanent Cocoa Coins that never expire, or a future 30-day pass for the published eligible library!
          </p>
        </div>
        <div className="tt-tr-table-wrap">
          <table className="tt-tr-table">
            <thead>
              <tr>
                <th>What’s included</th>
                <th><strong>Explorer</strong><span>{fmtPrice(explorerPack)} · 300</span></th>
                <th className="is-pop"><strong>Resident</strong><span>{fmtPrice(residentPack)} · 700</span></th>
                <th><strong>Citizen</strong><span>{fmtPrice(citizenPack)} · 1,200</span></th>
                <th><strong>Monthly Pass</strong><span>Coming Soon</span></th>
              </tr>
            </thead>
            <tbody>
              <tr><td>The Chocolate Daily &amp; Town Anecdotes</td><td>FREE ✓</td><td className="is-pop">FREE ✓</td><td>FREE ✓</td><td>FREE ✓</td></tr>
              <tr><td>Town Duos OR Town Sparks (75 coins each)</td><td>✓ × 4</td><td className="is-pop">✓ × 9</td><td>✓ × 16</td><td>Published Library ✓</td></tr>
              <tr><td>Town Airwaves (100 coins)</td><td>✓ × 3</td><td className="is-pop">✓ × 7</td><td>✓ × 12</td><td>Published Library ✓</td></tr>
              <tr><td>Town Mysteries (150 coins · all 3 stages)</td><td>✓ × 2</td><td className="is-pop">✓ × 4</td><td>✓ × 8</td><td>1 Complete Mystery*</td></tr>
              <tr className="is-rem">
                <td><strong>Validity / Expiry</strong></td>
                <td>Never expires</td>
                <td className="is-pop">Never expires</td>
                <td>Never expires</td>
                <td>30 days (eligible library)</td>
              </tr>
              <tr className="is-rate">
                <td><strong>Price per coin</strong></td>
                <td>{rateText(explorerPack)}</td>
                <td className="is-pop">{rateText(residentPack)}</td>
                <td>{rateText(citizenPack)}</td>
                <td>Coming Soon</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="tt-tr-passport-note" style={{ marginBottom: 8 }}>
          * Counts show combined unlocks for each pack. Future Monthly Pass covers <strong>published eligible stories</strong> (plus new releases while active), not unlimited on-demand generation, and includes <strong>1 complete Town Mystery</strong> (all 3 stages + replay access).
        </p>
        <p className="tt-tr-passport-note">
          🧾 <strong>Looking for your last 10 coin transactions?</strong> View your dates, credits, unlocks, and full ledger inside{' '}
          <Link href="/profile">My Passport →</Link>
        </p>
      </section>
      </div>

      {/* Two Mirrored Treasury Talk Quotes (clean — no floral rails on small boxes) */}
      <section className="tt-tr-talks" aria-label="Treasury Talk from regulars">
        <article className="tt-tr-talk-card">
          <div className="tt-tr-talk-avatar">
            <img src="/images/caramel-cove/starcast/baker-bramble-mortimer.webp" alt="Baker Bramble Mortimer" loading="lazy" />
          </div>
          <div className="tt-tr-talk-copy">
            <span className="tt-tr-talk-tag">🪙 TREASURY TALK · BAKER BRAMBLE</span>
            <p>
              <em>
                “Start light as an <mark>Explorer</mark> or step straight into <mark className="is-green">Resident</mark> — coins never expire, so every show waits happily in your pocket!”
              </em>
            </p>
          </div>
        </article>

        <article className="tt-tr-talk-card is-right">
          <div className="tt-tr-talk-copy">
            <span className="tt-tr-talk-tag is-blue">🪙 TREASURY TALK · CAPTAIN WINSTON</span>
            <p>
              <em>
                “Best value per coin? <mark>Citizen</mark> ({rateText(citizenPack)}/coin)! And our optional <mark className="is-green">Monthly Pass</mark> arrives soon for all-access reading!”
              </em>
            </p>
          </div>
          <div className="tt-tr-talk-avatar">
            <img src="/images/caramel-cove/starcast/captain-winston-brine.webp" alt="Captain Winston" loading="lazy" />
          </div>
        </article>
      </section>
    </div>
  );
}
