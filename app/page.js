'use client';
import { useEffect, useState } from 'react';
import FriendCard from '@/components/FriendCard';
import toast from 'react-hot-toast';

export default function HomePage() {
  const [friends, setFriends] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch('/friends.json')
      .then(r => r.json())
      .then(data => setTimeout(() => { setFriends(data); setLoading(false); }, 700))
      .catch(() => setLoading(false));
  }, []);

  const overdue = friends.filter(f => f.status === 'overdue').length;
  const onTrack = friends.filter(f => f.status === 'on-track').length;
  const almostDue = friends.filter(f => f.status === 'almost due').length;

  const summaryCards = [
    { icon: '👥', label: 'Total Friends', value: friends.length, color: '#4F6BED', bg: '#EEF1FF' },
    { icon: '🔴', label: 'Overdue', value: overdue, color: '#EF4444', bg: '#FEE2E2' },
    { icon: '🟡', label: 'Almost Due', value: almostDue, color: '#EAB308', bg: '#FEF9C3' },
    { icon: '🟢', label: 'On Track', value: onTrack, color: '#22C55E', bg: '#DCFCE7' },
  ];

  return (
    <div>
      {/* ── HERO ── */}
      <section style={{
        background: 'linear-gradient(135deg, #4F6BED 0%, #7B5CE5 50%, #A855F7 100%)',
        padding: '72px 24px 100px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.04'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/svg%3E\")",
          pointerEvents: 'none',
        }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: 700, margin: '0 auto' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: 'rgba(255,255,255,0.2)', color: 'white',
            fontSize: 13, fontWeight: 600,
            padding: '6px 14px', borderRadius: 100, marginBottom: 20,
          }}>
            <i className="fa-solid fa-heart" />
            Never lose a friendship again
          </div>

          <h1 style={{ fontSize: 'clamp(28px, 4.5vw, 48px)', fontWeight: 900, color: 'white', letterSpacing: '-2px', lineHeight: 1.1, marginBottom: 16, whiteSpace: 'nowrap' }}>
  Friends to keep close in your life
</h1>

          <p style={{ fontSize: 'clamp(15px, 2vw, 18px)', color: 'rgba(255,255,255,0.85)', lineHeight: 1.6, marginBottom: 32 }}>
            Your personal shelf of meaningful connections. Browse, tend, and nurture the
relationships that matter most.
          </p>

          <button
            onClick={() => toast('🚀 Friend adding is coming soon!', { icon: '✨' })}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'white', color: '#4F6BED',
              padding: '14px 28px', borderRadius: 12,
              fontSize: 15, fontWeight: 700, border: 'none', cursor: 'pointer',
              boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
              transition: 'all 0.25s',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.2)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)'; }}
          >
            <i className="fa-solid fa-user-plus" />
            Add a Friend
          </button>
        </div>
      </section>

      {/* ── SUMMARY CARDS ── */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 20,
        maxWidth: 1280, margin: '-44px auto 0', padding: '0 24px',
        position: 'relative', zIndex: 10,
      }} className="stats-grid">
        {summaryCards.map((c, i) => (
          <div key={i} style={{
            background: '#fff', borderRadius: 16, padding: 24,
            boxShadow: '0 10px 15px rgba(0,0,0,0.08)',
            display: 'flex', alignItems: 'center', gap: 16,
          }}>
            <div style={{
              width: 52, height: 52, borderRadius: 12,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 24, flexShrink: 0,
              background: c.bg,
            }}>
              {c.icon}
            </div>
            <div>
              <div style={{ fontSize: 28, fontWeight: 800, color: '#111827', lineHeight: 1 }}>{c.value}</div>
              <div style={{ fontSize: 13, color: '#6B7280', fontWeight: 500, marginTop: 4 }}>{c.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* ── FRIENDS SECTION ── */}
      <section style={{ padding: '60px 0 80px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 26, fontWeight: 800, color: '#111827', letterSpacing: '-0.5px' }}>Your Friends</h2>
            <p style={{ fontSize: 14, color: '#6B7280', marginTop: 4 }}>Click on a friend to view details and log a check-in</p>
          </div>

          {loading ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 300, gap: 16 }}>
              <div style={{
                width: 48, height: 48, border: '4px solid #E5E7EB',
                borderTopColor: '#4F6BED', borderRadius: '50%',
                animation: 'spin 0.7s linear infinite',
              }} />
              <p style={{ fontSize: 15, color: '#6B7280', fontWeight: 500 }}>Loading your friends...</p>
              <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 20 }} className="friends-grid">
              {friends.map(f => <FriendCard key={f.id} friend={f} />)}
            </div>
          )}
        </div>
      </section>

      <style>{`
        @media (max-width: 1100px) {
          .stats-grid { grid-template-columns: repeat(2,1fr) !important; }
          .friends-grid { grid-template-columns: repeat(3,1fr) !important; }
        }
        @media (max-width: 768px) {
          .stats-grid { grid-template-columns: repeat(2,1fr) !important; }
          .friends-grid { grid-template-columns: repeat(2,1fr) !important; }
        }
        @media (max-width: 480px) {
          .stats-grid { grid-template-columns: 1fr 1fr !important; }
          .friends-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
