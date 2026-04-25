'use client';
import { useTimeline } from '@/components/TimelineContext';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const COLORS = { Call: '#22C55E', Text: '#3B82F6', Video: '#8B5CF6' };

export default function StatsPage() {
  const { timeline } = useTimeline();

  const callCount  = timeline.filter(e => e.type === 'Call').length;
  const textCount  = timeline.filter(e => e.type === 'Text').length;
  const videoCount = timeline.filter(e => e.type === 'Video').length;
  const total = timeline.length;

  const pieData = [
    { name: 'Calls',  value: callCount,  color: COLORS.Call  },
    { name: 'Texts',  value: textCount,  color: COLORS.Text  },
    { name: 'Videos', value: videoCount, color: COLORS.Video },
  ].filter(d => d.value > 0);

  const summaryCards = [
    { label: 'Total Interactions', value: total,      color: '#4F6BED' },
    { label: 'Calls Logged',       value: callCount,  color: '#22C55E' },
    { label: 'Texts Logged',       value: textCount,  color: '#3B82F6' },
    { label: 'Videos Logged',      value: videoCount, color: '#8B5CF6' },
  ];

  const bars = [
    { label: 'Calls',  value: callCount,  color: COLORS.Call,  icon: 'fa-phone'   },
    { label: 'Texts',  value: textCount,  color: COLORS.Text,  icon: 'fa-message' },
    { label: 'Videos', value: videoCount, color: COLORS.Video, icon: 'fa-video'   },
  ];

  return (
    <div style={{ padding: '40px 0 80px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>

        <h1 style={{ fontSize: 32, fontWeight: 800, color: '#111827', letterSpacing: '-0.5px', marginBottom: 6 }}>
          Friendship Analytics
        </h1>
        <p style={{ fontSize: 15, color: '#6B7280', marginBottom: 32 }}>
          Insights into how you're staying connected with your friends
        </p>

        {/* Summary Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 28 }} className="analytics-summary">
          {summaryCards.map((c, i) => (
            <div key={i} style={{ background: 'white', borderRadius: 12, padding: '20px 24px', boxShadow: '0 1px 3px rgba(0,0,0,0.08)', border: '1px solid #E5E7EB', textAlign: 'center' }}>
              <div style={{ fontSize: 36, fontWeight: 800, color: c.color, lineHeight: 1 }}>{c.value}</div>
              <div style={{ fontSize: 12, color: '#6B7280', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', marginTop: 6 }}>{c.label}</div>
            </div>
          ))}
        </div>

        {total === 0 ? (
          <div style={{ background: 'white', borderRadius: 16, padding: 60, textAlign: 'center', boxShadow: '0 1px 3px rgba(0,0,0,0.08)', border: '1px solid #E5E7EB' }}>
            <i className="fa-solid fa-chart-pie" style={{ fontSize: 56, color: '#E5E7EB', marginBottom: 16 }} />
            <h3 style={{ fontSize: 20, fontWeight: 700, color: '#374151', marginBottom: 10 }}>No data yet</h3>
            <p style={{ fontSize: 15, color: '#6B7280' }}>
              Log interactions from a friend's page to see analytics here.
            </p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }} className="analytics-grid">

            {/* Pie Chart */}
            <div style={{ background: 'white', borderRadius: 16, padding: 28, boxShadow: '0 1px 3px rgba(0,0,0,0.08)', border: '1px solid #E5E7EB' }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: '#111827', marginBottom: 4 }}>Interaction Breakdown</div>
              <div style={{ fontSize: 13, color: '#6B7280', marginBottom: 24 }}>Distribution of calls, texts, and videos</div>

              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%" cy="50%"
                    innerRadius={65} outerRadius={110}
                    paddingAngle={4} dataKey="value"
                  >
                    {pieData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value, name) => [`${value} interactions`, name]}
                    contentStyle={{ fontFamily: 'Inter, sans-serif', borderRadius: 8, border: '1px solid #E5E7EB' }}
                  />
                  <Legend
                    formatter={(value) => <span style={{ fontFamily: 'Inter', fontWeight: 600, fontSize: 13 }}>{value}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>

              <div style={{ display: 'flex', justifyContent: 'center', gap: 20, flexWrap: 'wrap', marginTop: 8 }}>
                {pieData.map((d, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#4B5563', fontWeight: 500 }}>
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: d.color }} />
                    {d.name}: {d.value} ({total ? Math.round(d.value / total * 100) : 0}%)
                  </div>
                ))}
              </div>
            </div>

            {/* Bar Breakdown */}
            <div style={{ background: 'white', borderRadius: 16, padding: 28, boxShadow: '0 1px 3px rgba(0,0,0,0.08)', border: '1px solid #E5E7EB' }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: '#111827', marginBottom: 4 }}>Interaction Count</div>
              <div style={{ fontSize: 13, color: '#6B7280', marginBottom: 28 }}>How many times you've reached out by type</div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                {bars.map((b, i) => (
                  <div key={i}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 600, color: '#374151' }}>
                        <i className={`fa-solid ${b.icon}`} style={{ color: b.color }} />
                        {b.label}
                      </span>
                      <span style={{ fontSize: 14, fontWeight: 700, color: b.color }}>{b.value}</span>
                    </div>
                    <div style={{ height: 10, background: '#F3F4F6', borderRadius: 100, overflow: 'hidden' }}>
                      <div style={{
                        height: '100%', borderRadius: 100,
                        background: b.color,
                        width: total ? `${(b.value / total * 100)}%` : '0%',
                        transition: 'width 0.6s ease',
                      }} />
                    </div>
                    <div style={{ fontSize: 12, color: '#9CA3AF', marginTop: 4 }}>
                      {total ? Math.round(b.value / total * 100) : 0}% of total interactions
                    </div>
                  </div>
                ))}
              </div>

              {/* Total */}
              <div style={{ marginTop: 28, padding: 16, background: '#F9FAFB', borderRadius: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: '#4B5563' }}>Total Interactions</span>
                <span style={{ fontSize: 20, fontWeight: 800, color: '#4F6BED' }}>{total}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .analytics-grid { grid-template-columns: 1fr !important; }
          .analytics-summary { grid-template-columns: repeat(2,1fr) !important; }
        }
        @media (max-width: 480px) {
          .analytics-summary { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </div>
  );
}
