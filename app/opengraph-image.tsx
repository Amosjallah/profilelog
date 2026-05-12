import { ImageResponse } from 'next/og';
import { DEFAULT_SITE_NAME, DEFAULT_SITE_TAGLINE } from '@/lib/site-config';

export const runtime = 'edge';
export const alt = `${DEFAULT_SITE_NAME} — ${DEFAULT_SITE_TAGLINE}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: 'linear-gradient(135deg, #060E28 0%, #0D1B45 60%, #1a2d6e 100%)',
          fontFamily: 'serif',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 8, background: '#CC1414', display: 'flex' }} />
        <div style={{ position: 'absolute', top: 0, left: 8, right: 0, height: 4, background: '#1ABCDF', display: 'flex' }} />

        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '60px 80px', flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: 24 }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#CC1414', marginRight: 12 }} />
            <span
              style={{
                color: '#1ABCDF',
                fontSize: 14,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                fontFamily: 'sans-serif',
                fontWeight: 700,
              }}
            >
              {DEFAULT_SITE_TAGLINE}
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ color: '#FFFFFF', fontSize: 44, fontWeight: 900, lineHeight: 1.1, marginBottom: 8, letterSpacing: '-0.5px' }}>
              Profile Logistics
            </span>
            <span style={{ color: '#1ABCDF', fontSize: 30, fontWeight: 700, lineHeight: 1.15, letterSpacing: '1px' }}>
              The Stationery Clinic
            </span>
          </div>

          <div style={{ width: 80, height: 3, background: '#CC1414', marginTop: 24, marginBottom: 24, display: 'flex' }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <span style={{ color: 'rgba(255,255,255,0.9)', fontSize: 18, fontFamily: 'sans-serif', fontWeight: 500 }}>
              Tema &amp; Accra, Ghana
            </span>
            <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: 16, fontFamily: 'sans-serif', fontWeight: 400 }}>
              027 298 3503 · profilelogistics@gmail.com
            </span>
          </div>
        </div>

        <div
          style={{
            width: 300,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            background: 'rgba(26,188,223,0.08)',
            borderLeft: '1px solid rgba(26,188,223,0.25)',
            padding: 36,
            gap: 14,
          }}
        >
          {[
            { emoji: '📎', label: 'Office stationery' },
            { emoji: '💵', label: 'Money-handling gear' },
            { emoji: '🛠️', label: 'Maintenance & IT' },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                width: '100%',
                padding: '12px 16px',
                background: 'rgba(255,255,255,0.06)',
                borderRadius: 8,
                border: '1px solid rgba(255,255,255,0.12)',
              }}
            >
              <span style={{ fontSize: 20 }}>{item.emoji}</span>
              <span style={{ color: '#FFFFFF', fontSize: 14, fontFamily: 'sans-serif', fontWeight: 600 }}>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
