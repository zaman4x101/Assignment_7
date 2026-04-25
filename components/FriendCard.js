'use client';
import { useRouter } from 'next/navigation';

function getStatusClass(status) {
  if (status === 'overdue') return 'overdue';
  if (status === 'on-track') return 'on-track';
  return 'almost-due';
}
function getStatusLabel(status) {
  if (status === 'on-track') return 'On Track';
  if (status === 'almost due') return 'Almost Due';
  return 'Overdue';
}
const statusStyles = {
  overdue:    { background: '#FEE2E2', color: '#EF4444' },
  'on-track': { background: '#DCFCE7', color: '#22C55E' },
  'almost-due': { background: '#FEF9C3', color: '#EAB308' },
};

export default function FriendCard({ friend }) {
  const router = useRouter();
  const sc = getStatusClass(friend.status);
  const ss = statusStyles[sc];

  return (
    <div
      onClick={() => router.push(`/friend/${friend.id}`)}
      style={{
        background: '#fff', borderRadius: 16, overflow: 'hidden',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)', cursor: 'pointer',
        border: '1px solid #E5E7EB', transition: 'all 0.25s',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 20px 25px rgba(0,0,0,0.1)';
        e.currentTarget.style.borderColor = '#4F6BED';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
        e.currentTarget.style.borderColor = '#E5E7EB';
      }}
    >
      {/* Header */}
      <div style={{ padding: '20px 20px 0', display: 'flex', alignItems: 'flex-start', gap: 14 }}>
        <img
          src={friend.picture}
          alt={friend.name}
          style={{ width: 56, height: 56, borderRadius: '50%', objectFit: 'cover', border: '2px solid #E5E7EB', flexShrink: 0 }}
          onError={e => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(friend.name)}&background=4F6BED&color=fff&size=56`; }}
        />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: '#111827', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {friend.name}
          </div>
          <div style={{ fontSize: 13, color: '#6B7280', marginTop: 2 }}>
            Last contact: <span style={{ fontWeight: 600, color: '#374151' }}>{friend.days_since_contact}d ago</span>
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '12px 20px 20px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
          {friend.tags.map(t => (
            <span key={t} style={{
              fontSize: 11, fontWeight: 600, padding: '3px 10px',
              borderRadius: 100, background: '#EEF1FF', color: '#4F6BED',
              textTransform: 'capitalize',
            }}>{t}</span>
          ))}
        </div>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          padding: '6px 12px', borderRadius: 8,
          fontSize: 12, fontWeight: 700,
          ...ss,
        }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'currentColor', display: 'inline-block' }} />
          {getStatusLabel(friend.status)}
        </div>
      </div>
    </div>
  );
}
