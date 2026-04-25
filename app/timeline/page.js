'use client';
import { useState } from 'react';
import { useTimeline } from '@/components/TimelineContext';

function formatDate(d) {
  return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

const typeStyles = {
  Call:  { bg: '#DCFCE7', color: '#16A34A', border: '#BBF7D0', icon: 'fa-phone',   asset: '/assets/call.png'  },
  Text:  { bg: '#DBEAFE', color: '#2563EB', border: '#BFDBFE', icon: 'fa-message', asset: '/assets/text.png'  },
  Video: { bg: '#EDE9FE', color: '#7C3AED', border: '#DDD6FE', icon: 'fa-video',   asset: '/assets/video.png' },
};

export default function TimelinePage() {
  const { timeline } = useTimeline();
  const [filter, setFilter] = useState('All');
  const [sortAsc, setSortAsc] = useState(false);

  let entries = filter === 'All' ? timeline : timeline.filter(e => e.type === filter);
  entries = [...entries].sort((a, b) => {
    const diff = new Date(a.date) - new Date(b.date);
    return sortAsc ? diff : -diff;
  });

  const filterBtns = ['All', 'Call', 'Text', 'Video'];

  return (
    <div style={{ padding: '40px 0 80px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>

        <h1 style={{ fontSize: 32, fontWeight: 800, color: '#111827', letterSpacing: '-0.5px', marginBottom: 6 }}>
          Timeline
        </h1>
        <p style={{ fontSize: 15, color: '#6B7280', marginBottom: 32 }}>
          A full history of all your friend interactions
        </p>

        {/* Filter + Sort Bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 28, flexWrap: 'wrap' }}>
          {filterBtns.map(f => (
            <button key={f} onClick={() => setFilter(f)}
              style={{
                display: 'flex', alignItems: 'center', gap: 7,
                padding: '8px 16px', borderRadius: 100,
                fontSize: 13, fontWeight: 600, cursor: 'pointer',
                border: `1.5px solid ${filter === f ? '#4F6BED' : '#E5E7EB'}`,
                background: filter === f ? '#EEF1FF' : 'white',
                color: filter === f ? '#4F6BED' : '#4B5563',
                transition: 'all 0.2s',
              }}
            >
              {f !== 'All' && <i className={`fa-solid ${typeStyles[f].icon}`} />}
              {f}
            </button>
          ))}
          <button onClick={() => setSortAsc(s => !s)}
            style={{
              marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 7,
              padding: '8px 16px', borderRadius: 100,
              fontSize: 13, fontWeight: 600, cursor: 'pointer',
              border: '1.5px solid #E5E7EB', background: 'white', color: '#4B5563',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = '#F9FAFB'}
            onMouseLeave={e => e.currentTarget.style.background = 'white'}
          >
            <i className={`fa-solid fa-sort-${sortAsc ? 'up' : 'down'}`} />
            {sortAsc ? 'Oldest First' : 'Newest First'}
          </button>
        </div>

        {/* Timeline */}
        {entries.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 20px', color: '#9CA3AF' }}>
            <i className="fa-regular fa-clock" style={{ fontSize: 56, marginBottom: 16 }} />
            <h3 style={{ fontSize: 20, fontWeight: 700, color: '#374151', marginBottom: 8 }}>No interactions yet</h3>
            <p style={{ fontSize: 15 }}>
              {filter !== 'All'
                ? `No ${filter} interactions found. Try a different filter.`
                : "Go to a friend's page and tap Call, Text, or Video to log a check-in."}
            </p>
          </div>
        ) : (
          <div style={{ position: 'relative' }}>
            {/* Vertical line */}
            <div style={{ position: 'absolute', left: 24, top: 0, bottom: 0, width: 2, background: '#E5E7EB', zIndex: 0 }} />

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {entries.map(entry => {
                const ts = typeStyles[entry.type] || typeStyles.Call;
                return (
                  <div key={entry.id} style={{ display: 'flex', gap: 20, position: 'relative', zIndex: 1 }}>
                    {/* Icon */}
                    <div style={{
                      width: 50, height: 50, borderRadius: '50%',
                      background: ts.bg, border: `3px solid white`,
                      boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0, zIndex: 2,
                    }}>
                      <img src={ts.asset} alt={entry.type} style={{ width: 24, height: 24, objectFit: 'contain' }}
                        onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'block'; }} />
                      <i className={`fa-solid ${ts.icon}`} style={{ display: 'none', color: ts.color, fontSize: 20 }} />
                    </div>

                    {/* Card */}
                    <div style={{
                      background: 'white', borderRadius: 12,
                      padding: '18px 22px', flex: 1,
                      boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
                      border: '1px solid #E5E7EB',
                    }}>
                      <div style={{ fontSize: 15, fontWeight: 700, color: '#111827', marginBottom: 4 }}>{entry.title}</div>
                      <div style={{ fontSize: 13, color: '#9CA3AF', fontWeight: 500 }}>
                        <i className="fa-regular fa-calendar" style={{ marginRight: 5 }} />
                        {formatDate(entry.date)}
                      </div>
                      <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: 5,
                        fontSize: 11, fontWeight: 700, padding: '3px 10px',
                        borderRadius: 100, marginTop: 10,
                        background: ts.bg, color: ts.color,
                      }}>
                        <i className={`fa-solid ${ts.icon}`} />
                        {entry.type}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
