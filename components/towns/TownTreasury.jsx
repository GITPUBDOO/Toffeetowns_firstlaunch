'use client';

import Link from 'next/link';
import { useState } from 'react';
import { COCOA_COIN_PACKS } from '@/content/cocoa-products';
import { useCoinStore } from '@/store/useCoinStore';
import { useUserStore } from '@/store/useUserStore';
import TravellersTalk from '@/components/towns/TravellersTalk';

export default function TownTreasury() {
  const [message, setMessage] = useState('');
  const balance = useCoinStore((state) => state.balance);
  const hasHydrated = useCoinStore((state) => state.hasHydrated);
  const recharge = useCoinStore((state) => state.recharge);
  const transactions = useCoinStore((state) => state.transactions);
  const isRegistered = useUserStore((state) => state.isRegistered);
  const userName = useUserStore((state) => state.name);
  const openRegisterModal = useUserStore((state) => state.openRegisterModal);
  const isDev = process.env.NODE_ENV === 'development';

  const addCoins = (pack) => {
    if (!isRegistered) {
      openRegisterModal(
        'Please register your free ToffeeTowns Passport first so your Cocoa Coins are safely linked to your name!'
      );
      return;
    }
    const grant = pack.rehearsalCoins || pack.coins;
    const result = recharge(grant, `${pack.name} (dev rehearsal)`);
    if (result.ok) {
      setMessage(`+${grant} rehearsal Cocoa Coins added to your purse, ${userName}! (No real money charged.)`);
    } else if (result.reason === 'minimum-recharge') {
      setMessage(`A rehearsal top-up starts at ${result.minimum} Cocoa Coins.`);
    } else {
      setMessage('Payment checkout is not connected yet — local rehearsal top-ups run in development only.');
    }
  };

  return (
    <div className="tt-tr-wrap">
      {/* Top Full-Bleed Banner: Panoramic ChocoBrook Treasury + Left Overlay Text */}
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
            Step up to the oak counter, {isRegistered && userName ? userName : 'Traveller'}—the Bank Keeper has opened your brass ledger.
            Exchange pouches of Cocoa Coins to gain entry to Caramel Cove’s stories, whispers, and puzzles.
          </p>

          <div className="tt-tr-purse-chip">
            <span className="tt-tr-coin-dot" aria-hidden="true">✦</span>
            <div>
              <small>Your Current Purse</small>
              <strong>{hasHydrated ? balance : '…'} Cocoa Coins</strong>
            </div>
            <Link href="/town-anecdotes" className="tt-tr-purse-link">Spend Coins ↗</Link>
          </div>

          <div className="tt-tr-banner-trust">
            <span>🛡️ Safe &amp; Parent-Friendly</span>
            <span>⚡ Instant Credit</span>
            <span>💛 Coins Never Expire</span>
          </div>
        </div>
      </section>

      {/* 3 Gorgeous Coin Pack Cards */}
      <section className="tt-tr-packs-section" aria-labelledby="tt-tr-packs-title">
        <div className="tt-tr-packs-head">
          <div>
            <h2 id="tt-tr-packs-title">Choose Your <em>Coin Pack</em></h2>
            <p>
              Pick a pack sized for your adventure. {isDev
                ? 'Development mode adds rehearsal coins locally with zero charge.'
                : 'Live payment gateway is not connected yet — browse planned bundles below.'}
            </p>
          </div>
          <span className="tt-tr-instant-badge">◷ Coins never expire</span>
        </div>

        <div className="tt-tr-packs-grid">
          {COCOA_COIN_PACKS.map((pack) => (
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
                <img src={pack.image} alt={`${pack.coins} Cocoa Coins pack`} loading="lazy" />
              </div>

              <strong className="tt-tr-pack-coins">{pack.coins.toLocaleString()}</strong>
              <span className="tt-tr-pack-unit">COINS</span>
              <span className="tt-tr-pack-name">{pack.name}</span>

              <div className="tt-tr-pack-price">
                <span>{pack.priceInr}</span>
                {pack.originalInr ? <s>{pack.originalInr}</s> : null}
              </div>

              <p className="tt-tr-pack-detail">{pack.detail}</p>

              <ul className="tt-tr-pack-perks">
                {pack.perks.map((perk) => (
                  <li key={perk}><span>✓</span> {perk}</li>
                ))}
              </ul>

              <button
                type="button"
                className={`tt-tr-pack-btn${pack.popular ? ' is-popular' : ''}`}
                onClick={() => addCoins(pack)}
                disabled={!isDev}
              >
                {isDev ? `Try Rehearsal (+${pack.rehearsalCoins})` : 'Coming Soon'} →
              </button>
            </article>
          ))}
        </div>

        {message ? <p className="tt-tr-status" role="status">{message}</p> : null}
        <p className="tt-tr-note">
          <strong>Honest prototype note:</strong> Proposed ₹ bundles are displayed for planning.
          No real bank card, UPI, or Razorpay/Stripe charge is active in this build.
        </p>
      </section>

      {/* Grounded Traveller's Talk Strip (Treasury topic) */}
      <TravellersTalk topic="treasury" start={0} />

      {/* Clean Transaction Ledger */}
      <section className="tt-tr-ledger" aria-labelledby="tt-treasury-history-title">
        <div className="tt-tr-ledger-head">
          <span className="tt-tr-kicker"><i></i> Transparent Purse Ledger</span>
          <h2 id="tt-treasury-history-title">Your Last 10 <em>Transactions</em></h2>
        </div>
        {transactions.length ? (
          <ol className="tt-tr-tx-list">
            {transactions.slice(0, 10).map((tx) => (
              <li className="tt-tr-tx" key={tx.id}>
                <span className={`tt-tr-tx-kind${tx.kind === 'recharge' ? ' is-credit' : ' is-debit'}`}>
                  {tx.kind === 'recharge' ? 'Added' : 'Spent'}
                </span>
                <span className="tt-tr-tx-label">{tx.label}</span>
                <time dateTime={new Date(tx.at).toISOString()}>
                  {new Date(tx.at).toLocaleString()}
                </time>
                <strong className={tx.amount > 0 ? 'is-credit' : 'is-debit'}>
                  {tx.amount > 0 ? '+' : ''}{tx.amount} coins
                </strong>
              </li>
            ))}
          </ol>
        ) : (
          <p className="tt-tr-empty">
            No coin activity yet. Unlocked anecdotes, episodes, and rehearsal top-ups appear here.
          </p>
        )}
      </section>
    </div>
  );
}
