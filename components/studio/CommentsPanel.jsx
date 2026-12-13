'use client';
import { useState } from 'react';
import { Card } from '@/components/studio/ui';
import { I } from '@/components/Icons';
import { useApp } from '@/store/useAppStore';
import { useUI } from '@/store/useUIStore';
import { timeAgo } from '@/lib/format';

/* Comments — keeper annotations on any piece. The same notes
   appear on the artwork page in studio mode. */
export default function CommentsPanel() {
  const artworks = useApp((s) => s.artworks);
  const comments = useApp((s) => s.comments);
  const addComment = useApp((s) => s.addComment);
  const delComment = useApp((s) => s.delComment);
  const pushToast = useUI((s) => s.pushToast);
  const [form, setForm] = useState({ art: artworks[0] ? artworks[0].id : '', author: 'Keeper', text: '' });

  const groups = artworks
    .map((a) => ({ a, list: comments[a.id] || [] }))
    .filter((g) => g.list.length > 0);

  return (
    <>
      <Card title="New annotation">
        <div className="f2">
          <div className="field">
            <label>Artwork</label>
            <select value={form.art} onChange={(e) => setForm({ ...form, art: e.target.value })}>
              {artworks.map((a) => <option key={a.id} value={a.id}>{a.t}</option>)}
            </select>
          </div>
          <div className="field">
            <label>Author</label>
            <input value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} />
          </div>
        </div>
        <div className="field" style={{ marginTop: 12 }}>
          <label>Note</label>
          <textarea value={form.text} placeholder="Print check, framing advice, provenance, restock…" onChange={(e) => setForm({ ...form, text: e.target.value })} />
        </div>
        <button className="btn-ghost" style={{ marginTop: 4 }} onClick={() => {
          if (!form.text.trim() || !form.art) return;
          addComment(form.art, form.author, form.text.trim());
          setForm({ ...form, text: '' });
          pushToast('Annotation saved —', 'also visible on the artwork page');
        }}>
          {I.message({})} save note
        </button>
      </Card>

      <div style={{ marginTop: 16 }}>
        {groups.length === 0 ? (
          <div className="st-card">
            <div className="sc-body" style={{ textAlign: 'center', color: 'var(--ivory-faint)', fontSize: '0.9rem', padding: '34px 20px' }}>
              No annotations yet — the first one is worth a hundred TODOs.
            </div>
          </div>
        ) : (
          groups.map(({ a, list }) => (
            <div className="cm-group" key={a.id}>
              <div className="cg-head">
                <img src={a.img} alt={a.t} />
                <div className="t">{a.t}</div>
                <span className="cnt">{list.length} note{list.length > 1 ? 's' : ''}</span>
              </div>
              <div className="cm-list">
                {list.map((c) => (
                  <div className="cm" key={c.id}>
                    <div className="cm-top">
                      <span className="cm-who">{c.author}</span>
                      <span className="cm-ago">{timeAgo(c.at)}</span>
                      <button className="cm-del" aria-label="Delete" onClick={() => delComment(a.id, c.id)}>{I.trash({})}</button>
                    </div>
                    <p>{c.text}</p>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}
