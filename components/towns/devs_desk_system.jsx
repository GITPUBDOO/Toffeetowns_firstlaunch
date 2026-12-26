'use client';
/* ============================================================
   TOFFEETOWNS · components/towns/devs_desk_system.jsx
   Reusable Section Container 4 for Dev's Desk:
   ⚙️ SYSTEM SWITCHES, QUICK PAGE LINKS & NOTES FOR NEXT CHAT
   ============================================================ */
import Link from 'next/link';
import DevsDeskDropdown from '@/components/towns/devs_desk_dropdown';

export default function DevsDeskSystem({
  switches,
  isPlugged,
  flipPlug,
  pageOptions,
  townOptions,
  jumpPage,
  setJumpPage,
  jumpTown,
  setJumpTown,
  notes,
  onNotesChange,
  onCopySummary,
  copied,
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <section className="tt-dd-card" aria-labelledby="dd-sec-sys">
        <div className="tt-dd-card-head">
          <span className="tt-dd-sec-kicker">SECTION 4 · SYSTEM CONTROLS</span>
          <h2 id="dd-sec-sys">
            Switches &amp; <em>Launch Readiness</em>
          </h2>
          <p>Toggle local planning switches without affecting live users or database rules.</p>
        </div>
        <div className="tt-dd-toggles">
          {switches.map((s) => {
            const on = isPlugged(s.id, s.on);
            return (
              <button
                key={s.id}
                type="button"
                className={`tt-dd-toggle${on ? ' is-on' : ''}`}
                onClick={() => flipPlug(s.id, s.on)}
              >
                <div><strong>{s.label}</strong><small>{s.detail}</small></div>
                <span className="tt-dd-pill">{on ? 'ON' : 'OFF'}</span>
              </button>
            );
          })}
        </div>
      </section>

      <div className="tt-dd-split">
        <section className="tt-dd-card">
          <div className="tt-dd-card-head">
            <h2>Quick Page <em>Links</em></h2>
            <p>Pick any page or town from the themed dropdowns below and jump straight in.</p>
          </div>
          <div className="tt-dd-drops">
            <div className="tt-dd-drop-group">
              <label htmlFor="dd-jump-page" className="tt-dd-drop-label" style={{ color: '#15803d' }}>
                Open App Page
              </label>
              <div className="tt-dd-drop-row">
                <DevsDeskDropdown
                  id="dd-jump-page"
                  value={jumpPage}
                  onChange={setJumpPage}
                  options={pageOptions}
                  menuPlacement="up"
                  ariaLabel="Open App Page"
                />
                <Link href={jumpPage} className="tt-dd-go-btn">Go →</Link>
              </div>
            </div>

            <div className="tt-dd-drop-group">
              <label htmlFor="dd-jump-town" className="tt-dd-drop-label" style={{ color: '#1d4ed8' }}>
                Open Town Inside Airwaves
              </label>
              <div className="tt-dd-drop-row">
                <DevsDeskDropdown
                  id="dd-jump-town"
                  value={jumpTown}
                  onChange={setJumpTown}
                  options={townOptions}
                  menuPlacement="up"
                  ariaLabel="Open Town Inside Airwaves"
                />
                <Link href={`/town-playhouse?townId=${jumpTown}`} className="tt-dd-go-btn is-blue">Go →</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="tt-dd-card">
          <div className="tt-dd-card-head tt-dd-notes-head">
            <div>
              <h2>Notes for <em>Next Chat</em></h2>
              <p>Auto-saved locally in your browser.</p>
            </div>
            <button type="button" className="tt-ctrl-btn is-back" onClick={onCopySummary}>
              {copied ? '✓ Copied!' : 'Copy Summary'}
            </button>
          </div>
          <textarea
            className="tt-dd-textarea"
            rows={5}
            value={notes}
            onChange={(e) => onNotesChange(e.target.value)}
            placeholder="Write town-wise edits, plug/unplug notes, or Storage approval decisions..."
          />
        </section>
      </div>
    </div>
  );
}

