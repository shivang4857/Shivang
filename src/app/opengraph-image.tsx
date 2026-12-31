import { ImageResponse } from 'next/og';

export const alt = 'Shivang Dwivedi, software engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: '#0d0e10', color: '#eceae6', fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', width: 56, height: 6, background: '#e8a33d' }} />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 88, fontWeight: 600, letterSpacing: -3, lineHeight: 1.05 }}>Shivang Dwivedi</div>
          <div style={{ fontSize: 88, fontWeight: 600, letterSpacing: -3, lineHeight: 1.05, color: '#e8a33d' }}>builds systems that hold up.</div>
        </div>
        <div style={{ fontSize: 30, color: '#b9b7b1' }}>Software engineer. AI, search and infrastructure.</div>
      </div>
    ),
    size
  );
}
