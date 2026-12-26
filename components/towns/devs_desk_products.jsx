'use client';
/* ============================================================
   TOFFEETOWNS · components/towns/devs_desk_products.jsx
   Reusable Section Container 1 for Dev's Desk:
   📦 PRODUCTS & QUALITY RATINGS (scoped to selected town!)
   Accordions: Airwaves · Anecdotes · Duos · Faction · Twist
   with live 0–10 editable scores, Domain pills, ON/OFF plug,
   auto-suggestions & Approve / Needs-Edit review buttons.
   ============================================================ */
import { useState } from 'react';
import Link from 'next/link';

export default function DevsDeskProducts({
  townName,
  groups,
  domainMeta,
  approvals,
  isPlugged,
  flipPlug,
  setApproval,
  getScore,
  setScore,
  calcOverall,
  getSuggestion,
}) {
  const [openId, setOpenId] = useState('airwaves');

  return (
    <section className="tt-dd-card" aria-labelledby="dd-sec-products">
      <div className="tt-dd-card-head">
        <span className="tt-dd-sec-kicker">SECTION 1 · PRODUCTS &amp; RATINGS</span>
        <h2 id="dd-sec-products">
          <em>{townName}</em> · Story Products
        </h2>
        <p>
          Expand any product accordion below to inspect domains, tweak quality ratings in real time
          (0–10), plug or unplug items, and mark each one approved or ready for edits.
        </p>
      </div>

      <div className="tt-dd-accordions">
        {groups.map((group) => {
          const isOpen = openId === group.id;
          return (
            <div key={group.id} className={`tt-dd-acc${isOpen ? ' is-open' : ''}`}>
              <button
                type="button"
                className="tt-dd-acc-head"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? '' : group.id)}
              >
                <strong>{group.label}</strong>
                <span className="tt-dd-acc-meta">
                  {group.items.length} item{group.items.length === 1 ? '' : 's'} {isOpen ? '▲' : '▼'}
                </span>
              </button>
              {isOpen && (
                <div className="tt-dd-acc-body">
                  {group.items.length === 0 ? (
                    <p style={{ margin: 0, fontSize: 13.5, color: '#5b4339' }}>
                      No items match this Town + Domain filter yet.
                    </p>
                  ) : (
                    <div className="tt-tr-table-wrap">
                      <table className="tt-dd-table">
                        <thead>
                          <tr>
                            <th>Title &amp; Meta</th>
                            <th>Domain</th>
                            <th>Art</th>
                            <th>Dialogue</th>
                            <th>Flow</th>
                            <th>WebP</th>
                            <th>Overall</th>
                            <th>Plug</th>
                            <th>Review</th>
                          </tr>
                        </thead>
                        <tbody>
                          {group.items.map((item) => {
                            const status = approvals[item.id] || 'pending';
                            const liveOverall = calcOverall(item);
                            const on = isPlugged(item.id, liveOverall >= 7);
                            const dm = domainMeta[item.domain] || {
                              icon: '📌',
                              label: item.domain || 'General',
                              color: '#475569',
                            };
                            return (
                              <tr key={item.id}>
                                <td>
                                  <Link href={item.href} className="tt-dd-ep-link">{item.title}</Link>
                                  <small className="tt-dd-ep-meta">{item.town} · {item.meta}</small>
                                  <em className="tt-dd-sug">{getSuggestion(item)}</em>
                                </td>
                                <td>
                                  <span
                                    style={{
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      gap: 4,
                                      padding: '3px 9px',
                                      borderRadius: 999,
                                      background: `${dm.color}18`,
                                      color: dm.color,
                                      border: `1.5px solid ${dm.color}55`,
                                      fontSize: 11,
                                      fontWeight: 800,
                                      whiteSpace: 'nowrap',
                                    }}
                                  >
                                    {dm.icon} {dm.label}
                                  </span>
                                </td>
                                {['art', 'dialogue', 'pacing', 'webp'].map((metric) => {
                                  const val = getScore(item, metric);
                                  return (
                                    <td key={metric}>
                                      <input
                                        type="number"
                                        min={0}
                                        max={10}
                                        step={0.5}
                                        aria-label={`${item.title} ${metric} rating`}
                                        className="tt-dd-score-input"
                                        value={val === null ? '' : val}
                                        placeholder="—"
                                        onChange={(e) => setScore(item.id, metric, e.target.value)}
                                      />
                                    </td>
                                  );
                                })}
                                <td className="is-overall"><strong>{liveOverall.toFixed(1)}</strong></td>
                                <td>
                                  <button
                                    type="button"
                                    className={`tt-dd-plug${on ? ' is-on' : ''}`}
                                    onClick={() => flipPlug(item.id, liveOverall >= 7)}
                                  >
                                    {on ? 'ON' : 'OFF'}
                                  </button>
                                </td>
                                <td>
                                  <div className="tt-dd-dec-btns">
                                    <button
                                      type="button"
                                      className={`is-ok${status === 'approved' ? ' is-active' : ''}`}
                                      onClick={() => setApproval(item.id, status === 'approved' ? 'pending' : 'approved')}
                                    >
                                      ✓
                                    </button>
                                    <button
                                      type="button"
                                      className={`is-fix${status === 'edit' ? ' is-active' : ''}`}
                                      onClick={() => setApproval(item.id, status === 'edit' ? 'pending' : 'edit')}
                                    >
                                      ✎
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

