'use client';
import { useRouter } from 'next/navigation';
import Reveal from '@/components/Reveal';
import { I } from '@/components/Icons';
import { useApp } from '@/store/useAppStore';
import { OFFERINGS } from '@/content/offerings';
import { money } from '@/lib/format';

/* The premium featured ad — what the house actually offers.
   Not a photo store: curation, commissions, editions, membership
   and licensing. Prints remain the beautiful entry point. */
export default function Offerings() {
  const artworks = useApp((s) => s.artworks);
  const router = useRouter();
  const byId = (id) => artworks.find((a) => a.id === id);
  const featured = OFFERINGS.slice(0, 2);   /* signature wall + commission */
  const rest = OFFERINGS.slice(2, 5);       /* vault · field pass · licensing */

  return (
    <section className="section band-offer" id="offerings">
      <div className="section-inner">
        <div className="section-top">
          <Reveal className="section-head">
            <span className="eyebrow">What does a photographic house actually offer?</span>
            <h2>We don&apos;t sell pictures. <em>We stage the moment the world said go.</em></h2>
            <p>Anyone can print a photograph. Greenlight is a photographic house — we compose walls, take commissions, mint small editions, tell bedtime stories in 3D, and license whole exhibitions, each with the museum craft of our prints.</p>
          </Reveal>
          <Reveal delay={0.15}>
            <button className="section-link" onClick={() => router.push('/offerings')}>
              See all offerings {I.arrow({ width: 15, height: 15 })}
            </button>
          </Reveal>
        </div>

        <div className="offer-grid">
          {featured.map((o, i) => {
            const cover = byId(o.coverId);
            return (
              <Reveal key={o.id} delay={i * 0.1} className="offer-card" style={{ gridColumn: i === 0 ? 'span 1' : undefined }}>
                <div className="oc-media">
                  {cover ? <img src={cover.img} alt={o.name} loading="lazy" /> : null}
                  <span className="oc-kicker">{o.kicker}</span>
                </div>
                <div className="oc-body">
                  <h3>{o.name}</h3>
                  <span className="oc-tg">{o.tagline}</span>
                  <p className="oc-sum">{o.summary}</p>
                  <div className="oc-includes">
                    {o.includes.slice(0, 3).map((inc) => <li key={inc}>{inc}</li>)}
                  </div>
                  <div className="oc-meta">
                    <span className="oc-price">
                      <span className="p">{money(o.from)}</span>
                      <span className="u">{o.unit}</span>
                    </span>
                    <button className="btn btn-solid" onClick={() => router.push('/offerings')}>Begin {I.arrow({})}</button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="offer-grid" style={{ marginTop: 16 }}>
          {rest.map((o, i) => {
            const cover = byId(o.coverId);
            return (
              <Reveal key={o.id} delay={i * 0.08} className="offer-card">
                <div className="oc-media">
                  {cover ? <img src={cover.img} alt={o.name} loading="lazy" /> : null}
                  <span className="oc-kicker">{o.kicker}</span>
                </div>
                <div className="oc-body">
                  <h3>{o.name}</h3>
                  <span className="oc-tg">{o.tagline}</span>
                  <div className="oc-meta">
                    <span className="oc-price">
                      <span className="p">{money(o.from)}</span>
                      <span className="u">{o.unit}</span>
                    </span>
                    <button className="btn" onClick={() => router.push('/offerings')}>Explore {I.arrow({})}</button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
