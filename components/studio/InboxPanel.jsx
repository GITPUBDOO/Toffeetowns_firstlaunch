'use client';
import { Switch, Field } from '@/components/studio/ui';
import { I } from '@/components/Icons';
import { useApp } from '@/store/useAppStore';
import { useUI } from '@/store/useUIStore';
import { timeAgo } from '@/lib/format';

/* Inbox — every consultation request and newsletter signup from
   the public site lands here. */
export default function InboxPanel() {
  const inbox = useApp((s) => s.inbox);
  const markInbox = useApp((s) => s.markInbox);
  const delInbox = useApp((s) => s.delInbox);
  const clearInbox = useApp((s) => s.clearInbox);
  return (
    <>
      <div className="st-toolbar" style={{ marginBottom: 14 }}>
        <span style={{ fontSize: '0.8rem', color: 'var(--ivory-faint)', letterSpacing: '0.1em' }}>
          {inbox.filter((i) => !i.read).length} unread · {inbox.length} total
        </span>
        {inbox.length ? (
          <button className="btn-ghost danger" style={{ marginLeft: 'auto' }} onClick={clearInbox}>
            {I.trash({})} clear all
          </button>
        ) : null}
      </div>
      {inbox.length === 0 ? (
        <div className="st-card">
          <div className="sc-body" style={{ textAlign: 'center', color: 'var(--ivory-faint)', fontSize: '0.9rem', padding: '40px 20px' }}>
            Nothing yet. Submit a consultation on the Offerings page — or join the Friday light — and watch it arrive here.
          </div>
        </div>
      ) : (
        inbox.map((it) => (
          <div className={'inbox-item' + (it.read ? '' : ' unread')} key={it.id}>
            <span className="ic">{(it.kind === 'consult' ? (it.name || '?') : (it.email || '?')).slice(0, 2).toUpperCase()}</span>
            <div className="ib">
              <div className="top">
                <span className="nm">{it.kind === 'consult' ? it.name : it.email}</span>
                <span className={'kind ' + it.kind}>{it.kind === 'consult' ? 'consultation' : 'subscriber'}</span>
                <span className="ago">{timeAgo(it.at)}</span>
              </div>
              <div className="detail">
                {it.kind === 'consult' ? (
                  <>Wants <b>{it.offering}</b> · {it.email}{it.notes ? <> — “{it.notes}”</> : null}</>
                ) : (
                  <>Joined <b>{it.offering || 'the Friday light'}</b> from {it.email}</>
                )}
              </div>
              <div className="acts">
                <a className="btn-ghost" href={'mailto:' + it.email}>{I.mail({})} write back</a>
                <button className="btn-ghost" onClick={() => markInbox(it.id, !it.read)}>
                  {I.check({})} mark {it.read ? 'unread' : 'read'}
                </button>
                <button className="btn-ghost danger" onClick={() => delInbox(it.id)}>{I.trash({})} dismiss</button>
              </div>
            </div>
          </div>
        ))
      )}
    </>
  );
}
