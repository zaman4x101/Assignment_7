'use client';
import Link from 'next/link';

export default function Footer() {
  const cols = [
    {
      title: 'Navigation',
      links: [
        { label: 'Home', href: '/' },
        { label: 'Timeline', href: '/timeline' },
        { label: 'Stats', href: '/stats' },
      ],
    },
    {
      title: 'Features',
      links: [
        { label: 'Friend Tracking' },
        { label: 'Check-in Reminders' },
        { label: 'Analytics' },
      ],
    },
    {
      title: 'Connect',
      links: [
        { label: 'Support' },
        { label: 'Feedback' },
        { label: 'About Us' },
      ],
    },
  ];

  return (
    <footer style={{ background: '#111827', color: 'white', padding: '80px 24px 40px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', textAlign: 'center' }}>
        

        <div style={{ marginBottom: 40 }}>
          <h2 style={{ fontSize: 48, fontWeight: 800, marginBottom: 16, letterSpacing: '-1px' }}>
            KeenKeeper
          </h2>
          <p style={{ fontSize: 16, color: '#D1D5DB', maxWidth: 700, margin: '0 auto', lineHeight: 1.6, opacity: 0.9 }}>
            Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.
          </p>
        </div>
        <div style={{ marginBottom: 60 }}>
          <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 20 }}>Social Links</div>
          <div style={{ display: 'flex', gap: 15, justifyContent: 'center' }}>
            <div key="instagram" style={{
              width: 45, height: 45, borderRadius: '50%',
              background: 'white',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
              transition: 'opacity 0.2s'
            }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#204536" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </div>
            <div key="facebook" style={{
              width: 45, height: 45, borderRadius: '50%',
              background: 'white',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
              transition: 'opacity 0.2s'
            }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#204536" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </div>
            <div key="x" style={{
              width: 45, height: 45, borderRadius: '50%',
              background: 'white',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
              transition: 'opacity 0.2s'
            }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#204536" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
              </svg>
            </div>
          </div>
        </div>

        <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.1)', marginBottom: 40 }} />
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between', 
          fontSize: 14, 
          color: '#D1D5DB', 
          flexWrap: 'wrap', 
          gap: 20 
        }}>
          <div>© 2026 KeenKeeper. All rights reserved.</div>
          
          <div style={{ display: 'flex', gap: 24 }}>
            <Link href="/privacy" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy Policy</Link>
            <Link href="/terms" style={{ color: 'inherit', textDecoration: 'none' }}>Terms of Service</Link>
            <Link href="/cookies" style={{ color: 'inherit', textDecoration: 'none' }}>Cookies</Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 640px) {
          footer { padding: 40px 16px 24px !important; }
          h2 { font-size: 32px !important; }
          div { text-align: center !important; justify-content: center !important; }
        }
      `}</style>
    </footer>
  );
}