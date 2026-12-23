'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { getTownMoment } from '@/content/story-engine';
import { COCOA_PRODUCTS } from '@/content/cocoa-products';
import CharacterAvatar from '@/components/home/CharacterAvatar';
import ShareLinkButton from '@/components/home/ShareLinkButton';
import { useCoinStore } from '@/store/useCoinStore';
import { MediaExpandButton, MediaImage } from '@/components/MediaViewer';

export default function TownMoments({ townId = null, initialHour = null }) {
  const [momentHour, setMomentHour] = useState(initialHour ?? 0);
  const [momentOffset, setMomentOffset] = useState(0);
  const [selectedMomentId, setSelectedMomentId] = useState(null);
  const [activeMoment, setActiveMoment] = useState(null);
  const [walletWarning, setWalletWarning] = useState(false);
  const momentDialog = useRef(null);
  const closeButton = useRef(null);
  const balance = useCoinStore((state) => state.balance);
  const unlocked = useCoinStore((state) => state.unlocked);
  const unlockOnce = useCoinStore((state) => state.unlockOnce);
  const ticketPrice = COCOA_PRODUCTS.momentTicket.price;
  const momentPool = useMemo(
    () => Array.from({ length: 24 }, (_, hour) => getTownMoment(hour)).filter((moment) => !townId || moment.townId === townId),
    [townId],
  );
  const visibleMoments = useMemo(() => {
    const count = Math.min(4, momentPool.length);
    const clockIndex = momentPool.findIndex((moment) => moment.hour >= momentHour);
    const start = ((Math.max(0, clockIndex) + momentOffset) % momentPool.length + momentPool.length) % momentPool.length;
    return Array.from({ length: count }, (_, index) => momentPool[(start + index) % momentPool.length]);
  }, [momentHour, momentOffset, momentPool]);

  useEffect(() => {
    if (initialHour !== null) return undefined;
    const updateHour = () => setMomentHour(new Date().getHours());
    updateHour();
    const timer = window.setInterval(updateHour, 60_000);
    return () => window.clearInterval(timer);
  }, [initialHour]);

  useEffect(() => {
    if (selectedMomentId && !visibleMoments.some((moment) => moment.id === selectedMomentId)) {
      setSelectedMomentId(null);
    }
  }, [selectedMomentId, visibleMoments]);

  useEffect(() => {
    const dialog = momentDialog.current;
    if (!dialog) return;
    if (activeMoment && !dialog.open) dialog.showModal();
    if (!activeMoment && dialog.open) dialog.close();
  }, [activeMoment]);

  const featuredMoment = visibleMoments.find((moment) => moment.id === selectedMomentId) ?? visibleMoments[0];
  const momentPicks = visibleMoments.filter((moment) => moment.id !== featuredMoment.id);
  const ticketKey = (moment) => `moment:${moment.id}`;
  const isUnlocked = (moment) => unlocked.includes(ticketKey(moment));
  const shareUrl = (moment) => `/town-center?hour=${moment.hour}${townId ? `&townId=${encodeURIComponent(townId)}` : ''}`;
  const browseStep = townId ? 1 : 4;

  const openMoment = (moment) => {
    setWalletWarning(false);
    if (!isUnlocked(moment)) {
      const result = unlockOnce(ticketKey(moment), ticketPrice, `Town Moment · ${moment.title}`);
      if (!result.ok) {
        setWalletWarning(true);
        return;
      }
    }
    setActiveMoment(moment);
  };

  return (
    <>
      <section className="tt-moments" id="tt-moments" aria-labelledby="tt-moments-title">
        <div className="tt-moments-heading">
          <div>
            <span className="tt-story-episode">THE TOWN TICKER · LITTLE HAPPENINGS ALL DAY</span>
            <h3 id="tt-moments-title">A small moment is <em>always brewing.</em></h3>
            <p>Choose a little happening to feature, then use a {ticketPrice}-coin ticket to step inside the full scene.</p>
          </div>
          <div className="tt-moments-controls" aria-label="Browse Town Moments">
            <button type="button" onClick={() => { setMomentOffset((offset) => (offset + momentPool.length - browseStep) % momentPool.length); setSelectedMomentId(null); }} aria-label="Show earlier Town Moments">
              ← Earlier
            </button>
            <span className="tt-town-clock">
              <small>{townId ? 'TOWN CLOCK' : 'LOCAL TOWN CLOCK'}</small>
              <time key={momentHour} dateTime={`${String(momentHour).padStart(2, '0')}:00`}>
                {String(momentHour).padStart(2, '0')}:00
              </time>
            </span>
            <button type="button" onClick={() => { setMomentOffset((offset) => (offset + browseStep) % momentPool.length); setSelectedMomentId(null); }} aria-label="Show later Town Moments">
              Later →
            </button>
          </div>
        </div>

        <div className="tt-moment-grid">
          <div className="tt-moment-feature-shell">
            <button
              type="button"
              className="tt-moment-feature"
              onClick={() => openMoment(featuredMoment)}
              aria-haspopup="dialog"
              aria-label={`${isUnlocked(featuredMoment) ? 'Open' : `Unlock for ${ticketPrice} Cocoa Coins`} ${featuredMoment.title} at ${featuredMoment.place}, ${featuredMoment.townName}`}
            >
              <span className="tt-moment-feature-art" aria-hidden="true">
                <MediaImage
                  src={featuredMoment.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  placeholderTitle={`${featuredMoment.townName} moment art is being prepared`}
                />
                <span className="tt-flip-flap" aria-hidden="true"></span>
                <span className="tt-moment-feature-hour">
                  <time dateTime={`${String(featuredMoment.hour).padStart(2, '0')}:00`}>
                    {String(featuredMoment.hour).padStart(2, '0')}:00
                  </time>
                  <small>TOWN MOMENT</small>
                </span>
                <span className="tt-moment-feature-spark" aria-hidden="true">✦</span>
              </span>
              <span className="tt-moment-feature-copy">
                <span className="tt-moment-town">{featuredMoment.townName} · {featuredMoment.place}</span>
                <strong>{featuredMoment.title}</strong>
                <span className="tt-moment-feature-story">{featuredMoment.story}</span>
                <span className="tt-moment-read">
                  {isUnlocked(featuredMoment) ? 'Revisit this moment' : `Unlock moment · ${ticketPrice} Cocoa Coins`}
                  <i aria-hidden="true">↗</i>
                </span>
              </span>
            </button>
            <ShareLinkButton
              className="tt-moment-share"
              title={featuredMoment.title}
              text={`Step into ${featuredMoment.title} at ${featuredMoment.place}, ${featuredMoment.townName}.`}
              url={shareUrl(featuredMoment)}
            />
          </div>
          <div className="tt-moment-picks" role="group" aria-label="Choose another Town Moment">
            {momentPicks.map((moment) => (
              <div className="tt-moment-pick-shell" key={moment.id}>
                <button
                  type="button"
                  className="tt-moment-pick"
                  onClick={() => { setSelectedMomentId(moment.id); setWalletWarning(false); }}
                  aria-label={`Feature ${moment.title} at ${moment.place}, ${moment.townName}`}
                >
                  <span className="tt-moment-pick-art" aria-hidden="true">
                    <MediaImage
                      src={moment.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      placeholderTitle={`${moment.townName} moment art is being prepared`}
                    />
                    <span className="tt-flip-flap" aria-hidden="true"></span>
                    <time
                      className="tt-moment-pick-hour"
                      dateTime={`${String(moment.hour).padStart(2, '0')}:00`}
                    >
                      {String(moment.hour).padStart(2, '0')}:00
                    </time>
                  </span>
                  <span className="tt-moment-pick-copy">
                    <span className="tt-moment-town">{moment.townName} · {moment.place}</span>
                    <strong>{moment.title}</strong>
                    <span>{moment.story}</span>
                  </span>
                  <span className="tt-moment-pick-arrow" aria-hidden="true">↗</span>
                </button>
                <ShareLinkButton
                  className="tt-moment-share tt-moment-pick-share"
                  title={moment.title}
                  text={`Step into ${moment.title} at ${moment.place}, ${moment.townName}.`}
                  url={shareUrl(moment)}
                />
              </div>
            ))}
          </div>
        </div>

        {walletWarning ? (
          <p className="tt-wallet-warning" role="status">
            Your purse has {balance} Cocoa Coins. Visit the <Link href="/town-treasury">Town Treasury</Link> for more.
          </p>
        ) : null}
      </section>

      <dialog
        ref={momentDialog}
        className="tt-moment-dialog"
        aria-labelledby="tt-moment-detail-title"
        onClose={() => setActiveMoment(null)}
        onClick={(event) => {
          if (event.target === momentDialog.current) momentDialog.current?.close();
        }}
      >
        {activeMoment && (
          <article className="tt-moment-detail">
            <div className="tt-moment-detail-art">
              <MediaImage
                src={activeMoment.image}
                alt={activeMoment.imageAlt}
                placeholderTitle={`${activeMoment.townName} moment art is being prepared`}
              />
              <MediaExpandButton
                src={activeMoment.image}
                alt={activeMoment.imageAlt}
                label={`${activeMoment.townName} · ${activeMoment.place}`}
                className="tt-moment-art-expand"
              />
              <span>{String(activeMoment.hour).padStart(2, '0')}:00 · {activeMoment.townName}</span>
            </div>
            <div className="tt-moment-detail-copy">
              <button
                ref={closeButton}
                type="button"
                className="tt-moment-detail-close"
                onClick={() => momentDialog.current?.close()}
                aria-label="Close Town Moment"
                autoFocus
              >
                ×
              </button>
              <span className="tt-reader-scene-meta">{activeMoment.place} · CONFECTION YEAR 801</span>
              <h3 id="tt-moment-detail-title">{activeMoment.title}</h3>
              <p>{activeMoment.story}</p>
              <blockquote className="tt-moment-quote">
                <CharacterAvatar name={activeMoment.cast[0].name} />
                <span className="tt-character-quote-copy">
                  <b>{activeMoment.cast[0].name}</b>
                  {activeMoment.dialogue}
                </span>
              </blockquote>
              <p className="tt-moment-punchline">{activeMoment.punchline}</p>
              <div className="tt-reader-cast" aria-label="Characters in this moment">
                {activeMoment.cast.map((character) => (
                  <span key={`${activeMoment.id}-${character.name}`}>{character.name} · {character.role}</span>
                ))}
              </div>
              <button type="button" className="tt-moment-back" onClick={() => momentDialog.current?.close()}>
                Back to the Town Center
              </button>
            </div>
          </article>
        )}
      </dialog>
    </>
  );
}
