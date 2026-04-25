'use client';
import { useRouter } from 'next/navigation';

export default function NotFound() {
  const router = useRouter();
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', minHeight: '65vh', textAlign: 'center', padding: 40,
    }}>
      <div style={{ fontSize: 'clamp(80px, 15vw, 140px)', fontWeight: 900, color: '#E5E7EB', lineHeight: 1 }}>
        404
      </div>
      <h2 style={{ fontSize: 28, fontWeight: 800, color: '#1F2937', marginBottom: 10, marginTop: 8 }}>
        Page Not Found
      </h2>
      <p style={{ fontSize: 16, color: '#6B7280', marginBottom: 32, maxWidth: 400 }}>
        Oops! The page you're looking for doesn't exist or has been moved.
      </p>
      <button onClick={() => router.push('/')}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: '#4F6BED', color: 'white',
          padding: '13px 26px', borderRadius: 12,
          fontSize: 15, fontWeight: 600, cursor: 'pointer',
          border: 'none', transition: 'all 0.2s',
          boxShadow: '0 4px 14px rgba(79,107,237,0.4)',
        }}
        onMouseEnter={e => { e.currentTarget.style.background = '#3651C9'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
        onMouseLeave={e => { e.currentTarget.style.background = '#4F6BED'; e.currentTarget.style.transform = ''; }}
      >
        <i className="fa-solid fa-house" /> Back to Home
      </button>
    </div>
  );
}
