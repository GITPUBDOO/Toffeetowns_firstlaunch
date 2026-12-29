'use client';
/* ============================================================
   TOFFEETOWNS · components/towns/ProfilePage.jsx
   Dedicated Traveller Profile page with full-bleed hero and
   neatly arranged card sections:
   - Traveller Identity & Editable Name (synced with Newspaper)
   - Cocoa Coin Balance & Last 10 Transactions
   - Bookmarked / Wishlisted Stories
   - Watched Products & 90-Day Validity countdown
   - Helpful Traveller Notes (cards/chocolates/toffees rewards)
   ============================================================ */
import { useEffect, useState } from 'react';
import Link from 'next/link';
import TownPageHero from '@/components/towns/TownPageHero';
import { useCoinStore } from '@/store/useCoinStore';
import ProfileHometownHome from '@/components/towns/profile_hometown_home';
import { generateStory, STORY_FILES } from '@/content/story-engine';
import { TOFFEETOWNS } from '@/content/toffeetowns';

const NAME_KEY = 'toffeetowns-reader-name';
const BOOKMARK_KEY = 'toffeetowns-playhouse-bookmarks';
const WATCHED_KEY = 'toffeetowns-playhouse-watched';
const NINETY_DAYS_MS = 90 * 24 * 60 * 60 * 1000;

function resolveStory(storyKey) {
  /* Format: story:<townId>:<fileId> */
  const parts = String(storyKey || '').split(':');
  if (parts[0] !== 'story' || parts.length < 3) return null;
  const [, townId, fileId] = parts;
  const town = TOFFEETOWNS.find((t) => t.id === townId);
  const file = STORY_FILES.find((f) => f.id === fileId);
  if (!town || !file) return null;
  const story = generateStory(townId, fileId);
  return { town, file, story, key: storyKey };
}

export default function ProfilePage() {
  const balance = useCoinStore((s) => s.balance);
  const passCoins = useCoinStore((s) => s.passCoins);
  const topUpCoins = useCoinStore((s) => s.topUpCoins);
  const activePass = useCoinStore((s) => s.activePass);
  const queuedPasses = useCoinStore((s) => s.queuedPasses);
  const hasHydrated = useCoinStore((s) => s.hasHydrated);
  const unlocked = useCoinStore((s) => s.unlocked);
  const transactions = useCoinStore((s) => s.transactions);

  const [travellerName, setTravellerName] = useState('');
  const [txOpen, setTxOpen] = useState(false);
  const [nameInput, setNameInput] = useState('');
  const [savedNotice, setSavedNotice] = useState('');
  const [bookmarks, setBookmarks] = useState([]);
  const [watchedMap, setWatchedMap] = useState({});

  useEffect(() => {
    try {
      const savedName = window.localStorage.getItem(NAME_KEY) || '';
      setTravellerName(savedName);
      setNameInput(savedName);
      const bm = JSON.parse(window.localStorage.getItem(BOOKMARK_KEY) || '[]');
      if (Array.isArray(bm)) setBookmarks(bm);
      const wm = JSON.parse(window.localStorage.getItem(WATCHED_KEY) || '{}');
      if (wm && typeof wm === 'object') setWatchedMap(wm);
    } catch {
      /* ignore corrupt storage */
    }
  }, []);

  const saveTravellerName = (e) => {
    e.preventDefault();
    const clean = nameInput.trim().slice(0, 28);
    if (!clean) return;
    setTravellerName(clean);
    window.localStorage.setItem(NAME_KEY, clean);
    setSavedNotice(`Welcome aboard, ${clean}! Your name now appears in The Chocolate Daily too.`);
    setTimeout(() => setSavedNotice(''), 3500);
  };

  const removeBookmark = (storyKey) => {
    setBookmarks((cur) => {
      const next = cur.filter((k) => k !== storyKey);
      window.localStorage.setItem(BOOKMARK_KEY, JSON.stringify(next));
      return next;
    });
  };

  const bookmarkedItems = bookmarks.map(resolveStory).filter(Boolean);
  const watchedKeys = Array.from(new Set([...Object.keys(watchedMap), ...unlocked.filter((k) => k.startsWith('story:'))]));
  const watchedItems = watchedKeys
    .map((key) => {
      const resolved = resolveStory(key);
      if (!resolved) return null;
      const ts = watchedMap[key] || Date.now();
      const remainingMs = ts + NINETY_DAYS_MS - Date.now();
      const daysLeft = Math.max(0, Math.ceil(remainingMs / (24 * 60 * 60 * 1000)));
      return { ...resolved, daysLeft, valid: daysLeft > 0 };
    })
    .filter(Boolean);

  const displayName = travellerName || 'Visiting Traveller';

  return (
    <main className="tt-profile-page">
      {/* Full-bleed immersive hero */}
      <TownPageHero
        eyebrow="My Cottage · Commonwealth of ToffeeTowns"
        title="Hello Traveller,"
        accent="Welcome Home to Your Cottage."
        description="Your cozy home inside ChocoBrook holds everything you have saved, watched, and unlocked. Step through each room for warm neighbour notes, your Cocoa Coin pantry, story library, and badges."
        image="/images/toffeetowns/caramel-cove/grand-harbour-pier.webp"
      />

      <div className="pf-wrap">
        {/* 1. Identity & Quick Summary Cards */}
        <section className="pf-grid-top" id="overview">
          <div className="pf-card pf-id-card">
            <div className="pf-avatar">
              <img src="/images/caramel-cove/starcast/pipkin-nutterby.webp" alt="Traveller Avatar" draggable={false} />
            </div>
            <div className="pf-id-body">
              <span className="pf-tag">✦ Registered Traveller</span>
              <h2>{displayName}</h2>
              <p>Home Port: Caramel Cove · Confection Year 801</p>
              <form className="pf-name-form" onSubmit={saveTravellerName}>
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="Enter your Traveller name"
                  maxLength={28}
                  aria-label="Your Traveller name"
                />
                <button type="submit" className="pf-btn-primary">Save Name</button>
              </form>
              {savedNotice ? <small className="pf-saved-msg">{savedNotice}</small> : null}
            </div>
          </div>

          <div className="pf-card pf-mini-stats">
            <div>
              <small>Coin Balance</small>
              <strong>{hasHydrated ? balance : '…'}</strong>
              <span>Cocoa Coins · No expiry</span>
            </div>
            <div>
              <small>Bookmarked</small>
              <strong>{bookmarkedItems.length}</strong>
              <span>Saved Stories</span>
            </div>
            <div>
              <small>Active Passes</small>
              <strong>{watchedItems.filter((w) => w.valid).length}</strong>
              <span>90-Day Valid</span>
            </div>
          </div>
        </section>

        {/* 2. My Hometown Home (Zig-Zag 65/35 Rooms · Coins · Badges · Library · Welcomes!) */}
        <ProfileHometownHome
          lp={unlocked.length * 50 + watchedItems.length * 25}
          badgeCount={Math.max(1, watchedItems.length)}
          balance={hasHydrated ? balance : 0}
          passCoins={hasHydrated ? passCoins : 0}
          topUpCoins={hasHydrated ? topUpCoins : 0}
          unlockedCount={unlocked.length}
          watchedCount={watchedItems.length}
        />

        {/* 3. Watched Products & 90-Day Validity */}
        <section className="pf-card" id="watched">
          <div className="pf-sec-head">
            <div>
              <span className="pf-tag is-green">✓ Watch History &amp; Validity</span>
              <h2>Watched Products &amp; 90-Day Passes</h2>
            </div>
            <Link href="/town-playhouse" className="pf-link-pill">Browse Playhouse →</Link>
          </div>
          {watchedItems.length ? (
            <div className="pf-items-grid">
              {watchedItems.map((item) => (
                <article className="pf-item-card" key={item.key}>
                  <div className="pf-item-img">
                    <img src={item.town.image} alt={item.story.title} />
                    <span className={`pf-valid-pill${item.valid ? ' is-active' : ''}`}>
                      {item.valid ? `✓ ${item.daysLeft}d left` : 'Expired'}
                    </span>
                  </div>
                  <div className="pf-item-body">
                    <small>{item.town.name} · {item.file.label}</small>
                    <h3>{item.story.title}</h3>
                    <Link
                      href={`/town-playhouse?townId=${item.town.id}&fileId=${item.file.id}#story-files`}
                      className="pf-btn-small"
                    >
                      ▶ Watch Again
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="pf-empty">
              You haven’t watched any Playhouse episodes yet, Traveller. Unlocked shows stay active
              right here for <strong>90 full days</strong>!
            </p>
          )}
        </section>

        {/* 3. Bookmarked / Wishlisted Stories */}
        <section className="pf-card" id="bookmarks">
          <div className="pf-sec-head">
            <div>
              <span className="pf-tag is-gold">★ Saved Shelf</span>
              <h2>Bookmarked &amp; Wishlisted Stories</h2>
            </div>
            <Link href="/town-playhouse" className="pf-link-pill">Add More →</Link>
          </div>
          {bookmarkedItems.length ? (
            <div className="pf-items-grid">
              {bookmarkedItems.map((item) => (
                <article className="pf-item-card" key={item.key}>
                  <div className="pf-item-img">
                    <img src={item.town.image} alt={item.story.title} />
                  </div>
                  <div className="pf-item-body">
                    <small>{item.town.name} · {item.file.label}</small>
                    <h3>{item.story.title}</h3>
                    <div className="pf-item-actions">
                      <Link
                        href={`/town-playhouse?townId=${item.town.id}&fileId=${item.file.id}#story-files`}
                        className="pf-btn-small"
                      >
                        Open →
                      </Link>
                      <button
                        type="button"
                        className="pf-btn-ghost"
                        onClick={() => removeBookmark(item.key)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="pf-empty">
              No bookmarks yet! Tap <strong>☆ Bookmark</strong> on any story inside the Playhouse to
              pin it to your personal shelf.
            </p>
          )}
        </section>

        {/* 4. Coin Balance & Last 10 Transactions (Clean Accordion — collapsed by default!) */}
        <section className="pf-card" id="wallet">
          <button
            type="button"
            onClick={() => setTxOpen((v) => !v)}
            aria-expanded={txOpen}
            style={{
              width: '100%',
              background: 'none',
              border: 'none',
              padding: 0,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              flexWrap: 'wrap',
              textAlign: 'left',
            }}
          >
            <div>
              <span className="pf-tag is-blue">🪙 Brass Ledger</span>
              <h2 style={{ margin: '6px 0 0' }}>
                Coin Purse &amp; Last 10 Transactions
              </h2>
            </div>
            <span
              style={{
                padding: '7px 14px',
                borderRadius: 999,
                background: '#172b4d',
                color: '#fde047',
                fontSize: 12.5,
                fontWeight: 800,
              }}
            >
              {hasHydrated ? balance : '…'} Coins · {txOpen ? 'Hide ▲' : 'Show ▼'}
            </span>
          </button>

          {txOpen && (
            <div style={{ marginTop: 14 }}>
              <div className="pf-balance-strip" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                <div>
                  <span>Current Purse Balance: </span>
                  <strong>{hasHydrated ? balance : '…'} Cocoa Coins</strong>
                </div>
                <Link href="/town-treasury" className="pf-link-pill">Visit Treasury →</Link>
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
                <p className="pf-empty">No transactions yet. Unlock an Anecdote or Playhouse episode to see it here.</p>
              )}
            </div>
          )}
        </section>

        {/* 5. Good to Know */}
        <section className="pf-info-grid">
          <div className="pf-card pf-info-card">
            <h3>🎫 90-Day Watch Passes</h3>
            <p>Every unlocked Playhouse episode can be rewatched as many times as you like for 90 days from the moment you reserve your seat.</p>
          </div>
          <div className="pf-card pf-info-card">
            <h3>🍫 Collectible Rewards</h3>
            <p>Milestones and streaks reward collectible cards, chocolates, and toffees. Cocoa Coins unlock experiences directly and never expire.</p>
          </div>
          <div className="pf-card pf-info-card">
            <h3>🏘️ Growing Commonwealth</h3>
            <p>Caramel Cove is open today—nine neighbouring towns are preparing their stations, stories, and cast rosters to join next.</p>
          </div>
        </section>
      </div>
    </main>
  );
}

