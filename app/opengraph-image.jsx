import { ImageResponse } from 'next/og';

export const alt = 'Dineth Sanjula — Software Developer & Project Manager';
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
          backgroundColor: '#FAF9F6',
          padding: '76px 84px',
          fontFamily: 'sans-serif',
          color: '#141413',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '999px',
              backgroundColor: '#C2410C',
            }}
          />
          <span
            style={{
              color: '#57534E',
              fontSize: '20px',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            Dineth Sanjula Weerakkody
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h1
            style={{
              fontSize: '74px',
              fontWeight: 400,
              fontFamily: 'Georgia, serif',
              color: '#141413',
              lineHeight: 1.05,
              margin: 0,
            }}
          >
            Software developer &amp; <br />
            <span style={{ color: '#C2410C', fontStyle: 'italic' }}>IT project manager.</span>
          </h1>
          <p
            style={{
              fontSize: '24px',
              color: '#57534E',
              margin: 0,
              maxWidth: '880px',
            }}
          >
            Web, mobile, and AI applications — React, Next.js, React Native, Kotlin, Python &amp; MERN.
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            borderTop: '1px solid #E5E2DC',
            paddingTop: '28px',
          }}
        >
          <span style={{ color: '#141413', fontSize: '20px', fontWeight: 600 }}>
            dineth-sanjula.vercel.app
          </span>
          <span style={{ color: '#78716C', fontSize: '18px' }}>
            SLIIT · AASL IT Division · Sri Lanka
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
