import React from 'react';
import {AbsoluteFill, Audio, Composition, Easing, Img, OffthreadVideo, Sequence, interpolate, random, spring, staticFile, useCurrentFrame} from 'remotion';
import {brand as c, prog, lerp} from './effects/kit';
import beats from './beats.json';

const FPS = 30;
const F = (n: number) => { // frame of beat n (fractions allowed)
  const i = Math.floor(n), b = beats as number[];
  return Math.round((b[i] + (b[i + 1] - b[i]) * (n - i)) * FPS);
};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const FREEZE = 60, END = 68, TOTAL = 78;

/* ---------- type ---------- */
const lift = 'drop-shadow(0 3px 0 rgba(6,14,28,.85)) drop-shadow(0 10px 22px rgba(4,10,22,.6))';
export const FOIL = 'linear-gradient(178deg,#fff3c9 8%,#e8c66a 34%,#b98d33 52%,#f6dc8e 60%,#c9a84c 88%)';
const ICE = 'linear-gradient(178deg,#ffffff 20%,#f5f0e8 55%,#c4d3e6 92%)';
export const Big: React.FC<{children: React.ReactNode; size: number; fillStyle?: string; style?: React.CSSProperties}> = ({children, size, fillStyle = ICE, style}) => (
  <div style={{filter: lift, ...style}}>
    <div style={{fontFamily: c.stamp, fontSize: size, lineHeight: 0.88, paddingTop: size * 0.06, letterSpacing: '0.01em', whiteSpace: 'nowrap', backgroundImage: fillStyle, WebkitBackgroundClip: 'text', color: 'transparent'}}>{children}</div>
  </div>
);
export const Script: React.FC<{children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties}> = ({children, size = 104, color = '#fff', style}) => (
  <div style={{fontFamily: c.display, fontStyle: 'italic', fontWeight: 700, fontSize: size, lineHeight: 1.02, color, textShadow: '0 3px 6px rgba(4,10,22,.75), 0 8px 34px rgba(4,10,22,.8)', ...style}}>{children}</div>
);
const useSpring = (at: number, damping = 14, stiffness = 210, mass = 0.7) => spring({frame: useCurrentFrame() - F(at), fps: FPS, config: {damping, stiffness, mass}});
const Slam: React.FC<{at: number; children: React.ReactNode; rot?: number; origin?: string; from?: number; style?: React.CSSProperties}> = ({at, children, rot = 0, origin = 'left center', from = 1.9, style}) => {
  const f = useCurrentFrame(), p = useSpring(at);
  if (f < F(at)) return <div style={{visibility: 'hidden', ...style}}>{children}</div>;
  return <div style={{transform: `scale(${lerp(from, 1, p)}) rotate(${rot * p}deg)`, transformOrigin: origin, opacity: Math.min(1, p * 3), ...style}}>{children}</div>;
};
/** Script words that rise one after another out of a soft blur. */
const Words: React.FC<{at: number; text: string; size?: number; every?: number; color?: string; style?: React.CSSProperties}> = ({at, text, size, every = 3, color, style}) => {
  const f = useCurrentFrame() - F(at);
  return <Script size={size} color={color} style={style}>{text.split(' ').map((w, i) => {
    const p = prog(f, i * every, i * every + 12);
    return <span key={i} style={{display: 'inline-block', marginRight: '0.23em', opacity: p, transform: `translateY(${(1 - p) * 46}px)`, filter: p < 1 ? `blur(${(1 - p) * 10}px)` : undefined}}>{w}</span>;
  })}</Script>;
};
const During: React.FC<{b: number; e: number; children: React.ReactNode; top?: number; style?: React.CSSProperties}> = ({b, e, children, top = 230, style}) => {
  const f = useCurrentFrame();
  if (f < F(b) || f >= F(e)) return null;
  const o = prog(f, F(e) - 5, F(e), Easing.in(Easing.quad));
  return <AbsoluteFill style={{paddingTop: top, paddingLeft: 64, paddingRight: 64, opacity: 1 - o, transform: `translateY(${-o * 30}px)`, ...style}}>{children}</AbsoluteFill>;
};

/* ---------- scenes ---------- */
const PhotoScene: React.FC = () => {
  const f = useCurrentFrame(), t = f / F(10);
  const z = lerp(1.03, 1.1, t);
  const words = ['THAT', 'ONE', 'SON'];
  const o = 1 - prog(f, F(6) - 5, F(6), Easing.linear);
  return (
    <AbsoluteFill>
      <Img src={staticFile('photo.jpg')} style={{position: 'absolute', width: 1080, height: 1920, transform: `scale(${z})`, transformOrigin: '30% 60%'}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg,rgba(8,18,38,.62) 0%,rgba(8,18,38,.3) 45%,rgba(8,18,38,0) 70%)'}} />
      {f < F(6) && <AbsoluteFill style={{padding: '205px 0 0 64px', opacity: o}}>
        <Words at={-0} text="Every family has" size={118} every={2} />
        {words.map((w, i) => <Slam key={w} at={2 + i * 0.5} style={{marginTop: i ? -18 : 6}}><Big size={345} fillStyle={i === 2 ? FOIL : ICE}>{w}</Big></Slam>)}
      </AbsoluteFill>}
      {f >= F(6) && <BuiltALife />}
      <Img src={staticFile('photo-cut.png')} style={{position: 'absolute', width: 1080, height: 1920, transform: `scale(${z * lerp(1, 1.025, t)})`, transformOrigin: '100% 100%'}} />
    </AbsoluteFill>
  );
};
/** Lines stack up from the ground like a house going up. */
const BuiltALife: React.FC = () => {
  const f = useCurrentFrame();
  const rows = ['LIFE,', 'A', 'BUILT'];
  return <AbsoluteFill style={{paddingTop: 205, paddingLeft: 64}}>
    <Words at={6} text="who’s" size={118} />
    <div style={{display: 'flex', flexDirection: 'column'}}>
      {[...rows].reverse().map((w, k) => {
        const i = rows.indexOf(w), p = spring({frame: f - F(6.5 + i * 0.5), fps: FPS, config: {damping: 15, stiffness: 190}});
        return <div key={w} style={{marginTop: k ? -18 : 6, opacity: f >= F(6.5 + i * 0.5) ? 1 : 0, transform: `translateY(${(1 - p) * -520}px)`}}><Big size={312} fillStyle={i === 0 ? FOIL : ICE}>{w}</Big></div>;
      })}
    </div>
  </AbsoluteFill>;
};

const Embers: React.FC<{b: number; e: number}> = ({b, e}) => {
  const f = useCurrentFrame(); if (f < F(b) || f > F(e)) return null;
  const k = prog(f, F(b), F(b) + 20) * (1 - prog(f, F(e) - 12, F(e), Easing.linear));
  return <AbsoluteFill style={{opacity: k, mixBlendMode: 'screen'}}>
    <AbsoluteFill style={{background: 'radial-gradient(90% 45% at 40% 48%,rgba(255,110,20,.42),rgba(255,60,0,0) 75%)', opacity: 0.8 + 0.2 * Math.sin(f * 0.9)}} />
    {new Array(70).fill(0).map((_, i) => {
      const life = 40 + random('l' + i) * 40, a = ((f + random('s' + i) * 90) % life) / life;
      const x = random('x' + i) * 1000 + Math.sin(a * 7 + i) * 50, y = lerp(1050, 60, a) + random('y' + i) * 200, s = 4 + random('z' + i) * 11;
      return <div key={i} style={{position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: 99, background: '#ffd27a', boxShadow: '0 0 14px 5px rgba(255,120,20,.85)', opacity: Math.sin(a * Math.PI)}} />;
    })}
  </AbsoluteFill>;
};
const Burned: React.FC = () => {
  const f = useCurrentFrame();
  const y = lerp(118, -12, prog(f, F(12), F(13.9), Easing.inOut(Easing.quad))); // burn line, % from top
  const g = `linear-gradient(180deg,#fff 0%,#fff6df ${y - 22}%,#ffd36b ${y - 12}%,#ff8a1f ${y - 5}%,#d93a06 ${y}%,rgba(40,12,6,.9) ${y + 5}%,rgba(20,10,10,0) ${y + 26}%)`;
  return <During b={10} e={14}>
    <svg width="0" height="0"><filter id="heat" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="2" seed={Math.floor(f / 2) % 40} /><feDisplacementMap in="SourceGraphic" scale={lerp(0, 34, prog(f, F(11.5), F(13)))} /></filter></svg>
    <div style={{filter: 'url(#heat) drop-shadow(0 6px 26px rgba(70,15,0,.7))'}}>
      <div style={{fontFamily: c.stamp, fontSize: 372, lineHeight: 0.86, backgroundImage: g, WebkitBackgroundClip: 'text', color: 'transparent', paddingTop: 20}}>
        {['BURNED', 'IT', 'DOWN,'].map((w, i) => <Slam key={w} at={10 + i * 0.5}><span>{w}</span></Slam>)}
      </div>
    </div>
  </During>;
};
/** Outline first (the plans), then gold poured in from the ground up. */
const Rebuilt: React.FC = () => {
  const f = useCurrentFrame();
  return <During b={14} e={18}>
    {['REBUILT', 'IT,'].map((w, r) => {
      const draw = prog(f, F(14), F(15)), up = prog(f, F(15 + r * -0.3), F(16.6 - r * 0.3), Easing.inOut(Easing.cubic));
      return <div key={w} style={{position: 'relative', fontFamily: c.stamp, fontSize: r ? 430 : 366, lineHeight: 0.9, whiteSpace: 'nowrap', paddingTop: 14}}>
        <div style={{color: 'rgba(10,22,40,.35)', WebkitTextStroke: '4px #f5e3ae', clipPath: `inset(-5% ${(1 - draw) * 100}% -5% 0)`, filter: 'drop-shadow(0 4px 10px rgba(4,10,22,.8))'}}>{w}</div>
        <div style={{position: 'absolute', inset: 0, paddingTop: 14, clipPath: `inset(${(1 - up) * 100}% -5% 0 -5%)`, filter: lift}}><div style={{backgroundImage: FOIL, WebkitBackgroundClip: 'text', color: 'transparent'}}>{w}</div></div>
      </div>;
    })}
  </During>;
};
const HardWay: React.FC = () => <During b={18} e={26}>
  <Words at={18} text="made every mistake" size={122} />
  <Slam at={20} rot={-3} style={{marginTop: 26}}><Big size={250}>THE</Big></Slam>
  <Slam at={21} rot={2.5}><Big size={440} fillStyle={FOIL}>HARD</Big></Slam>
  <Slam at={22} rot={-2} style={{marginTop: -10}}><Big size={440}>WAY,</Big></Slam>
</During>;

const Swears: React.FC = () => {
  const f = useCurrentFrame();
  const raw = '#$@%&!*', n = Math.floor((f - F(26)) / 2);
  const landed = f >= F(27.5);
  const cens = new Array(6).fill(0).map((_, i) => raw[Math.floor(random(`g${n}${i}`) * raw.length)]).join('');
  return <During b={26} e={32}>
    <div style={{position: 'relative'}}>
      <Slam at={26}><Big size={364}>{landed ? 'SWEARS' : cens}</Big></Slam>
      {!landed && <div style={{position: 'absolute', left: -64, top: 140, height: 96, width: 1080, background: '#0a1628', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30, color: c.goldBright, fontFamily: c.stamp, fontSize: 70, letterSpacing: '0.5em', transform: `rotate(-3deg) scaleX(${prog(f, F(26), F(26) + 5)})`}}>BLEEP</div>}
    </div>
    <Slam at={28}><Big size={186} fillStyle={FOIL}>WAY TOO MUCH,</Big></Slam>
  </During>;
};
const Loves: React.FC = () => {
  const f = useCurrentFrame(), d = prog(f, F(32), F(34), Easing.inOut(Easing.quad));
  const beat = Math.max(...[33, 34, 35].map((b) => (f >= F(b) ? Math.exp(-(f - F(b)) / 5) : 0)));
  return <During b={32} e={36}>
    <svg viewBox="0 0 100 92" style={{position: 'absolute', left: 95, top: 170, width: 890, transform: `scale(${1 + beat * 0.05})`, filter: 'drop-shadow(0 0 22px rgba(232,198,106,.7))'}}>
      <path d="M50 88C16 62 4 44 4 27 4 13 15 4 27 4c10 0 18 6 23 15C55 10 63 4 73 4c12 0 23 9 23 23 0 17-12 35-46 61z" fill="rgba(10,22,40,.35)" stroke={c.goldBright} strokeWidth="1.6" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - d} />
    </svg>
    <div style={{textAlign: 'center', transform: `scale(${1 + beat * 0.06})`, paddingTop: 95}}>
      <Words at={32} text="loves way" size={130} />
      <Slam at={33} origin="center"><Big size={250} fillStyle={FOIL}>TOO HARD,</Big></Slam>
    </div>
  </During>;
};
const Twice: React.FC = () => {
  const p = useSpring(40, 13, 150, 0.9);
  const s = lerp(0.5, 1, p);
  return <During b={36} e={42}>
    <Words at={36} text="will stand up to a man" size={100} />
    <div style={{height: 24}} />
    <Slam at={38.5}><div style={{transform: `scale(${s})`, transformOrigin: 'left top'}}>
      <Big size={466} fillStyle={FOIL}>TWICE</Big><Big size={310} style={{marginTop: -10}}>HIS SIZE,</Big>
    </div></Slam>
  </During>;
};
const Advice: React.FC = () => {
  const f = useCurrentFrame(); if (f < F(42) || f >= F(50)) return null;
  const sh = prog(f, F(46) - 4, F(46) + 8), strike = prog(f, F(46.3), F(47), Easing.out(Easing.quad)), o = 1 - prog(f, F(50) - 5, F(50), Easing.linear);
  return <AbsoluteFill style={{opacity: o, padding: '205px 64px 0'}}>
    <div style={{transform: `scale(${lerp(1, 0.56, sh)})`, transformOrigin: 'left top', width: 960, position: 'relative'}}>
      <Words at={42} text="somehow gives" size={112} />
      <Slam at={43}><Big size={218} fillStyle={FOIL}>GREAT ADVICE</Big></Slam>
      <svg viewBox="0 0 960 60" style={{position: 'absolute', left: -10, top: 196, width: 1000, overflow: 'visible'}}><path d="M0 34C160 8 300 52 470 26S780 12 960 36" fill="none" stroke="#ff5a3c" strokeWidth="20" strokeLinecap="round" pathLength={1} strokeDasharray="1.02" strokeDashoffset={1.02 * (1 - strike)} opacity={strike > 0 ? 1 : 0} /></svg>
    </div>
    <div style={{position: 'absolute', top: 440, left: 64}}>
      {f >= F(46) && <><Words at={46.5} text="he never follows" size={112} /><Slam at={48}><Big size={300}>HIMSELF,</Big></Slam></>}
    </div>
  </AbsoluteFill>;
};
const Stories: React.FC = () => <>
  <During b={50} e={56} top={205}>
    <Words at={50} text="and has enough" size={108} />
    <Slam at={51}><Big size={350} fillStyle={FOIL}>STORIES</Big></Slam>
    <Words at={52.5} text="to make his parents question" size={98} style={{marginTop: 6}} />
  </During>
  <Alive />
</>;
const Alive: React.FC = () => {
  const f = useCurrentFrame(), d = prog(f, F(56), F(59.5), Easing.linear);
  const beat = Math.max(...[57, 58, 59].map((b) => (f >= F(b) ? Math.exp(-(f - F(b)) / 5) : 0)));
  return <During b={56} e={60} top={205}>
    <Words at={56} text="how he’s" size={118} />
    <div style={{transform: `scale(${1 + beat * 0.035})`, transformOrigin: 'left center'}}><Slam at={57}><Big size={226} fillStyle={FOIL}>STILL ALIVE…</Big></Slam></div>
    <svg viewBox="0 0 1080 200" style={{position: 'absolute', left: 0, top: 540, width: 1080, filter: 'drop-shadow(0 0 12px rgba(120,255,190,.95)) drop-shadow(0 2px 3px rgba(0,20,20,.7))'}}>
      <path d="M0 110H200l22-26 22 26h30l14 20 26-124 28 180 18-76h150l22-26 22 26h30l14 20 26-124 28 180 18-76h150l22-26 22 26H1080" fill="none" stroke="#9dffd0" strokeWidth="8" strokeLinejoin="round" pathLength={1} strokeDasharray="1.01" strokeDashoffset={1.01 * (1 - d)} />
    </svg>
  </During>;
};

const Freeze: React.FC = () => {
  const f = useCurrentFrame(); if (f < F(FREEZE)) return null;
  const t = (f - F(FREEZE)) / (F(END) - F(FREEZE)), k = prog(f, F(60), F(60) + 14);
  const glint = 0.6 + 0.4 * Math.sin(f / 4);
  return <AbsoluteFill style={{background: c.navy, overflow: 'hidden'}}>
    <Img src={staticFile('freeze.png')} style={{position: 'absolute', width: 1080, height: 1920, filter: `grayscale(${k}) brightness(${lerp(1, 0.42, k)}) blur(${k * 9}px)`, transform: `scale(${lerp(1, 1.12, k)})`}} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#16305e,#0a1628 75%)', opacity: 0.78 * k}} />
    <div style={{position: 'absolute', left: 540 - 1500, top: 1150 - 1500, width: 3000, height: 3000, opacity: 0.32 * k, transform: `rotate(${t * 14}deg)`, background: 'repeating-conic-gradient(rgba(232,198,106,.5) 0deg 5deg,transparent 5deg 15deg)', maskImage: 'radial-gradient(circle,#000 15%,transparent 62%)', WebkitMaskImage: 'radial-gradient(circle,#000 15%,transparent 62%)'}} />
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 150, transform: `scale(${lerp(1, 1.03, t)})`}}>
      <Slam at={60} origin="center"><Big size={236}>I’M THAT</Big></Slam>
      <Slam at={61} origin="center" from={2.4} style={{marginTop: -14}}><Big size={455} fillStyle={FOIL}>SON.</Big></Slam>
    </AbsoluteFill>
    <Img src={staticFile('freeze-cut.png')} style={{position: 'absolute', width: 1080, height: 1920, transformOrigin: '50% 100%', transform: `scale(${lerp(1, 1.05, prog(f, F(60), F(68), Easing.out(Easing.cubic)))})`, filter: `drop-shadow(0 0 ${k * 5}px rgba(255,240,200,.9)) drop-shadow(0 0 60px rgba(0,0,0,.55)) contrast(1.06) saturate(1.1)`}} />
    <div style={{position: 'absolute', left: 310 - 260, top: 1040 - 260, width: 520, height: 520, mixBlendMode: 'screen', opacity: glint * 0.7 * k, background: 'radial-gradient(circle,rgba(170,235,255,.9),rgba(80,170,255,.25) 22%,transparent 60%)'}} />
  </AbsoluteFill>;
};

const End: React.FC = () => {
  const f = useCurrentFrame(); if (f < F(END)) return null;
  const t = (f - F(END)) / (F(TOTAL) - F(END)), o = prog(f, F(END), F(END) + 9, Easing.linear);
  return <AbsoluteFill style={{opacity: o, background: c.navy}}>
    <Img src={staticFile('photo.jpg')} style={{position: 'absolute', width: 1080, height: 1920, transform: `scale(${lerp(1.18, 1.1, t)})`, filter: 'blur(7px) brightness(.75)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg,rgba(10,22,40,.7),rgba(10,22,40,.5) 45%,rgba(10,22,40,.94))'}} />
    <AbsoluteFill style={{alignItems: 'center', textAlign: 'center', paddingTop: 400}}>
      <Words at={68.5} text="Every family has one." size={104} />
      <Slam at={70} origin="center" style={{marginTop: 26}}><Big size={248} fillStyle={FOIL}>TAG YOURS.</Big></Slam>
      <div style={{width: 520 * prog(f, F(71), F(72)), height: 4, background: c.gold, margin: '56px 0 50px'}} />
      <Slam at={72} origin="center" from={1.15}>
        <div style={{fontFamily: c.stamp, fontSize: 120, letterSpacing: '0.24em', paddingLeft: '0.24em', lineHeight: 1, color: c.goldBright}}>EPIVAIL</div>
        <div style={{fontFamily: c.ui, fontWeight: 700, fontSize: 54, color: '#fff', marginTop: 22}}>Charles Harrison</div>
        <div style={{fontFamily: c.ui, fontWeight: 600, fontSize: 38, color: c.cream, marginTop: 10}}>Mountain Area Leader Epique Colorado</div>
      </Slam>
    </AbsoluteFill>
  </AbsoluteFill>;
};

/* ---------- footage ---------- */
type Shot = {b: number; e: number; src: string; from: number; z: [number, number]};
const SHOTS: Shot[] = [
  {b: 10, e: 26, src: 'lift', from: 0.1, z: [1.02, 1.09]},
  {b: 26, e: 32, src: 'prey', from: 0, z: [1.02, 1.07]},
  {b: 32, e: 42, src: 'ridge', from: 0.05, z: [1.07, 1.02]},
  {b: 42, e: 60, src: 'selfie', from: 0.07, z: [1, 1]},
];
const Clip: React.FC<{s: Shot}> = ({s}) => {
  const f = useCurrentFrame(), len = F(s.e) - F(s.b);
  return <AbsoluteFill style={{opacity: prog(f, 0, 6, Easing.linear)}}>
    <OffthreadVideo muted src={staticFile(`${s.src}.mp4`)} trimBefore={Math.round(s.from * FPS)} style={{width: 1080, height: 1920, objectFit: 'cover', transform: `scale(${lerp(s.z[0], s.z[1], f / len)})`}} />
  </AbsoluteFill>;
};

const SFX: [number, string, number][] = [
  [0, 'swoosh-slow', 0.25], [2, 'bass-hit-short', 0.6], [2.5, 'hit-blow', 0.35], [3, 'impact-cine-big', 0.38],
  [6.5, 'hit-blow', 0.4], [7, 'hit-blow', 0.4], [7.5, 'bass-hit-short', 0.5],
  [10, 'impact-movie-epic', 0.4], [12, 'air-whoosh-powerful', 0.5], [13, 'gravel-fall-hit', 0.45],
  [14, 'marker-pen-line', 0.5], [15, 'riser-cine', 0.22], [16.5, 'gear-lock-metallic', 0.55],
  [20, 'hit-blow', 0.45], [21, 'bass-hit-short', 0.55], [22, 'stomp-apocalyptic', 0.4],
  [26, 'ui-tone-quick', 0.0], [27.5, 'bass-hit-short', 0.5], [28, 'hit-blow', 0.4],
  [33, 'heartbeat-single', 0.9], [34, 'heartbeat-single', 0.9], [35, 'heartbeat-single', 0.7],
  [38.5, 'hit-blow', 0.35], [40, 'stomp-apocalyptic', 0.45],
  [43, 'sparkle-touch', 0.45], [46.3, 'marker-pen-line', 0.8], [48, 'bass-hit-short', 0.5],
  [51, 'paper-page-turn-big', 0.8], [57, 'heartbeat-single', 1], [58, 'heartbeat-single', 1], [59, 'heartbeat-single', 1],
  [60, 'camera-shutter-hard', 0.8], [60, 'bass-hit-short', 0.5], [61, 'impact-cine-big', 0.5],
  [67.8, 'transition-soft', 0.5], [70, 'bass-hit-short', 0.5], [72, 'sparkle-touch', 0.4],
];
const SHAKES = [10, 22, 61];

const Reel: React.FC = () => {
  const f = useCurrentFrame();
  let x = 0, y = 0;
  for (const b of SHAKES) { const d = f - F(b); if (d >= 0 && d < 10) { const a = 16 * Math.exp(-d / 3.2); x = Math.sin(d * 2.6) * a; y = Math.cos(d * 3.1) * a; } }
  const flash = f >= F(60) ? interpolate(f, [F(60), F(60) + 9], [0.85, 0], clamp) : 0;
  const total = F(TOTAL);
  const mv = (fr: number) => interpolate(fr, [0, 2, total - 40, total - 2], [0, 0.85, 0.85, 0], clamp) * (fr > F(56) && fr < F(60) ? 0.55 : 1);
  return <AbsoluteFill style={{background: c.navy, overflow: 'hidden'}}>
    <Audio src={staticFile('music.mp3')} trimBefore={Math.round(1.486 * FPS)} volume={mv} />
    <Sequence from={F(26)} durationInFrames={F(27.5) - F(26)}><Audio src={staticFile('sfx/bleep.wav')} volume={0.3} /></Sequence>
    {SFX.filter((s) => s[2] > 0).map(([b, src, v], i) => <Sequence key={i} from={F(b)} durationInFrames={120}><Audio src={staticFile(`sfx/${src}.mp3`)} volume={v} /></Sequence>)}
    <AbsoluteFill style={{transform: `translate(${x}px,${y}px) scale(${x || y ? 1.02 : 1})`}}>
      <Sequence durationInFrames={F(10) + 8}><PhotoScene /></Sequence>
      {SHOTS.map((s) => <Sequence key={s.src} from={F(s.b)} durationInFrames={F(s.e) - F(s.b) + (s.src === 'selfie' ? 0 : 4)}><Clip s={s} /></Sequence>)}
      {f >= F(10) && f < F(60) && <AbsoluteFill style={{background: 'linear-gradient(180deg,rgba(8,18,38,.6) 0%,rgba(8,18,38,.34) 38%,rgba(8,18,38,0) 62%)'}} />}
      <Embers b={10} e={14} />
      <Burned /><Rebuilt /><HardWay /><Swears /><Loves /><Twice /><Advice /><Stories />
      <Freeze /><End />
    </AbsoluteFill>
    <AbsoluteFill style={{background: '#fff', opacity: flash}} />
    {f < F(END) && <>
      <div style={{position: 'absolute', top: 92, left: 64, display: 'flex', alignItems: 'center', gap: 12, fontFamily: c.ui, fontWeight: 700, fontSize: 30, color: c.cream, textShadow: '0 2px 10px rgba(0,0,0,.7)'}}>
        <svg width="24" height="32" viewBox="0 0 24 32"><path d="M12 0C5.4 0 0 5.2 0 11.7 0 20.5 12 32 12 32s12-11.5 12-20.3C24 5.2 18.6 0 12 0zm0 16a4.5 4.5 0 110-9 4.5 4.5 0 010 9z" fill={c.goldBright} /></svg>Beaver Creek, CO</div>
      <div style={{position: 'absolute', top: 86, right: 60, fontFamily: c.stamp, fontSize: 46, letterSpacing: '0.2em', color: c.goldBright, textShadow: '0 2px 10px rgba(0,0,0,.7)'}}>EPIVAIL</div>
    </>}
    <div style={{position: 'absolute', bottom: 0, left: 0, height: 10, width: `${(f / total) * 100}%`, background: 'linear-gradient(90deg,#8a6f2e,#e8c66a)'}} />
  </AbsoluteFill>;
};
export const ThatSon = () => <Composition id="ThatSon" component={Reel} durationInFrames={F(TOTAL)} fps={FPS} width={1080} height={1920} />;
