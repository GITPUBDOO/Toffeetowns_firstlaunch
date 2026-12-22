'use client';
/* ============================================================
   Private developer preview — Greenlight command center.
   One console for the whole house: the catalog, the plug-in/
   plug-out of sections and features, the inbox from the public,
   keeper annotations, identity, analytics and the deploy panel.
   Everything writes through the app store → localStorage, with
   an activity log and undo.
   ============================================================ */
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { I, LogoMark } from '@/components/Icons';
import { useApp } from '@/store/useAppStore';
import { useUI } from '@/store/useUIStore';
import { StudioBoot } from '@/components/studio/ui';
import OverviewPanel from '@/components/studio/OverviewPanel';
import ContentPanel from '@/components/studio/ContentPanel';
import SectionsPanel from '@/components/studio/SectionsPanel';
import FlagsPanel from '@/components/studio/FlagsPanel';
import InboxPanel from '@/components/studio/InboxPanel';
import CommentsPanel from '@/components/studio/CommentsPanel';
import IdentityPanel from '@/components/studio/IdentityPanel';
import DeployPanel from '@/components/studio/DeployPanel';

const TABS = [
  { id: 'overview', label: 'Overview', icon: 'gauge' },
  { id: 'content', label: 'Content', icon: 'grid' },
  { id: 'sections', label: 'Sections', icon: 'layers' },
  { id: 'flags', label: 'Features', icon: 'sliders' },
  { id: 'inbox', label: 'Inbox', icon: 'inbox' },
  { id: 'comments', label: 'Comments', icon: 'message' },
  { id: 'identity', label: 'Identity', icon: 'id' },
  { id: 'deploy', label: 'Deploy', icon: 'rocket' },
];

export default function StudioPage() {
  const [booting, setBooting] = useState(true);
  const [tab, setTab] = useState('overview');
  const inbox = useApp((s) => s.inbox);
  const comments = useApp((s) => s.comments);
  const maintenance = useApp((s) => s.maintenance);
  const env = useApp((s) => s.env);
  const studioMode = useApp((s) => s.studioMode);
  const setStudioMode = useApp((s) => s.setStudioMode);
  const undo = useApp((s) => s.undo);
  const history = useApp((s) => s.history);
  const editTab = useApp((s) => s.editTab);
  const artworkCount = useApp((s) => s.artworks.length);
  const sectionsOn = useApp((s) => s.sections.filter((x) => x.on).length);
  const mainRef = useRef(null);
  const unread = inbox.filter((i) => !i.read).length;
  const commentCount = Object.values(comments).reduce((n, list) => n + list.length, 0);

  /* boot once per session */
  useEffect(() => {
    if (sessionStorage.getItem('gl-studio-booted')) { setBooting(false); return; }
    const t = setTimeout(() => { sessionStorage.setItem('gl-studio-booted', '1'); setBooting(false); }, 1500);
    return () => clearTimeout(t);
  }, []);

  /* arrive from an artwork page edit → open the right tab */
  useEffect(() => {
    if (editTab && TABS.some((t) => t.id === editTab)) setTab(editTab);
  }, [editTab]);

  const Panel = useMemo(() => ({
    overview: OverviewPanel,
    content: ContentPanel,
    sections: SectionsPanel,
    flags: FlagsPanel,
    inbox: InboxPanel,
    comments: CommentsPanel,
    identity: IdentityPanel,
    deploy: DeployPanel,
  })[tab], [tab]);

  const goTab = (id) => {
    setTab(id);
    if (mainRef.current) mainRef.current.scrollTop = 0;
  };

  return (
    <>
      {booting ? <StudioBoot /> : null}
      <div className="studio">
        <aside className="st-side">
          <div className="st-brand">
            <LogoMark size={24} />
            <span>Studio</span>
            <span className="tag">CMD</span>
          </div>
          <nav className="st-tabs">
            {TABS.map((t) => (
              <button key={t.id} className={'st-tab' + (tab === t.id ? ' on' : '')} onClick={() => goTab(t.id)}>
                {I[t.icon]({})}
                <span>{t.label}</span>
                {t.id === 'inbox' && unread ? <span className="cnt">{unread}</span> : null}
                {t.id === 'comments' && commentCount ? <span className="cnt gold">{commentCount}</span> : null}
              </button>
            ))}
          </nav>
          <div className="st-foot">
            <div className="row">
              <span>public site</span>
              <span className={'led ' + (maintenance ? 'amber' : 'on')} title={maintenance ? 'maintenance' : 'live'}></span>
            </div>
            <div className="row">
              <span>{env}</span>
              <span style={{ letterSpacing: '0.1em', color: 'var(--ivory-faint)' }}>v1.0.0</span>
            </div>
            <Link className="btn-ghost" href="/" style={{ justifyContent: 'center', marginTop: 4 }}>
              {I.external({})} view the site
            </Link>
          </div>
        </aside>

        <main className="st-main" ref={mainRef}>
          <div className="st-head">
            <div>
              <h1>{TABS.find((t) => t.id === tab).label}</h1>
              <div className="sub">
                {tab === 'overview' && `${artworkCount} works · ${sectionsOn} sections live · ${unread} unread`}
                {tab === 'content' && 'the catalog — edit any piece, add new ones, swap images'}
                {tab === 'sections' && 'plug sections in and out of the home page — live'}
                {tab === 'flags' && 'micro-features across the whole site'}
                {tab === 'inbox' && 'consultations & subscribers from the public site'}
                {tab === 'comments' && 'keeper annotations on every piece'}
                {tab === 'identity' && 'the words the house speaks'}
                {tab === 'deploy' && 'maintenance, releases, backups'}
              </div>
            </div>
            <div className="st-actions">
              <button className="btn-ghost" onClick={() => { if (undo()) useUI.getState().pushToast('Undone —', 'the last studio change'); }} disabled={!history.length}>
                {I.undo({})} undo{history.length ? ` (${history.length})` : ''}
              </button>
              <button className={'btn-ghost' + (studioMode ? '' : '')} onClick={() => setStudioMode(!studioMode)}
                title="Show edit pencils on the public site">
                {I.edit({})} {studioMode ? 'edit mode on' : 'edit mode off'}
              </button>
            </div>
          </div>
          <div className="st-panel" key={tab}>
            <Panel />
          </div>
        </main>
      </div>
    </>
  );
}
