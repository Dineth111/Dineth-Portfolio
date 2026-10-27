import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Dineth Sanjula | Software Developer & Project Manager';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          backgroundColor: '#020617',
          padding: '80px',
          fontFamily: 'sans-serif',
          backgroundImage:
            'radial-gradient(circle at 10% 10%, rgba(16, 185, 129, 0.15), transparent 40%), radial-gradient(circle at 90% 90%, rgba(6, 182, 212, 0.15), transparent 40%)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '60px',
              height: '60px',
              borderRadius: '16px',
              backgroundColor: '#10b981',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              fontSize: '32px',
              fontWeight: 900,
            }}
          >
            D
          </div>
          <span
            style={{
              color: '#94a3b8',
              fontSize: '24px',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              fontWeight: 700,
            }}
          >
            Dineth Sanjula Portfolio
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h1
            style={{
              fontSize: '72px',
              fontWeight: 900,
              color: '#ffffff',
              lineHeight: 1.05,
              textTransform: 'uppercase',
              margin: 0,
            }}
          >
            Software Developer &amp; <br />
            <span style={{ color: '#10b981' }}>Project Manager</span>
          </h1>
          <p
            style={{
              fontSize: '28px',
              color: '#94a3b8',
              margin: 0,
              maxWidth: '900px',
            }}
          >
            Full-Stack Web &amp; Mobile Applications • React • Next.js • React Native • Kotlin • MERN
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            paddingTop: '30px',
          }}
        >
          <span style={{ color: '#10b981', fontSize: '20px', fontWeight: 700 }}>
            dineth-sanjula.vercel.app
          </span>
          <span style={{ color: '#64748b', fontSize: '18px' }}>
            SLIIT KANDY UNI • AASL IT Division
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
