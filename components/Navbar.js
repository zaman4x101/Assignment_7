'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/', label: 'Home', icon: 'fa-house' },
  { href: '/timeline', label: 'Timeline', icon: 'fa-timeline' },
  { href: '/stats', label: 'Stats', icon: 'fa-chart-pie' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      height: '72px', background: '#fff',
      borderBottom: '1px solid #E5E7EB',
      boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
      display: 'flex', alignItems: 'center',
    }}>
      <div style={{
        width: '100%', maxWidth: 1280, margin: '0 auto',
        padding: '0 24px', display: 'flex',
        alignItems: 'center', justifyContent: 'space-between',
      }}>
        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <span style={{ fontSize: 30, fontWeight: 800, color: '#4F6BED', letterSpacing: '-0.5px' }}>
            KinKeeper
          </span>
        </Link>

        {/* Desktop Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }} className="navbar-desktop">
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '8px 16px', borderRadius: 8,
                fontSize: 14, fontWeight: isActive(l.href) ? 600 : 500,
                color: isActive(l.href) ? '#4F6BED' : '#4B5563',
                background: isActive(l.href) ? '#EEF1FF' : 'transparent',
                textDecoration: 'none', transition: 'all 0.2s',
              }}
            >
              <i className={`fa-solid ${l.icon}`} />
              {l.label}
            </Link>
          ))}
        </div>

        {/* Hamburger */}
        <button
          className="navbar-hamburger"
          onClick={() => setMobileOpen(o => !o)}
          style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', fontSize: 22, color: '#374151', padding: 4 }}
        >
          <i className={`fa-solid ${mobileOpen ? 'fa-xmark' : 'fa-bars'}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div style={{
          position: 'absolute', top: 72, left: 0, right: 0,
          background: '#fff', borderBottom: '1px solid #E5E7EB',
          boxShadow: '0 4px 6px rgba(0,0,0,0.07)',
          display: 'flex', flexDirection: 'column', padding: 12, gap: 4,
        }}>
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '10px 16px', borderRadius: 8,
                fontSize: 14, fontWeight: isActive(l.href) ? 600 : 500,
                color: isActive(l.href) ? '#4F6BED' : '#4B5563',
                background: isActive(l.href) ? '#EEF1FF' : 'transparent',
                textDecoration: 'none',
              }}
            >
              <i className={`fa-solid ${l.icon}`} />
              {l.label}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .navbar-desktop { display: none !important; }
          .navbar-hamburger { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
