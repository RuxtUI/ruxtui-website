import { ImageResponse } from 'next/og';

import { publicImage } from '@/lib/images';
import { appName, tagline } from '@/lib/site';

export const alt = `${appName}: ${tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  const hero = await publicImage('images/hero-dark.png');
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        height: '100%',
        padding: 72,
        background: '#0a0a0a',
        color: '#fafafa',
      }}
    >
      <div style={{ display: 'flex', width: 520, fontSize: 56, lineHeight: 1.15 }}>{tagline}</div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={hero} alt="" width={500} height={383} />
    </div>,
    size,
  );
}
