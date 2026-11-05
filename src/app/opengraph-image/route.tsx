import { ImageResponse } from 'next/og';
import { siteConfig } from '@/content/site';

export const dynamic = 'force-static';
const size = { width: 1200, height: 630 };

export function GET() {
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '100%',
        height: '100%',
        padding: 80,
        background: '#111215',
        color: '#f4f3f1',
      }}
    >
      <div style={{ display: 'flex', fontSize: 30, color: '#b8b8be' }}>
        Portfolio / Software engineering
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ display: 'flex', fontSize: 88, fontWeight: 700 }}>
          {siteConfig.name}
        </div>
        <div style={{ display: 'flex', fontSize: 36 }}>{siteConfig.role}</div>
      </div>
      <div
        style={{
          display: 'flex',
          width: 120,
          height: 8,
          background: '#c6b9ee',
        }}
      />
    </div>,
    size,
  );
}
