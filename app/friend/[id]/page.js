'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTimeline } from '@/components/TimelineContext';
import toast from 'react-hot-toast';

function getStatusStyle(status) {
  if (status === 'overdue') return { background: '#FEE2E2', color: '#EF4444', dot: '#EF4444' };
  if (status === 'on-track') return { background: '#DCFCE7', color: '#22C55E', dot: '#22C55E' };
  return { background: '#FEF9C3', color: '#EAB308', dot: '#EAB308' };
}
function getStatusLabel(status) {
  if (status === 'on-track') return 'On Track';
  if (status === 'almost due') return 'Almost Due';
  return 'Overdue';
}
function formatDateShort(d) {
  return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function FriendDetailPage({ params }) {
  const router = useRouter();
  const { addEntry } = useTimeline();
  const [friend, setFriend] = useState(null);
  const [loading, setLoading] = useState(true);
  const [goal, setGoal] = useState(null);
  const [goalModal, setGoalModal] = useState(false);
  const [goalInput, setGoalInput] = useState('');

  useEffect(() => {
    fetch('/friends.json')
      .then(r => r.json())
      .then(data => {
        const f = data.find(x => x.id === parseInt(params.id));
        setFriend(f || null);
        if (f) setGoal(f.goal);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [params.id]);

  const handleCheckin = (type) => {
    const icons = { Call: '📞', Text: '💬', Video: '🎥' };
    const entry = {
      id: Date.now(),
      type,
      title: `${type} with ${friend.name}`,
      date: new Date().toISOString(),
      friendId: friend.id,
      friendName: friend.name,
    };
    addEntry(entry);
    toast.success(`${type} with ${friend.name} logged to Timeline!`, { icon: icons[type] });
  };

  if (loading) return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', gap: 16 }}>
      <div style={{ width: 48, height: 48, border: '4px solid #E5E7EB', borderTopColor: '#4F6BED', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />
      <p style={{ fontSize: 15, color: '#6B7280' }}>Loading friend details...</p>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );

  if (!friend) return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center', padding: 40 }}>
      <div style={{ fontSize: 80, color: '#E5E7EB', fontWeight: 900, lineHeight: 1 }}>404</div>
      <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 10 }}>Friend not found</h2>
      <p style={{ color: '#6B7280', marginBottom: 24 }}>This friend doesn't exist in your list.</p>
      <button onClick={() => router.push('/')} style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#4F6BED', color: 'white', border: 'none', padding: '12px 24px', borderRadius: 12, fontSize: 15, fontWeight: 600, cursor: 'pointer' }}>
        <i className="fa-solid fa-arrow-left" /> Back to Home
      </button>
    </div>
  );

  const ss = getStatusStyle(friend.status);

  const actionBtn = (icon, label, danger = false, onClick) => (
    <button key={label} onClick={onClick}
      style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '11px 16px', borderRadius: 8, width: '100%',
        fontSize: 14, fontWeight: 600, cursor: 'pointer',
        border: `1.5px solid ${danger ? '#FECACA' : '#E5E7EB'}`,
        background: 'white', color: danger ? '#EF4444' : '#374151',
        transition: 'all 0.2s',
      }}
      onMouseEnter={e => { e.currentTarget.style.background = danger ? '#FEE2E2' : '#F9FAFB'; }}
      onMouseLeave={e => { e.currentTarget.style.background = 'white'; }}
    >
      <i className={`fa-solid ${icon}`} style={{ width: 18, textAlign: 'center' }} />{label}
    </button>
  );

  const checkinBtn = (type, icon, assetFile, hoverBg, hoverBorder, hoverColor) => (
    <button key={type} onClick={() => handleCheckin(type)}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
        padding: '16px 12px', borderRadius: 12,
        border: '2px solid #E5E7EB', background: 'white',
        cursor: 'pointer', transition: 'all 0.25s',
        fontSize: 13, fontWeight: 700, color: '#374151',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = hoverBorder;
        e.currentTarget.style.background = hoverBg;
        e.currentTarget.style.color = hoverColor;
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = '#E5E7EB';
        e.currentTarget.style.background = 'white';
        e.currentTarget.style.color = '#374151';
        e.currentTarget.style.transform = '';
      }}
    >
      <img src={`/assets/${assetFile}`} alt={type} style={{ width: 32, height: 32, objectFit: 'contain' }}
        onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'block'; }} />
      <i className={`fa-solid ${icon}`} style={{ display: 'none', fontSize: 24 }} />
      {type}
    </button>
  );

  return (
    <div style={{ padding: '40px 0 80px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
        {/* Back */}
        <button onClick={() => router.push('/')}
          style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#4B5563', fontSize: 14, fontWeight: 500, cursor: 'pointer', marginBottom: 24, border: 'none', background: 'none', padding: 0, transition: 'color 0.2s' }}
          onMouseEnter={e => e.currentTarget.style.color = '#4F6BED'}
          onMouseLeave={e => e.currentTarget.style.color = '#4B5563'}
        >
          <i className="fa-solid fa-arrow-left" /> Back to Friends
        </button>

        {/* Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '340px 1fr', gap: 24, alignItems: 'start' }} className="detail-grid">

          {/* ── LEFT CARD ── */}
          <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 6px rgba(0,0,0,0.07)', border: '1px solid #E5E7EB', overflow: 'hidden' }}>
            {/* Profile */}
            <div style={{ padding: '32px 28px', textAlign: 'center', borderBottom: '1px solid #F3F4F6' }}>
              <div style={{ position: 'relative', display: 'inline-block', marginBottom: 16 }}>
                <img src={friend.picture} alt={friend.name}
                  style={{ width: 96, height: 96, borderRadius: '50%', objectFit: 'cover', border: '3px solid #E5E7EB' }}
                  onError={e => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(friend.name)}&background=4F6BED&color=fff&size=96`; }}
                />
                <div style={{ position: 'absolute', bottom: 4, right: 4, width: 20, height: 20, borderRadius: '50%', background: ss.dot, border: '3px solid white' }} />
              </div>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: '#111827', marginBottom: 8 }}>{friend.name}</h2>
              <div style={{ fontSize: 13, color: '#6B7280', marginBottom: 14 }}>
                <i className="fa-solid fa-envelope" style={{ marginRight: 6 }} />{friend.email}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center', marginBottom: 14 }}>
                {friend.tags.map(t => (
                  <span key={t} style={{ fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 100, background: '#EEF1FF', color: '#4F6BED', textTransform: 'capitalize' }}>{t}</span>
                ))}
              </div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 14px', borderRadius: 100, fontSize: 13, fontWeight: 700, ...ss }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'currentColor', display: 'inline-block' }} />
                {getStatusLabel(friend.status)}
              </div>
            </div>

            {/* Bio */}
            <div style={{ padding: '20px 28px', borderBottom: '1px solid #F3F4F6' }}>
              <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', color: '#9CA3AF', marginBottom: 8 }}>Bio</div>
              <p style={{ fontSize: 13, color: '#4B5563', lineHeight: 1.6 }}>{friend.bio}</p>
            </div>

            {/* Action Buttons */}
            <div style={{ padding: '20px 28px', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {actionBtn('fa-clock', 'Snooze 2 Weeks', false, () => toast('Snoozed for 2 weeks', { icon: '⏰' }))}
              {actionBtn('fa-box-archive', 'Archive', false, () => toast('Friend archived', { icon: '📦' }))}
              {actionBtn('fa-trash', 'Delete', true, () => toast.error('Delete functionality coming soon'))}
            </div>
          </div>

          {/* ── RIGHT COLUMN ── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

            {/* Stats Cards */}
            <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 6px rgba(0,0,0,0.07)', padding: 24, border: '1px solid #E5E7EB' }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#111827', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                <i className="fa-solid fa-chart-bar" style={{ color: '#4F6BED' }} /> Stats Overview
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }} className="mini-stats">
                {[
                  { label: 'Days Since Contact', value: friend.days_since_contact },
                  { label: 'Goal (days)', value: goal },
                  { label: 'Next Due Date', value: formatDateShort(friend.next_due_date), small: true },
                ].map((s, i) => (
                  <div key={i} style={{ background: '#F9FAFB', borderRadius: 8, padding: 16, textAlign: 'center' }}>
                    <div style={{ fontSize: s.small ? 13 : 22, fontWeight: 800, color: '#111827' }}>{s.value}</div>
                    <div style={{ fontSize: 11, color: '#6B7280', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', marginTop: 4 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Goal Card */}
            <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 6px rgba(0,0,0,0.07)', padding: 24, border: '1px solid #E5E7EB' }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#111827', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                <i className="fa-solid fa-bullseye" style={{ color: '#4F6BED' }} /> Relationship Goal
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontSize: 32, fontWeight: 800, color: '#4F6BED' }}>Every {goal} days</div>
                  <div style={{ fontSize: 13, color: '#6B7280' }}>Current contact frequency goal</div>
                </div>
                <button onClick={() => { setGoalInput(String(goal)); setGoalModal(true); }}
                  style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#EEF1FF', color: '#4F6BED', border: 'none', padding: '8px 16px', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#4F6BED'; e.currentTarget.style.color = 'white'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = '#EEF1FF'; e.currentTarget.style.color = '#4F6BED'; }}
                >
                  <i className="fa-solid fa-pen" /> Edit
                </button>
              </div>
            </div>

            {/* Quick Check-In */}
            <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 6px rgba(0,0,0,0.07)', padding: 24, border: '1px solid #E5E7EB' }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#111827', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 8 }}>
                <i className="fa-solid fa-bolt" style={{ color: '#4F6BED' }} /> Quick Check-In
              </div>
              <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 16 }}>Log an interaction — it will appear on the Timeline</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
                {checkinBtn('Call', 'fa-phone', 'call.png', '#DCFCE7', '#22C55E', '#16A34A')}
                {checkinBtn('Text', 'fa-message', 'text.png', '#DBEAFE', '#3B82F6', '#2563EB')}
                {checkinBtn('Video', 'fa-video', 'video.png', '#EDE9FE', '#8B5CF6', '#7C3AED')}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Goal Edit Modal */}
      {goalModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200, padding: 20 }}
          onClick={() => setGoalModal(false)}>
          <div style={{ background: 'white', borderRadius: 16, padding: 32, maxWidth: 400, width: '100%', boxShadow: '0 20px 25px rgba(0,0,0,0.15)' }}
            onClick={e => e.stopPropagation()}>
            <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 8 }}>Edit Contact Goal</h3>
            <p style={{ fontSize: 14, color: '#6B7280', marginBottom: 16 }}>How often do you want to stay in touch (in days)?</p>
            <input type="number" min={1} max={365} value={goalInput}
              onChange={e => setGoalInput(e.target.value)}
              style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: '1.5px solid #D1D5DB', fontSize: 15, fontFamily: 'inherit', outline: 'none' }}
              onFocus={e => e.target.style.borderColor = '#4F6BED'}
              onBlur={e => e.target.style.borderColor = '#D1D5DB'}
            />
            <div style={{ display: 'flex', gap: 10, marginTop: 20, justifyContent: 'flex-end' }}>
              <button onClick={() => setGoalModal(false)}
                style={{ padding: '10px 20px', borderRadius: 8, border: '1.5px solid #E5E7EB', background: 'white', fontSize: 14, fontWeight: 600, cursor: 'pointer', color: '#374151' }}>
                Cancel
              </button>
              <button onClick={() => {
                const v = parseInt(goalInput);
                if (v > 0) { setGoal(v); toast.success(`Goal updated to every ${v} days!`, { icon: '🎯' }); }
                setGoalModal(false);
              }}
                style={{ padding: '10px 20px', borderRadius: 8, border: 'none', background: '#4F6BED', color: 'white', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .detail-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px) {
          .mini-stats { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
