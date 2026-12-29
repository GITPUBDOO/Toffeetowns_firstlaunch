'use client';
import { useEffect, useRef, useState } from 'react';
import { Field } from '@/components/studio/ui';
import { I } from '@/components/Icons';
import { useApp } from '@/store/useAppStore';
import { useUI } from '@/store/useUIStore';
import { money } from '@/lib/format';

/* Content — the catalog at your fingertips: search, edit every
   field (including the image), add works, retire works. Changes
   are live across the whole site immediately. */
const NUM = (v) => (v === '' || isNaN(+v) ? 0 : +v);

export default function ContentPanel() {
  const artworks = useApp((s) => s.artworks);
  const cats = useApp((s) => s.cats);
  const updateArtwork = useApp((s) => s.updateArtwork);
  const addArtwork = useApp((s) => s.addArtwork);
  const removeArtwork = useApp((s) => s.removeArtwork);
  const editFocus = useApp((s) => s.editFocus);
  const setEditFocus = useApp((s) => s.setEditFocus);
  const pushToast = useUI((s) => s.pushToast);
  const [q, setQ] = useState('');
  const [openId, setOpenId] = useState(null);
  const [confirmDel, setConfirmDel] = useState(null);
  const rowRef = useRef(null);

  /* arriving from an artwork page: open and scroll to that piece */
  useEffect(() => {
    if (editFocus) {
      setOpenId(editFocus);
      setQ('');
      setTimeout(() => rowRef.current && rowRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
      setEditFocus(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editFocus]);

  const list = artworks.filter((a) =>
    (a.t + ' ' + a.by + ' ' + a.loc + ' ' + a.catLabel).toLowerCase().includes(q.trim().toLowerCase()));

  return (
    <>
      <div className="st-toolbar">
        <div className="g-search">
          {I.search({ width: 15, height: 15 })}
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search the catalog — title, keeper, place…" aria-label="Search the catalog" />
        </div>
        <button className="btn-ghost" onClick={() => {
          const id = addArtwork();
          setOpenId(id);
          pushToast('New work started —', 'fill its story in the editor');
        }}>
          {I.plus({})} add artwork
        </button>
        <span style={{ marginLeft: 'auto', fontSize: '0.78rem', color: 'var(--ivory-faint)', letterSpacing: '0.1em' }}>{list.length} works</span>
      </div>

      {list.map((a) => {
        const open = openId === a.id;
        return (
          <div className={'row-item' + (open ? ' open' : '')} key={a.id} ref={open ? rowRef : null}>
            <div className="ri-head" onClick={() => { setOpenId(open ? null : a.id); setConfirmDel(null); }}>
              <img src={a.img} alt={a.t} />
              <div className="t">
                <div className="n">{a.t}</div>
                <div className="m">{a.by} · {a.catLabel} · {a.loc}</div>
              </div>
              <span className="pr">from {money(a.pd)}</span>
              {I[open ? 'chevronUp' : 'chevronDown']({ width: 15, height: 15, style: { color: 'var(--ivory-faint)', flex: 'none' } })}
            </div>
            {open ? (
              <div className="ri-edit">
                <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', alignItems: 'flex-start', marginBottom: 16 }}>
                  <img src={a.img} alt="" style={{ width: 132, height: 92, objectFit: 'cover', borderRadius: 12, border: '1px solid var(--line-strong)' }} />
                  <div style={{ flex: 1, minWidth: 260 }}>
                    <div className="f2">
                      <Field label="Title" value={a.t} onChange={(v) => updateArtwork(a.id, { t: v })} />
                      <Field label="Keeper" value={a.by} onChange={(v) => updateArtwork(a.id, { by: v })} />
                    </div>
                  </div>
                </div>
                <div className="f3">
                  <Field label="Image URL" value={a.img} span onChange={(v) => updateArtwork(a.id, { img: v })} placeholder="https://…" />
                </div>
                <div className="f2" style={{ marginTop: 12 }}>
                  <Field label="Location" value={a.loc} onChange={(v) => updateArtwork(a.id, { loc: v })} />
                  <Field label="Hour" value={a.time} onChange={(v) => updateArtwork(a.id, { time: v })} />
                </div>
                <div className="f2" style={{ marginTop: 12 }}>
                  <Field label="World" value={a.cat} onChange={(v) => {
                    const c = cats.find((x) => x.id === v);
                    updateArtwork(a.id, { cat: v, catLabel: c ? c.label : v });
                  }} options={cats.map((c) => ({ value: c.id, label: c.label }))} />
                  <Field label="Palette" value={a.pal} onChange={(v) => updateArtwork(a.id, { pal: v })} />
                </div>
                <div className="f2" style={{ marginTop: 12 }}>
                  <Field label="Camera" value={a.cam} onChange={(v) => updateArtwork(a.id, { cam: v })} />
                  <Field label="Edition note" value={a.ed || ''} onChange={(v) => updateArtwork(a.id, { ed: v })} placeholder="№ 07/25" />
                </div>
                <div className="f3" style={{ marginTop: 12 }}>
                  <Field label="Digital $" type="number" value={a.pd} onChange={(v) => updateArtwork(a.id, { pd: NUM(v) })} />
                  <Field label="Print $" type="number" value={a.pp} onChange={(v) => updateArtwork(a.id, { pp: NUM(v) })} />
                  <Field label="Exclusive $" type="number" value={a.px} onChange={(v) => updateArtwork(a.id, { px: NUM(v) })} />
                </div>
                <div className="f2" style={{ marginTop: 12 }}>
                  <Field label="Master width px" type="number" value={a.w} onChange={(v) => updateArtwork(a.id, { w: NUM(v) })} />
                  <Field label="Master height px" type="number" value={a.h} onChange={(v) => updateArtwork(a.id, { h: NUM(v) })} />
                </div>
                <div className="f2" style={{ marginTop: 12 }}>
                  <Field label="Field fact (wildlife reel)" value={a.wildFact || ''} onChange={(v) => updateArtwork(a.id, { wildFact: v })} />
                  <Field label="Tale line (Story Realm)" value={a.tale || ''} onChange={(v) => updateArtwork(a.id, { tale: v })} placeholder="Every dragon sleeps on one gold coin…" />
                </div>
                <div style={{ marginTop: 12 }}>
                  <Field label="Story" area span value={a.story} onChange={(v) => updateArtwork(a.id, { story: v })} />
                </div>
                <div style={{ display: 'flex', gap: 10, marginTop: 14, flexWrap: 'wrap' }}>
                  <a className="btn-ghost" href={'/artwork/' + a.id} target="_blank" rel="noreferrer">
                    {I.external({})} view on site
                  </a>
                  <button className="btn-ghost" onClick={() => navigator.clipboard && navigator.clipboard.writeText(a.img).then(() => pushToast('Copied —', 'image URL'))}>
                    {I.download({})} copy image URL
                  </button>
                  {confirmDel === a.id ? (
                    <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
                      <button className="btn-ghost danger" onClick={() => { removeArtwork(a.id); setOpenId(null); setConfirmDel(null); }}>
                        {I.trash({})} confirm removal
                      </button>
                      <button className="btn-ghost" onClick={() => setConfirmDel(null)}>keep</button>
                    </span>
                  ) : (
                    <button className="btn-ghost danger" onClick={() => setConfirmDel(a.id)}>
                      {I.trash({})} remove
                    </button>
                  )}
                </div>
              </div>
            ) : null}
          </div>
        );
      })}
      {list.length === 0 ? (
        <p style={{ color: 'var(--ivory-faint)', padding: '30px 4px', textAlign: 'center' }}>No work answers to “{q}”.</p>
      ) : null}
    </>
  );
}
