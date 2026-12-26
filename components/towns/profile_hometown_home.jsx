'use client';
/* ============================================================
   TOFFEETOWNS · components/towns/profile_hometown_home.jsx
   "My Hometown Home" — inspired directly by Caramel_Cottage.tsx!
   - Choose your Home Town out of 3 launch towns:
     Caramel Cove · Cocoa Canyon · Banoffee Valley
   - Engraved Brass & Enamel Address Plate right on the front:
     (Editable House Name · No. XX · Real Street · Town ·
      The Commonwealth of ChocoBrook)
   - Interactive Inside-the-Home Room Switcher using real WebP art:
     Exterior · Living Room · Kitchen · Bedroom · Balcony · Backyard
   - Basic (0–199 LP) -> Medium (200–499 LP) -> Advanced (500+ LP)
   ============================================================ */
import { useEffect, useState } from 'react';
import Link from 'next/link';

const HOME_TOWN_KEY = 'toffeetowns-home-town-v1';
const HOUSE_NAME_KEY = 'toffeetowns-house-name-v1';

const HOMETOWNS = [
  {
    id: 'caramel-cove',
    name: 'Caramel Cove',
    street: 'Lantern Canal Lane',
    defaultNo: '14',
    icon: '⚓',
    color: '#0d9488',
    perk: 'Canal-side stone stoop & warm harbour lantern',
  },
  {
    id: 'cocoa-canyon',
    name: 'Cocoa Canyon',
    street: 'Sunridge Orchard Terrace',
    defaultNo: '07',
    icon: '🏜️',
    color: '#d97706',
    perk: 'Sandstone terrace & gleaming brass wind chime',
  },
  {
    id: 'banoffee-valley',
    name: 'Banoffee Valley',
    street: 'Balloon Meadow Walk',
    defaultNo: '22',
    icon: '🎈',
    color: '#2563eb',
    perk: 'Orchard hillside garden & balloon-view porch',
  },
];

const HOUSE_TIERS = [
  {
    id: 'basic',
    level: 'Basic',
    minLP: 0,
    title: 'Cozy Starter Cottage',
    badge: 'LEVEL 1 · STARTER',
    img: '/images/hometown/cottage/lvl1.webp',
    desc: 'Warm timber cottage with a glowing electric porch bulb, pitched roof, and tiny flower box.',
  },
  {
    id: 'medium',
    level: 'Medium',
    minLP: 200,
    title: 'Storybook Townhouse',
    badge: 'LEVEL 2 · 200+ LP',
    img: '/images/hometown/cottage/lvl2.webp',
    desc: 'Two lively stories with a striped window awning, brick chimney wisps, and glowing dormer window.',
  },
  {
    id: 'advanced',
    level: 'Advanced',
    minLP: 500,
    title: 'Grand ChocoBrook Manor',
    badge: 'LEVEL 3 · 500+ LP',
    img: '/images/hometown/cottage/lvl3.webp',
    desc: 'Copper turret roof, wrap-around balcony, golden weathervane, fluttering banner & sparkling garden.',
  },
];

const ROOMS = [
  { id: 'exterior', label: 'Exterior', icon: '🏡', img: '/images/hometown/cottage/exterior.webp?v=2', note: 'Your sunny front stoop & brass nameplate overlooking the lane.' },
  { id: '3d-tour', label: '3D Model', icon: '🌀', img: '/images/hometown/cottage/towerhouse-3d.webp', is3D: true, note: 'Live rotating 3D miniature rendered in Blender 5.3.1 (just 192 KB!).' },
  { id: 'diorama', label: 'Island Diorama', icon: '🏝️', img: '/images/homes/caramel-cove-basic.webp', is3D: true, note: 'Modular Blender 5.3.1 floating island block-out (teal canal + brass lantern!).' },
  { id: 'living', label: 'Living Room', icon: '🛋️', img: '/images/hometown/cottage/living.webp', note: 'Warm hearth, cushioned reading chair & morning newspapers.' },
  { id: 'kitchen', label: 'Kitchen', icon: '🫖', img: '/images/hometown/cottage/kitchen.webp', note: 'Brass kettle humming quietly with spiced cocoa & warm buns.' },
  { id: 'bedroom', label: 'Bedroom', icon: '🛏️', img: '/images/hometown/cottage/bedroom.webp', note: 'Cozy quilt, glowing bedside bulb & tall storybook window.' },
  { id: 'balcony', label: 'Balcony', icon: '🌿', img: '/images/hometown/cottage/balcony.webp', note: 'Morning tea view across rooftops, mist & passing balloons.' },
  { id: 'backyard', label: 'Backyard', icon: '🌻', img: '/images/hometown/cottage/backyard.webp', note: 'Quiet flower beds, stepping stones & songbirds at dusk.' },
];

export default function ProfileHometownHome({ lp = 0, badgeCount = 0 }) {
  const [townId, setTownId] = useState('caramel-cove');
  const [houseName, setHouseName] = useState('Sunbeam Cottage');
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState('Sunbeam Cottage');
  const [roomId, setRoomId] = useState('exterior');
  const [previewTierId, setPreviewTierId] = useState(null);

  useEffect(() => {
    try {
      const savedTown = window.localStorage.getItem(HOME_TOWN_KEY);
      if (savedTown && HOMETOWNS.some((t) => t.id === savedTown)) setTownId(savedTown);
      const savedName = window.localStorage.getItem(HOUSE_NAME_KEY);
      if (savedName) {
        setHouseName(savedName);
        setNameDraft(savedName);
      }
    } catch { /* ignore */ }
  }, []);

  const chooseTown = (id) => {
    setTownId(id);
    try { window.localStorage.setItem(HOME_TOWN_KEY, id); } catch { /* ignore */ }
  };

  const saveHouseName = (e) => {
    e.preventDefault();
    const clean = nameDraft.trim().slice(0, 26) || 'Sunbeam Cottage';
    setHouseName(clean);
    setNameDraft(clean);
    setEditingName(false);
    try { window.localStorage.setItem(HOUSE_NAME_KEY, clean); } catch { /* ignore */ }
  };

  const earnedTier = lp >= 500 ? HOUSE_TIERS[2] : lp >= 200 ? HOUSE_TIERS[1] : HOUSE_TIERS[0];
  const shownTier = HOUSE_TIERS.find((t) => t.id === previewTierId) || earnedTier;
  const activeTown = HOMETOWNS.find((t) => t.id === townId) || HOMETOWNS[0];
  const activeRoom = ROOMS.find((r) => r.id === roomId) || ROOMS[0];
  const nextGoal = earnedTier.id === 'basic' ? 200 : 500;
  const progressPct = Math.min(100, Math.round((lp / nextGoal) * 100));

  // If on Exterior and peeking a specific tier, show that tier's cottage render!
  const displayedImage =
    roomId === 'exterior' ? (previewTierId ? shownTier.img : '/images/hometown/cottage/exterior.webp?v=2') : activeRoom.img;

  return (
    <section
      className="pf-card"
      id="hometown-home"
      aria-label="My Hometown Home"
      style={{
        border: `3px solid #c9921a`,
        background: 'linear-gradient(180deg, #fffdf7 0%, #f5ebd4 100%)',
        boxShadow: '0 18px 38px rgba(11, 21, 40, 0.14)',
      }}
    >
      {/* Header + 3-Town Picker */}
      <div className="pf-sec-head" style={{ flexWrap: 'wrap', gap: 10 }}>
        <div>
          <span className="pf-tag is-green">🏡 My Hometown Home · {shownTier.badge}</span>
          <h2>{activeTown.name} · {shownTier.title}</h2>
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {HOMETOWNS.map((t) => {
            const active = t.id === townId;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => chooseTown(t.id)}
                style={{
                  padding: '6px 13px',
                  borderRadius: 999,
                  border: `2px solid ${active ? t.color : '#cbd5e1'}`,
                  background: active ? t.color : '#ffffff',
                  color: active ? '#ffffff' : '#334155',
                  fontFamily: "'Luckiest Guy', var(--font-luckiest), cursive",
                  fontSize: 12.5,
                  letterSpacing: '0.03em',
                  cursor: 'pointer',
                }}
              >
                {t.icon} {t.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Engraved Brass & Royal Navy Address Plate */}
      <div
        style={{
          margin: '12px 0 14px',
          padding: '12px 18px',
          borderRadius: 16,
          background: 'linear-gradient(135deg, #0d1e3c 0%, #152e58 100%)',
          border: '2.5px solid #c9921a',
          boxShadow: 'inset 0 0 0 1px rgba(253,224,71,0.35), 0 8px 20px rgba(11,21,40,0.2)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          color: '#faf6ee',
        }}
      >
        <div>
          <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: '0.16em', color: '#fde047', textTransform: 'uppercase' }}>
            ✦ Official Commonwealth Residence Plate
          </div>
          <div
            style={{
              fontFamily: "'Luckiest Guy', var(--font-luckiest), cursive",
              fontSize: 'clamp(1.2rem, 2vw, 1.55rem)',
              color: '#ffffff',
              letterSpacing: '0.03em',
              marginTop: 2,
            }}
          >
            No. {activeTown.defaultNo} · <span style={{ color: '#fde047' }}>{houseName}</span>
          </div>
          <div style={{ fontSize: 12.5, color: 'rgba(241,245,249,0.9)', marginTop: 1 }}>
            {activeTown.street}, <strong>{activeTown.name}</strong> · <em>The Commonwealth of ChocoBrook</em>
          </div>
        </div>

        {!editingName ? (
          <button
            type="button"
            onClick={() => setEditingName(true)}
            style={{
              padding: '6px 13px',
              borderRadius: 999,
              border: '1.5px solid #fde047',
              background: 'rgba(253,224,71,0.14)',
              color: '#fde047',
              fontSize: 11.5,
              fontWeight: 800,
              cursor: 'pointer',
            }}
          >
            ✎ Rename House
          </button>
        ) : (
          <form onSubmit={saveHouseName} style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <input
              type="text"
              value={nameDraft}
              onChange={(e) => setNameDraft(e.target.value)}
              maxLength={26}
              aria-label="House name"
              style={{
                padding: '6px 10px',
                borderRadius: 10,
                border: '1.5px solid #fde047',
                background: '#0b1936',
                color: '#fff',
                fontSize: 13,
              }}
            />
            <button
              type="submit"
              style={{
                padding: '6px 12px',
                borderRadius: 10,
                border: 'none',
                background: '#16a34a',
                color: '#fff',
                fontWeight: 800,
                fontSize: 12,
                cursor: 'pointer',
              }}
            >
              Save
            </button>
          </form>
        )}
      </div>

      {/* Inside-the-Home Room Tabs */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
        {ROOMS.map((room) => {
          const active = room.id === roomId;
          return (
            <button
              key={room.id}
              type="button"
              onClick={() => setRoomId(room.id)}
              style={{
                padding: '6px 12px',
                borderRadius: 999,
                border: `1.5px solid ${active ? '#c9921a' : '#cbd5e1'}`,
                background: active ? '#172b4d' : '#ffffff',
                color: active ? '#fde047' : '#334155',
                fontSize: 12,
                fontWeight: 800,
                cursor: 'pointer',
              }}
            >
              {room.icon} {room.label}
            </button>
          );
        })}
      </div>

      {/* Room / House Showcase */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(260px, 56%) minmax(0, 1fr)',
          gap: 20,
          alignItems: 'center',
        }}
      >
        <div
          style={{
            position: 'relative',
            borderRadius: 18,
            overflow: 'hidden',
            aspectRatio: '3 / 2',
            border: '3px solid #c9921a',
            background: '#0d1e3c',
            boxShadow: '0 12px 26px rgba(11,21,40,0.18)',
          }}
        >
          {activeRoom.is3D && (
            <img
              src="/images/hometown/cottage/exterior.webp?v=2"
              alt=""
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'blur(9px) brightness(0.68)',
                transform: 'scale(1.08)',
              }}
            />
          )}
          <img
            src={displayedImage}
            alt={`${houseName} — ${activeRoom.label}`}
            style={{
              position: 'relative',
              zIndex: 1,
              width: '100%',
              height: '100%',
              objectFit: activeRoom.is3D ? 'contain' : 'cover',
              transform: activeRoom.is3D ? 'scale(1.36)' : 'none',
              filter: activeRoom.is3D ? 'drop-shadow(0 18px 26px rgba(0,0,0,0.52))' : 'none',
              display: 'block',
            }}
          />
          <span
            style={{
              position: 'absolute',
              top: 10,
              left: 10,
              zIndex: 2,
              padding: '4px 10px',
              borderRadius: 999,
              background: 'rgba(11, 25, 54, 0.86)',
              border: '1.5px solid #fde047',
              color: '#fde047',
              fontSize: 10.5,
              fontWeight: 800,
              letterSpacing: '0.06em',
            }}
          >
            {activeRoom.icon} {activeRoom.label.toUpperCase()}
            {roomId === 'exterior' && previewTierId ? ` · ${shownTier.level.toUpperCase()}` : ''}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <p style={{ margin: 0, fontSize: 14, lineHeight: 1.52, color: '#334155' }}>
            <strong>{activeRoom.label}:</strong> {activeRoom.note}
          </p>
          <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.48, color: '#475569' }}>
            {shownTier.desc} <em>({activeTown.perk}.)</em>
          </p>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 800, color: '#172b4d', marginBottom: 4 }}>
              <span>Legacy Progress: {lp} LP · {badgeCount} Badge{badgeCount === 1 ? '' : 's'}</span>
              <span>{earnedTier.id === 'advanced' ? 'MAX LEVEL ✓' : `${progressPct}%`}</span>
            </div>
            <div style={{ height: 10, borderRadius: 999, background: '#e2e8f0', overflow: 'hidden' }}>
              <div
                style={{
                  width: `${progressPct}%`,
                  height: '100%',
                  borderRadius: 999,
                  background: `linear-gradient(90deg, ${activeTown.color}, #f59e0b)`,
                  transition: 'width 0.35s ease',
                }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 2 }}>
            {HOUSE_TIERS.map((tier) => (
              <button
                key={tier.id}
                type="button"
                onClick={() => {
                  setRoomId('exterior');
                  setPreviewTierId(tier.id === earnedTier.id ? null : tier.id);
                }}
                style={{
                  padding: '6px 11px',
                  borderRadius: 999,
                  border: `1.5px solid ${shownTier.id === tier.id ? '#172b4d' : '#cbd5e1'}`,
                  background: shownTier.id === tier.id ? '#172b4d' : '#ffffff',
                  color: shownTier.id === tier.id ? '#fde047' : '#334155',
                  fontSize: 11.5,
                  fontWeight: 800,
                  cursor: 'pointer',
                }}
              >
                {tier.id === earnedTier.id ? `✓ ${tier.level}` : `Peek ${tier.level}`}
              </button>
            ))}
            <Link href="/town-playhouse" className="pf-link-pill" style={{ marginLeft: 'auto' }}>
              Earn LP →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
