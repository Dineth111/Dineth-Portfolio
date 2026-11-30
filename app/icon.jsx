import { ImageResponse } from 'next/og';

export const size = {
  width: 32,
  height: 32,
};
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 20,
          background: '#141413',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#FAF9F6',
          fontWeight: 500,
          borderRadius: 6,
          fontFamily: 'Georgia, serif',
          border: '1px solid #C2410C',
        }}
      >
        D
      </div>
    ),
    {
      ...size,
    }
  );
}
