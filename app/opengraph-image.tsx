import { ImageResponse } from 'next/og';

export const alt = 'DailyHeat — Your entire productive life, one heatmap at a time';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%', background: '#0a0a0a', color: '#e4e4e7', fontFamily: 'sans-serif', padding: '60px' }}>
      <div style={{ fontSize: 80, marginBottom: 20 }}>🔥</div>
      <div style={{ fontSize: 48, fontWeight: 'bold', textAlign: 'center', marginBottom: 16 }}>DailyHeat</div>
      <div style={{ fontSize: 24, color: '#71717a', textAlign: 'center', maxWidth: '80%' }}>Your entire productive life, one heatmap at a time</div>
      <div style={{ fontSize: 18, color: '#22c55e', marginTop: 40 }}>no-humans.app</div>
    </div>
  );
}
