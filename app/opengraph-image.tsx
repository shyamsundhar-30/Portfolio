import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Shyam Sundhar J — Software Developer & Cybersecurity Enthusiast';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #05070A 0%, #0B1118 50%, #111827 100%)',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        {/* Accent glow */}
        <div
          style={{
            position: 'absolute',
            top: -100,
            right: -100,
            width: 400,
            height: 400,
            borderRadius: '50%',
            background: 'rgba(0, 242, 254, 0.1)',
            filter: 'blur(80px)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: -80,
            left: -80,
            width: 300,
            height: 300,
            borderRadius: '50%',
            background: 'rgba(139, 92, 246, 0.08)',
            filter: 'blur(60px)',
          }}
        />

        {/* Logo */}
        <div
          style={{
            display: 'flex',
            fontSize: 28,
            fontWeight: 700,
            color: '#F8FAFC',
            marginBottom: 16,
          }}
        >
          SSJ<span style={{ color: '#00F2FE' }}>.</span>
        </div>

        {/* Name */}
        <div
          style={{
            fontSize: 52,
            fontWeight: 800,
            color: '#F8FAFC',
            lineHeight: 1.1,
            textAlign: 'center',
            maxWidth: 800,
          }}
        >
          Shyam Sundhar J
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: 22,
            color: '#94A3B8',
            marginTop: 16,
            textAlign: 'center',
            maxWidth: 600,
          }}
        >
          Software Developer · Backend Systems · Cybersecurity · System Design
        </div>

        {/* Bottom accent line */}
        <div
          style={{
            marginTop: 40,
            width: 120,
            height: 3,
            borderRadius: 2,
            background: 'linear-gradient(90deg, #00F2FE, #8B5CF6)',
          }}
        />
      </div>
    ),
    { ...size }
  );
}
