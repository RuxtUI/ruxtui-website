import { readFile } from 'node:fs/promises';
import path from 'node:path';

import { ImageResponse } from 'next/og';

import { publicImage } from './images';
import { appName } from './site';
import mascot from '../../public/images/hero-dark.png';

const MASCOT_WIDTH = 420;

export const socialImageSize = { width: 1200, height: 630 };

const FONT_FOLDER = 'node_modules/geist/dist/fonts';
const CODE_LINES = 9;

async function loadFonts() {
  const load = (file: string) => readFile(path.join(process.cwd(), FONT_FOLDER, file));
  const [regular, semibold, mono] = await Promise.all([
    load('geist-sans/Geist-Regular.ttf'),
    load('geist-sans/Geist-SemiBold.ttf'),
    load('geist-mono/GeistMono-Regular.ttf'),
  ]);
  return [
    { name: 'Geist', data: regular, weight: 400 as const },
    { name: 'Geist', data: semibold, weight: 600 as const },
    { name: 'Geist Mono', data: mono, weight: 400 as const },
  ];
}

interface SocialImage {
  title: string;
  description: string;
  /** Rust code to show beside the text. Without it, the image shows the mascot. */
  code?: string;
}

/** The picture that chats and social networks show with a link. */
export async function socialImage({ title, description, code }: SocialImage) {
  const logo = await publicImage('images/logo.png');
  const lines = code?.split('\n').slice(0, CODE_LINES);
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        width: '100%',
        height: '100%',
        background: '#0a0a0a',
        color: '#fafafa',
        fontFamily: 'Geist',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: 620,
          padding: 64,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 34, fontWeight: 600 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} alt="" width={48} height={48} style={{ marginRight: 16 }} />
          {appName}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 60, fontWeight: 600, lineHeight: 1.08, letterSpacing: -2 }}>
            {title}
          </div>
          <div style={{ marginTop: 24, fontSize: 27, lineHeight: 1.4, color: '#a1a1a1' }}>
            {description}
          </div>
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 580,
          borderLeft: '1px solid #262626',
          background: '#171717',
        }}
      >
        {lines ? (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
              width: '100%',
              overflow: 'hidden',
              padding: '0 40px',
              fontFamily: 'Geist Mono',
              fontSize: 21,
              lineHeight: 1.75,
              color: '#e5e5e5',
            }}
          >
            {lines.map((line, index) => (
              <div key={index} style={{ display: 'flex', whiteSpace: 'pre', minHeight: 36 }}>
                {line}
              </div>
            ))}
            <div
              style={{
                position: 'absolute',
                top: 0,
                right: 0,
                bottom: 0,
                width: 140,
                backgroundImage: 'linear-gradient(to right, rgba(23,23,23,0), #171717)',
              }}
            />
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={await publicImage('images/hero-dark.png')}
            alt=""
            width={MASCOT_WIDTH}
            height={(MASCOT_WIDTH * mascot.height) / mascot.width}
          />
        )}
      </div>
    </div>,
    { ...socialImageSize, fonts: await loadFonts() },
  );
}
