'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { COCOA_PRODUCTS } from '@/content/cocoa-products';
import { TOWN_ANECDOTES } from '@/content/town-anecdotes';
import { TOFFEETOWNS } from '@/content/toffeetowns';
import { useCoinStore } from '@/store/useCoinStore';

export default function TownNewspaperAnecdotes() {
  const [townFilter, setTownFilter] = useState('all');
  const [activeAnecdoteId, setActiveAnecdoteId] = useState(null);
  const [walletWarning, setWalletWarning] = useState(false);
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const balance = useCoinStore((state) => state.balance);
  const unlocked = useCoinStore((state) => state.unlocked);
  const unlockOnce = useCoinStore((state) => state.unlockOnce);
  const ticketPrice = COCOA_PRODUCTS.anecdoteTicket.price;
  const anecdotes = useMemo(
    () => townFilter === 'all'
      ? TOWN_ANECDOTES
      : TOWN_ANECDOTES.filter((anecdote) => anecdote.townId === townFilter),
    [townFilter],
  );
  const activeAnecdote = TOWN_ANECDOTES.find((anecdote) => anecdote.id === activeAnecdoteId);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeAnecdote && !dialog.open) {
      dialog.showModal();
      closeButtonRef.current?.focus();
    } else if (!activeAnecdote && dialog.open) {
      dialog.close();
    }
  }, [activeAnecdote]);

  const openAnecdote = (anecdote) => {
    const result = unlockOnce(
      `anecdote:${anecdote.id}`,
      ticketPrice,
      `Town Anecdote · ${anecdote.title}`,
    );
    if (!result.ok) {
      setWalletWarning(true);
      return;
    }

    setWalletWarning(false);
    setActiveAnecdoteId(anecdote.id);
  };

  return (
    <>
      <section className="tt-anecdote-archive" aria-labelledby="tt-anecdote-title">
        <header className="tt-anecdote-heading">
          <div>
            <span className="tt-anecdote-kicker">THE COMMONWEALTH MEMORY ARCHIVE · 10 VOICES</span>
            <h3 id="tt-anecdote-title">Stories kept <em>between the headlines.</em></h3>
            <p>
              Timeless memories told by the neighbours who were there: old customs,
              useful discoveries, and small acts that became part of a town.
            </p>
          </div>
          <label className="tt-anecdote-filter">
            <span>Browse the archive</span>
            <select value={townFilter} onChange={(event) => setTownFilter(event.target.value)}>
              <option value="all">All ten towns</option>
              {TOFFEETOWNS.map((town) => (
                <option key={town.id} value={town.id}>{town.name}</option>
              ))}
            </select>
          </label>
        </header>

        <div className="tt-anecdote-grid">
          {anecdotes.map((anecdote, index) => {
            const isUnlocked = unlocked.includes(`anecdote:${anecdote.id}`);
            return (
              <article className="tt-anecdote-card" key={anecdote.id}>
                <div className="tt-anecdote-card-top">
                  <span className="tt-anecdote-index">{String(index + 1).padStart(2, '0')}</span>
                  <span className="tt-anecdote-category">{anecdote.category}</span>
                </div>
                <span className="tt-anecdote-town">{anecdote.townName} · {anecdote.place}</span>
                <h4>{anecdote.title}</h4>
                <p className="tt-anecdote-excerpt">{anecdote.excerpt}</p>
                <div className="tt-anecdote-card-bottom">
                  <span>Remembered by <b>{anecdote.narrator}</b></span>
                  <button type="button" onClick={() => openAnecdote(anecdote)}>
                    {isUnlocked ? 'Revisit memory' : `Open archive note · ${ticketPrice} coins`}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <p className="tt-anecdote-pricing-note">
          The excerpt is free. One 5-Cocoa-Coin ticket opens the full memory for repeat visits in this browser.
        </p>
        {walletWarning ? (
          <p className="tt-wallet-warning" role="status">
            This memory costs {ticketPrice} Cocoa Coins; your purse has {balance}. Visit the{' '}
            <Link href="/town-treasury">Town Treasury</Link> for more rehearsal coins.
          </p>
        ) : null}
      </section>

      <dialog
        ref={dialogRef}
        className="tt-anecdote-dialog"
        aria-labelledby="tt-anecdote-dialog-title"
        onClose={() => setActiveAnecdoteId(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        {activeAnecdote ? (
          <article className="tt-anecdote-reading">
            <div className="tt-anecdote-reading-mark" aria-hidden="true">✦</div>
            <button
              ref={closeButtonRef}
              className="tt-anecdote-close"
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close anecdote"
              autoFocus
            >
              ×
            </button>
            <span className="tt-anecdote-kicker">{activeAnecdote.category} · {activeAnecdote.townName}</span>
            <h3 id="tt-anecdote-dialog-title">{activeAnecdote.title}</h3>
            <p className="tt-anecdote-reading-place">{activeAnecdote.place}</p>
            <p className="tt-anecdote-reading-story">{activeAnecdote.story}</p>
            <p className="tt-anecdote-attribution">Remembered and retold by <b>{activeAnecdote.narrator}</b></p>
            <button className="tt-anecdote-return" type="button" onClick={() => dialogRef.current?.close()}>
              Return to the archive
            </button>
          </article>
        ) : null}
      </dialog>
    </>
  );
}
