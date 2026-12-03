import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import {loadFont as loadCormorant} from '@remotion/google-fonts/CormorantGaramond';
import {loadFont as loadDM} from '@remotion/google-fonts/DMSans';
import {loadFont as loadBebas} from '@remotion/google-fonts/BebasNeue';

export const serifI = loadCormorant('italic', {weights: ['600', '700'], subsets: ['latin', 'latin-ext']}).fontFamily;
export const ui = loadDM('normal', {weights: ['500', '700', '900'], subsets: ['latin', 'latin-ext']}).fontFamily;
export const bebas = loadBebas('normal', {weights: ['400'], subsets: ['latin', 'latin-ext']}).fontFamily;
export const c = {navy: '#0a1628', navyMid: '#0f1f3d', gold: '#c9a84c', goldBright: '#e8c66a', cream: '#f5f0e8', red: '#b3262e', green: '#2f8f4e'};
export const FPS = 30;
export const s = (t: number) => Math.round(t * FPS);
export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const shadow = '0 4px 26px rgba(0,0,0,0.8), 0 2px 4px rgba(0,0,0,0.6)';
const XF = 10;

export type Shot = {a: number; b: number; src: string; from?: number; rate?: number; photo?: boolean; focus?: [number, number]};

const ShotView: React.FC<{sh: Shot; len: number; first: boolean}> = ({sh, len, first}) => {
  const frame = useCurrentFrame();
  const fade = first ? 1 : interpolate(frame, [0, XF], [0, 1], clamp);
  const z = interpolate(frame, [0, len], sh.photo ? [1.0, 1.1] : [1.02, 1.07]);
  const [fx, fy] = sh.focus ?? [0.5, 0.5];
  return (
    <AbsoluteFill style={{opacity: fade, overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${z})`, transformOrigin: `${fx * 100}% ${fy * 100}%`}}>
        {sh.photo
          ? <Img src={staticFile(sh.src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: `${fx * 100}% ${fy * 100}%`}} />
          : <OffthreadVideo src={staticFile(sh.src)} muted startFrom={s(sh.from ?? 0)} playbackRate={sh.rate ?? 1} style={{width: '100%', height: '100%', objectFit: 'cover'}} />}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Shots: React.FC<{shots: Shot[]}> = ({shots}) => (
  <>
    {shots.map((sh, i) => {
      const from = Math.max(0, s(sh.a) - (i ? XF : 0));
      const dur = s(sh.b) - from;
      return <Sequence key={i} from={from} durationInFrames={dur}><ShotView sh={sh} len={dur} first={i === 0} /></Sequence>;
    })}
  </>
);

export const Win: React.FC<{a: number; b: number; children: React.ReactNode; style?: React.CSSProperties}> = ({a, b, children, style}) => {
  const frame = useCurrentFrame();
  if (frame < s(a) || frame >= s(b)) return null;
  const o = interpolate(frame, [s(b) - 8, s(b)], [1, 0], clamp);
  return <AbsoluteFill style={{opacity: o, ...style}}>{children}</AbsoluteFill>;
};

export const Pop: React.FC<{at: number; children: React.ReactNode; style?: React.CSSProperties; dist?: number; scaleFrom?: number}> = ({at, children, style, dist = 30, scaleFrom = 1}) => {
  const frame = useCurrentFrame();
  if (frame < s(at)) return null;
  const p = spring({frame: frame - s(at), fps: FPS, config: {damping: 200, stiffness: 140}});
  return <div style={{opacity: p, transform: `translateY(${(1 - p) * dist}px) scale(${interpolate(p, [0, 1], [scaleFrom, 1])})`, ...style}}>{children}</div>;
};

export const Stamp: React.FC<{a: number; b: number; text: string; rot?: number; top?: number; size?: number}> = ({a, b, text, rot = -10, top = 320, size = 120}) => {
  const frame = useCurrentFrame();
  if (frame < s(a) || frame >= s(b)) return null;
  const p = spring({frame: frame - s(a), fps: FPS, config: {damping: 14, stiffness: 260}});
  const o = interpolate(frame, [s(b) - 6, s(b)], [1, 0], clamp);
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: top, opacity: o}}>
      <div style={{transform: `rotate(${rot}deg) scale(${interpolate(p, [0, 1], [2.6, 1])})`, opacity: Math.min(1, p * 3), border: `8px solid ${c.goldBright}`, borderRadius: 20, padding: '4px 34px', background: 'rgba(179,38,46,0.92)', fontFamily: bebas, fontSize: size, color: c.cream, lineHeight: 1.05}}>{text}</div>
    </AbsoluteFill>
  );
};

export const Subs: React.FC<{lines: [number, number, string][]}> = ({lines}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const line = lines.find(([a, b]) => t >= a && t < b);
  if (!line) return null;
  const p = spring({frame: frame - s(line[0]), fps: FPS, config: {damping: 200, stiffness: 300}});
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 380}}>
      <div style={{opacity: p, transform: `translateY(${(1 - p) * 14}px)`, maxWidth: 940, background: 'rgba(10,22,40,0.82)', border: `2px solid ${c.gold}`, borderRadius: 18, padding: '14px 30px', textAlign: 'center'}}>
        <span style={{fontFamily: ui, fontWeight: 900, fontSize: 54, color: c.cream, lineHeight: 1.15}}>{line[2]}</span>
      </div>
    </AbsoluteFill>
  );
};

export const Sfx: React.FC<{list: [number, string, number][]}> = ({list}) => (
  <>{list.map(([t, f, v], i) => <Sequence key={i} from={s(t)}><Audio src={staticFile(`sfx/${f}.mp3`)} volume={v} /></Sequence>)}</>
);

export const Brand: React.FC<{until: number}> = ({until}) => {
  const frame = useCurrentFrame();
  if (frame >= s(until)) return null;
  return <div style={{position: 'absolute', top: 70, right: 60, fontFamily: bebas, fontSize: 46, letterSpacing: '0.2em', color: c.gold, textShadow: shadow}}>EPIVAIL</div>;
};

export const EndCard: React.FC<{a: number; b: number; l1: string; l2: string; cta: string}> = ({a, b, l1, l2, cta}) => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin((frame - s(a)) / 6) * 0.02;
  return (
    <Win a={a} b={b + 1} style={{alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 70, background: `radial-gradient(100% 70% at 50% 35%, #1d2f52, ${c.navyMid} 50%, ${c.navy})`}}>
      <Pop at={a + 0.2}><div style={{fontFamily: serifI, fontStyle: 'italic', fontWeight: 700, fontSize: 100, color: c.cream, lineHeight: 1.05}}>{l1}</div></Pop>
      <Pop at={a + 0.7}><div style={{fontFamily: serifI, fontStyle: 'italic', fontWeight: 700, fontSize: 100, color: c.goldBright, lineHeight: 1.05}}>{l2}</div></Pop>
      <Pop at={a + 1.4} style={{marginTop: 50}}>
        <div style={{transform: `scale(${pulse})`, background: c.gold, color: c.navy, fontFamily: bebas, fontSize: 54, letterSpacing: '0.1em', padding: '14px 40px', borderRadius: 999}}>{cta}</div>
      </Pop>
      <Pop at={a + 2} style={{marginTop: 60}}>
        <div style={{fontFamily: bebas, fontSize: 60, letterSpacing: '0.25em', color: c.goldBright}}>EPIVAIL</div>
        <div style={{fontFamily: ui, fontWeight: 700, fontSize: 32, color: c.cream, marginTop: 6}}>Charles Harrison, Epique Area/Growth Leader</div>
      </Pop>
    </Win>
  );
};

export const Grad: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,22,40,0.65) 0%, rgba(10,22,40,0) 30%, rgba(10,22,40,0) 58%, rgba(10,22,40,0.7) 100%)'}} />
);
