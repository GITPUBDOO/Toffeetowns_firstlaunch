'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LogoMark } from '@/components/Icons';
import GLSeal from '@/components/GLSeal';
import { useApp } from '@/store/useAppStore';
import { useUI } from '@/store/useUIStore';

export default function Footer() {
  const pushToast = useUI((s) => s.pushToast);
  const setFilter = useUI((s) => s.setFilter);
  const cats = useApp((s) => s.cats);
  const identity = useApp((s) => s.identity);
  const soon = (what) => pushToast('Coming soon —', what);
  const shopGo = (catId) => setFilter('cat', catId);
  return (
    <footer className="footer">
      <div className="foot-inner">
        <div className="foot-grid">
          <div className="foot-brand">
            <span className="brand"><LogoMark size={24} /><span>{identity.name}</span></span>
            <p>{identity.tagline}. A curated photographic house — museum prints, commissions, curated walls and licensed exhibitions from 140 countries.</p>
          </div>
          <div className="foot-col">
            <h4>Shop</h4>
            {cats.map((c) => (
              <Link key={c.id} href="/gallery" onClick={() => shopGo(c.id)}>{c.label}</Link>
            ))}
          </div>
          <div className="foot-col">
            <h4>The house</h4>
            <Link href="/offerings">Offerings</Link>
            <Link href="/studio">Studio · command center</Link>
            <a href="#" onClick={(e) => { e.preventDefault(); soon('about & artist payouts'); }}>About & payouts</a>
            <a href="#" onClick={(e) => { e.preventDefault(); soon('the licensing guide'); }}>Licensing guide</a>
            <a href="#" onClick={(e) => { e.preventDefault(); soon('sustainability & packaging'); }}>Sustainability</a>
          </div>
          <div className="foot-col">
            <h4>Support</h4>
            <a href="#" onClick={(e) => { e.preventDefault(); soon('FAQ'); }}>FAQ</a>
            <a href="#" onClick={(e) => { e.preventDefault(); soon('shipping & returns'); }}>Shipping & returns</a>
            <a href="#" onClick={(e) => { e.preventDefault(); soon('print quality notes'); }}>Print quality</a>
            <a href="#" onClick={(e) => { e.preventDefault(); soon('contact'); }}>Contact</a>
          </div>
        </div>
        <div className="foot-seal" aria-hidden="true">
          <GLSeal size={104} dur={46} opacity={0.92} />
        </div>
        <div className="foot-base">
          <span>© {new Date().getFullYear()} {identity.name} · Concept storefront — photographs sourced from the public web; all credits remain with the original artists.</span>
          <span className="pay"><span>VISA</span><span>MASTERCARD</span><span>AMEX</span><span>PAYPAL</span></span>
        </div>
      </div>
    </footer>
  );
}
