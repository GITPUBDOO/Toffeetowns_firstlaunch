'use client';

import Link from 'next/link';
import { useState } from 'react';
import { COCOA_COIN_PACKS } from '@/content/cocoa-products';
import { useCoinStore } from '@/store/useCoinStore';

export default function TownTreasury() {
  const [message, setMessage] = useState('');
  const balance = useCoinStore((state) => state.balance);
  const hasHydrated = useCoinStore((state) => state.hasHydrated);
  const recharge = useCoinStore((state) => state.recharge);
  const transactions = useCoinStore((state) => state.transactions);

  const addCoins = (pack) => {
    const result = recharge(pack.coins, pack.name);
    if (result.ok) {
      setMessage(`${pack.coins} rehearsal Cocoa Coins added to your purse.`);
    } else if (result.reason === 'minimum-recharge') {
      setMessage(`A rehearsal top-up starts at ${result.minimum} Cocoa Coins.`);
    } else {
      setMessage('Local rehearsal top-ups are available in development only.');
    }
  };

  return (
    <section className="tt-treasury-panel" aria-labelledby="tt-treasury-title">
      <div className="tt-treasury-balance">
        <span className="tt-treasury-coin" aria-hidden="true">✦</span>
        <span className="tt-kicker"><i></i> Your Cocoa Coin purse</span>
        <strong>{hasHydrated ? balance : '…'}</strong>
        <span>Cocoa Coins</span>
        <p>This browser starts with 200 welcome coins. Your unlocked episodes and moments stay saved here.</p>
        <div className="tt-treasury-links">
          <Link href="/town-playhouse">Browse the story files <span aria-hidden="true">↗</span></Link>
          <Link href="/town-center">Visit the Town Center <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
      <div className="tt-treasury-recharge">
        <span className="tt-kicker"><i></i> Rehearsal counter</span>
        <h2 id="tt-treasury-title">Need a few more <em>for the next chapter?</em></h2>
        <p>These are local development credits for trying the prototype. They do not charge money, and no payment service is connected.</p>
        {process.env.NODE_ENV === 'development' ? (
          <div className="tt-coin-packs">
            {COCOA_COIN_PACKS.map((pack) => (
              <button type="button" className="tt-coin-pack" key={pack.id} onClick={() => addCoins(pack)}>
                <span>{pack.name}</span>
                <strong>+{pack.coins} <small>coins</small></strong>
                <small>{pack.detail}</small>
              </button>
            ))}
          </div>
        ) : (
          <p className="tt-treasury-demo-note">Rehearsal top-ups are switched off in this build. You can still explore every town for free.</p>
        )}
        {message ? <p className="tt-wallet-status" role="status">{message}</p> : null}
      </div>
      <section className="tt-treasury-history" aria-labelledby="tt-treasury-history-title">
        <div className="tt-treasury-history-heading">
          <span className="tt-kicker"><i></i> Transparent purse ledger</span>
          <h2 id="tt-treasury-history-title">Your last 10 <em>transactions.</em></h2>
          <p>Newest activity appears first. This browser-only prototype does not process real payments.</p>
        </div>
        {transactions.length ? (
          <ol className="tt-transaction-list">
            {transactions.slice(0, 10).map((transaction) => (
              <li className="tt-transaction" key={transaction.id}>
                <span className={`tt-transaction-kind ${transaction.kind === 'recharge' ? 'is-credit' : 'is-debit'}`}>
                  {transaction.kind === 'recharge' ? 'Added' : 'Spent'}
                </span>
                <span className="tt-transaction-description">{transaction.label}</span>
                <time dateTime={new Date(transaction.at).toISOString()}>{new Date(transaction.at).toLocaleString()}</time>
                <strong className={transaction.amount > 0 ? 'is-credit' : 'is-debit'}>
                  {transaction.amount > 0 ? '+' : ''}{transaction.amount} coins
                </strong>
              </li>
            ))}
          </ol>
        ) : (
          <p className="tt-treasury-empty">No coin activity yet. Your episode unlocks and rehearsal top-ups will appear here.</p>
        )}
      </section>
    </section>
  );
}
