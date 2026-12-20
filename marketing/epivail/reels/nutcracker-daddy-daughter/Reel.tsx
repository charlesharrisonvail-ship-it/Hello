import React from 'react';
import {
  AbsoluteFill, Audio, Composition, Easing, Img, Sequence, interpolate, random, registerRoot,
  spring, staticFile, useCurrentFrame,
} from 'remotion';
import beats from './beats.json';

// Brand fonts from @fontsource woff2 (Google Fonts do not load in the cloud renderer)
const fontCss = `
@font-face{font-family:'Bebas Neue';src:url(${staticFile('bebas-neue-latin-400-normal.woff2')}) format('woff2');font-weight:400;}
@font-face{font-family:'Cormorant Garamond';font-style:italic;font-weight:700;src:url(${staticFile('cormorant-garamond-latin-700-italic.woff2')}) format('woff2');}
@font-face{font-family:'DM Sans';font-weight:700;src:url(${staticFile('dm-sans-latin-700-normal.woff2')}) format('woff2');}`;
const displayI = 'Cormorant Garamond', ui = 'DM Sans', stamp = 'Bebas Neue';
const c = {navy: '#0a1628', navyMid: '#0f1f3d', navyLight: '#172847', gold: '#c9a84c', goldBright: '#e8c66a', cream: '#f5f0e8', red: '#7a1424'};

const FPS = 30;
const MUSIC_OFFSET = 3.367; // track's beat 4; the drop lands on reel beat 16
const B = (n: number) => {
  const i = Math.floor(n), f = n - i;
  const a = (beats as number[])[i] ?? i * 0.418, b = (beats as number[])[i + 1] ?? (i + 1) * 0.418;
  return a + (b - a) * f;
};
const F = (n: number) => Math.round(B(n) * FPS);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const DROP = 16, END_BEAT = 56, TOTAL_BEAT = 72;

type Shot = {b: number; e: number; src: string; push?: 'in' | 'out' | 'punch'; pos?: string; zoom?: number; print?: boolean; wide?: boolean};
const SHOTS: Shot[] = [
  {b: 0, e: 8, src: 'hug', push: 'in', pos: '50% 38%'},
  {b: 8, e: 16, src: 'pup', print: true},
  {b: 16, e: 24, src: 'selfie', wide: true},
  {b: 24, e: 32, src: 'balcony', push: 'out', pos: '40% 50%'},
  {b: 32, e: 40, src: 'program', push: 'in', pos: '50% 62%'},
  // one-beat punch run of details
  {b: 40, e: 41, src: 'balcony', push: 'punch', pos: '22% 58%', zoom: 1.9},
  {b: 41, e: 42, src: 'balcony', push: 'punch', pos: '68% 50%', zoom: 2.2},
  {b: 42, e: 43, src: 'program', push: 'punch', pos: '48% 85%', zoom: 1.7},
  {b: 43, e: 44, src: 'hug', push: 'punch', pos: '82% 45%', zoom: 1.8},
  {b: 44, e: 45, src: 'program', push: 'punch', pos: '50% 66%', zoom: 1.9},
  {b: 45, e: 46, src: 'selfie', push: 'punch', pos: '30% 30%', zoom: 1.3},
  {b: 46, e: 47, src: 'balcony', push: 'punch', pos: '30% 40%', zoom: 2.0},
  {b: 47, e: 48, src: 'hug', push: 'punch', pos: '50% 34%', zoom: 1.7},
  {b: 48, e: 56, src: 'hug', push: 'out', pos: '50% 45%'},
];

const ShotView: React.FC<{s: Shot; i: number}> = ({s, i}) => {
  const frame = useCurrentFrame();
  const len = F(s.e) - F(s.b);
  const t = frame / Math.max(1, len);
  const z = s.zoom ?? 1;
  if (s.print) {
    const p = spring({frame, fps: FPS, config: {damping: 16, stiffness: 180}});
    const rot = interpolate(p, [0, 1], [-10, -2.5]);
    const sc = interpolate(p, [0, 1], [1.3, 1]) * interpolate(t, [0, 1], [1, 1.05]);
    return (
      <AbsoluteFill style={{background: `radial-gradient(90% 60% at 50% 45%, ${c.navyLight}, ${c.navy})`, justifyContent: 'center', alignItems: 'center'}}>
        <div style={{transform: `rotate(${rot}deg) scale(${sc})`, background: '#fbf8f1', padding: '20px 20px 84px', boxShadow: '0 30px 80px rgba(0,0,0,0.6)', marginTop: 120}}>
          <Img src={staticFile(`${s.src}.jpg`)} style={{width: 600, height: 1180, objectFit: 'cover', objectPosition: '50% 40%', display: 'block'}} />
        </div>
      </AbsoluteFill>
    );
  }
  if (s.wide) {
    // landscape selfie: blurred fill behind, full frame slammed in front
    const p = spring({frame, fps: FPS, config: {damping: 12, stiffness: 200, mass: 0.8}});
    const sc = interpolate(p, [0, 1], [1.6, 1]) * interpolate(t, [0, 1], [1, 1.08]);
    return (
      <AbsoluteFill>
        <Img src={staticFile(`${s.src}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(40px) brightness(0.55)', transform: 'scale(1.2)'}} />
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', paddingBottom: 160}}>
          <div style={{transform: `scale(${sc})`, boxShadow: '0 30px 90px rgba(0,0,0,0.7)', border: `6px solid ${c.gold}`}}>
            <Img src={staticFile(`${s.src}.jpg`)} style={{width: 940, height: 705, objectFit: 'cover', display: 'block'}} />
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }
  let scale = 1;
  if (s.push === 'in') scale = interpolate(t, [0, 1], [1.04, 1.16]);
  if (s.push === 'out') scale = interpolate(t, [0, 1], [1.18, 1.04]);
  if (s.push === 'punch') scale = interpolate(frame, [0, 6], [1.25, 1.06], {...clamp, easing: Easing.out(Easing.cubic)});
  return (
    <AbsoluteFill style={{transform: `scale(${scale * z})`, transformOrigin: s.pos ?? '50% 50%'}}>
      <Img src={staticFile(`${s.src}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: s.pos ?? '50% 50%', filter: 'saturate(1.08) contrast(1.04)'}} />
    </AbsoluteFill>
  );
};

const WHIPS = [8, 24, 32, 48];
const useWhip = () => {
  const frame = useCurrentFrame();
  for (const b of WHIPS) {
    const d = frame - F(b);
    if (d >= -3 && d < 4) {
      const k = 1 - Math.abs(d + 0.5) / 4;
      return {blur: k * 22, x: (d < 0 ? -1 : 1) * k * 90};
    }
  }
  return {blur: 0, x: 0};
};

// Falling snow, all evening long
const Snow: React.FC<{n?: number; opacity?: number}> = ({n = 70, opacity = 0.85}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{pointerEvents: 'none', opacity}}>
      {Array.from({length: n}).map((_, i) => {
        const size = 4 + random(`s${i}`) * 10;
        const speed = 1.2 + random(`v${i}`) * 2.6;
        const x0 = random(`x${i}`) * 1080;
        const y = ((random(`y${i}`) * 2100 + frame * speed * (size / 8)) % 2100) - 90;
        const x = x0 + Math.sin(frame / (22 + random(`w${i}`) * 30) + i) * 26;
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: size, height: size, borderRadius: '50%', background: '#fff', opacity: 0.35 + random(`o${i}`) * 0.55, filter: size > 10 ? 'blur(2px)' : undefined}} />;
      })}
    </AbsoluteFill>
  );
};

const Pop: React.FC<{at: number; children: React.ReactNode; style?: React.CSSProperties; dy?: number}> = ({at, children, style, dy = 50}) => {
  const frame = useCurrentFrame();
  const p = spring({frame: frame - F(at), fps: FPS, config: {damping: 200, stiffness: 320}});
  if (frame < F(at)) return null;
  return <div style={{opacity: p, transform: `translateY(${(1 - p) * dy}px)`, ...style}}>{children}</div>;
};
const Slam: React.FC<{at: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at, children, style}) => {
  const frame = useCurrentFrame();
  const p = spring({frame: frame - F(at), fps: FPS, config: {damping: 13, stiffness: 230, mass: 0.7}});
  if (frame < F(at)) return null;
  return <div style={{transform: `scale(${interpolate(p, [0, 1], [2, 1])})`, opacity: Math.min(1, p * 3), ...style}}>{children}</div>;
};
// script that writes itself on, left to right
const Reveal: React.FC<{at: number; beats?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at, beats: nb = 2, children, style}) => {
  const frame = useCurrentFrame();
  if (frame < F(at)) return null;
  const p = interpolate(frame, [F(at), F(at + nb)], [0, 100], {...clamp, easing: Easing.inOut(Easing.cubic)});
  return <div style={{clipPath: `inset(-20% ${100 - p}% -20% -5%)`, ...style}}>{children}</div>;
};

const shadow = '0 4px 24px rgba(0,0,0,0.7), 0 2px 4px rgba(0,0,0,0.55)';
const Kicker: React.FC<{children: React.ReactNode; color?: string; size?: number}> = ({children, color = c.goldBright, size = 50}) => (
  <div style={{fontFamily: stamp, fontSize: size, letterSpacing: '0.2em', color, textShadow: shadow}}>{children}</div>
);
const Big: React.FC<{children: React.ReactNode; size?: number; color?: string}> = ({children, size = 150, color = c.cream}) => (
  <div style={{fontFamily: stamp, fontSize: size, lineHeight: 0.92, color, textShadow: shadow, letterSpacing: '0.02em'}}>{children}</div>
);
const Script: React.FC<{children: React.ReactNode; size?: number; color?: string}> = ({children, size = 96, color = c.cream}) => (
  <div style={{fontFamily: displayI, fontStyle: 'italic', fontWeight: 700, fontSize: size, lineHeight: 1.02, color, textShadow: shadow}}>{children}</div>
);
const Rule: React.FC<{at: number; w?: number}> = ({at, w = 360}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [F(at), F(at + 1.5)], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  return <div style={{height: 4, width: w * p, background: `linear-gradient(90deg, transparent, ${c.goldBright}, transparent)`, margin: '18px auto'}} />;
};
const During: React.FC<{b: number; e: number; children: React.ReactNode; style?: React.CSSProperties}> = ({b, e, children, style}) => {
  const frame = useCurrentFrame();
  if (frame < F(b) || frame >= F(e)) return null;
  const out = interpolate(frame, [F(e) - 4, F(e)], [1, 0], clamp);
  return <AbsoluteFill style={{opacity: out, ...style}}>{children}</AbsoluteFill>;
};

const Titles: React.FC = () => (
  <>
    <During b={0} e={8} style={{alignItems: 'center', paddingTop: 290, textAlign: 'center'}}>
      <Pop at={0.5}><Kicker>DECEMBER · BEAVER CREEK</Kicker></Pop>
      <Reveal at={2} beats={2.5}><Script size={150}>daddy–daughter</Script></Reveal>
      <Slam at={4.5}><Big size={200} color={c.goldBright}>DATE NIGHT</Big></Slam>
    </During>
    <During b={8} e={16} style={{alignItems: 'center', paddingTop: 230, textAlign: 'center'}}>
      <Pop at={8.5}><Kicker>DRESSED UP & READY</Kicker></Pop>
      <Pop at={12} style={{position: 'absolute', bottom: 330}}><Script size={76}>(the pup had to stay home)</Script></Pop>
    </During>
    <During b={16} e={24} style={{alignItems: 'center', textAlign: 'center'}}>
      <div style={{position: 'absolute', top: 300, width: '100%'}}>
        <Pop at={16.5}><Kicker>TONIGHT'S STAGE</Kicker></Pop>
      </div>
      <div style={{position: 'absolute', top: 1290, width: '100%'}}>
        <Reveal at={18} beats={2}><Script size={120}>the Vilar.</Script></Reveal>
        <Pop at={20}><Kicker color={c.cream} size={40}>BEAVER CREEK, COLORADO</Kicker></Pop>
      </div>
    </During>
    <During b={24} e={32} style={{justifyContent: 'flex-end', paddingBottom: 470, alignItems: 'center', textAlign: 'center'}}>
      <Pop at={24.5}><Kicker>BALCONY SEATS</Kicker></Pop>
      <Reveal at={25.5} beats={2}><Script size={112}>best view in the house.</Script></Reveal>
    </During>
    <During b={32} e={40} style={{alignItems: 'center', paddingTop: 250, textAlign: 'center'}}>
      <Pop at={32.3}><Kicker>THE MAIN EVENT</Kicker></Pop>
      <Rule at={33} />
      <Slam at={34}><Big size={160}>THE NUTCRACKER</Big></Slam>
    </During>
    <During b={40} e={48} style={{justifyContent: 'center', alignItems: 'center', textAlign: 'center'}}>
      <Slam at={40}><Big size={150}>SNOWFLAKES.</Big></Slam>
      <Slam at={42}><Big size={150} color={c.goldBright}>SUGAR PLUMS.</Big></Slam>
      <Slam at={44}><Big size={150}>& MY FAVORITE</Big></Slam>
      <Slam at={45}><Big size={190} color={c.goldBright}>DATE.</Big></Slam>
    </During>
    <During b={48} e={56} style={{alignItems: 'center', paddingTop: 280, textAlign: 'center'}}>
      <Reveal at={48.5} beats={2.5}><Script size={104}>they grow up fast —</Script></Reveal>
      <Slam at={52}><Big size={170} color={c.goldBright}>MAKE THE</Big></Slam>
      <Slam at={53}><Big size={170}>MEMORIES.</Big></Slam>
    </During>
  </>
);

const End: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin((frame - F(END_BEAT)) / 5) * 0.025;
  const p = spring({frame: frame - F(END_BEAT), fps: FPS, config: {damping: 15, stiffness: 160}});
  return (
    <AbsoluteFill style={{background: `radial-gradient(100% 70% at 50% 35%, #1d2f52, ${c.navyMid} 50%, ${c.navy})`, alignItems: 'center', textAlign: 'center', padding: '200px 70px 0'}}>
      <div style={{transform: `rotate(${interpolate(p, [0, 1], [8, -3])}deg) scale(${interpolate(p, [0, 1], [1.3, 1])})`, opacity: Math.min(1, p * 2), background: '#fbf8f1', padding: '16px 16px 60px', boxShadow: '0 24px 60px rgba(0,0,0,0.6)'}}>
        <Img src={staticFile('hug.jpg')} style={{width: 420, height: 470, objectFit: 'cover', objectPosition: '50% 38%', display: 'block'}} />
      </div>
      <Pop at={END_BEAT + 1.5} style={{marginTop: 50}}><Kicker size={42}>THE NUTCRACKER · VILAR PAC</Kicker></Pop>
      <Slam at={END_BEAT + 2.5}><Big size={170} color={c.goldBright}>MERRY CHRISTMAS</Big></Slam>
      <Reveal at={END_BEAT + 3.5} beats={2}><Script size={78}>from our family to yours, y'all.</Script></Reveal>
      <Pop at={END_BEAT + 6} style={{marginTop: 46}}>
        <div style={{transform: `scale(${pulse})`, background: c.gold, color: c.navy, fontFamily: stamp, fontSize: 48, letterSpacing: '0.12em', padding: '12px 38px', borderRadius: 999}}>
          WHAT'S YOUR FAMILY TRADITION? ↓
        </div>
      </Pop>
      <Pop at={END_BEAT + 7.5} style={{marginTop: 50}}>
        <div style={{fontFamily: stamp, fontSize: 60, letterSpacing: '0.25em', color: c.goldBright}}>EPIVAIL</div>
        <div style={{fontFamily: ui, fontSize: 30, color: c.cream, marginTop: 6}}>Charles Harrison, Epique Area/Growth Leader</div>
      </Pop>
    </AbsoluteFill>
  );
};

const Chrome: React.FC = () => {
  const frame = useCurrentFrame();
  const total = F(TOTAL_BEAT);
  const pin = frame >= F(DROP) && frame < F(END_BEAT);
  const pinIn = interpolate(frame, [F(DROP), F(DROP) + 8], [0, 1], clamp);
  return (
    <>
      {pin && (
        <div style={{position: 'absolute', top: 76, left: 60, opacity: pinIn, display: 'flex', alignItems: 'center', gap: 12, fontFamily: ui, fontSize: 30, color: c.cream, textShadow: shadow}}>
          <svg width="26" height="34" viewBox="0 0 24 32"><path d="M12 0C5.4 0 0 5.2 0 11.7 0 20.5 12 32 12 32s12-11.5 12-20.3C24 5.2 18.6 0 12 0zm0 16a4.5 4.5 0 110-9 4.5 4.5 0 010 9z" fill={c.goldBright} /></svg>
          Vilar PAC · Beaver Creek, CO
        </div>
      )}
      <div style={{position: 'absolute', top: 70, right: 60, fontFamily: stamp, fontSize: 46, letterSpacing: '0.2em', color: c.gold, textShadow: shadow}}>EPIVAIL</div>
      <div style={{position: 'absolute', bottom: 0, left: 0, height: 10, width: `${(frame / total) * 100}%`, background: `linear-gradient(90deg, #8a6f2e, ${c.goldBright})`}} />
    </>
  );
};

const SFX: {b: number; src: string; vol: number}[] = [
  {b: 1.8, src: 'sparkle-wand', vol: 0.35},
  {b: 4.5, src: 'bass-hit-short', vol: 0.45},
  ...WHIPS.map((b) => ({b: b - 0.4, src: 'swoosh-quick', vol: 0.4})),
  {b: 8, src: 'camera-shutter-hard', vol: 0.5},
  {b: DROP - 0.5, src: 'air-whoosh-powerful', vol: 0.3},
  {b: DROP, src: 'impact-cine-big', vol: 0.4},
  {b: 18, src: 'shimmer-sparkle-sweep', vol: 0.3},
  {b: 34, src: 'bass-hit-short', vol: 0.5},
  {b: 40, src: 'bass-hit-short', vol: 0.4},
  {b: 42, src: 'bass-hit-short', vol: 0.4},
  {b: 45, src: 'impact-cine-big', vol: 0.35},
  {b: 52, src: 'bass-hit-short', vol: 0.45},
  {b: END_BEAT - 0.4, src: 'light-sweep-magic', vol: 0.35},
  {b: END_BEAT + 2.5, src: 'bass-hit-short', vol: 0.4},
  {b: END_BEAT + 6, src: 'sparkle-touch', vol: 0.4},
];

export const Reel: React.FC = () => {
  const frame = useCurrentFrame();
  const w = useWhip();
  const flash = (at: number, k = 0.65) => (frame >= F(at) ? interpolate(frame, [F(at), F(at) + 6], [k, 0], clamp) : 0);
  const total = F(TOTAL_BEAT);
  const musicVol = (fr: number) => interpolate(fr, [0, 3, total - 36, total], [0, 0.9, 0.9, 0], clamp);
  return (
    <AbsoluteFill style={{background: c.navy, overflow: 'hidden'}}>
      <style>{fontCss}</style>
      <Audio src={staticFile('music.mp3')} startFrom={Math.round(MUSIC_OFFSET * FPS)} volume={musicVol} />
      {SFX.map((s, i) => (
        <Sequence key={i} from={Math.max(0, F(s.b))} durationInFrames={90}>
          <Audio src={staticFile(`sfx/${s.src}.mp3`)} volume={s.vol} />
        </Sequence>
      ))}
      <AbsoluteFill style={{transform: `translateX(${w.x}px)`, filter: w.blur > 0.5 ? `blur(${w.blur}px)` : undefined}}>
        {SHOTS.map((s, i) => (
          <Sequence key={i} from={F(s.b)} durationInFrames={F(s.e) - F(s.b)}><ShotView s={s} i={i} /></Sequence>
        ))}
        {/* warm holiday grade + vignette */}
        <AbsoluteFill style={{background: 'radial-gradient(120% 80% at 50% 50%, rgba(255,180,90,0.06), rgba(10,22,40,0) 50%, rgba(10,22,40,0.45) 100%)', mixBlendMode: 'multiply'}} />
        <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,22,40,0.6) 0%, rgba(10,22,40,0) 24%, rgba(10,22,40,0) 66%, rgba(10,22,40,0.6) 100%)'}} />
        <Snow n={frame < F(END_BEAT) ? 60 : 90} opacity={frame < F(END_BEAT) ? 0.7 : 0.9} />
        <Titles />
        <During b={END_BEAT} e={TOTAL_BEAT + 2}><End /><Snow n={50} opacity={0.6} /></During>
      </AbsoluteFill>
      <AbsoluteFill style={{background: '#fff', opacity: flash(DROP) + flash(40, 0.35) + flash(END_BEAT, 0.4)}} />
      <Chrome />
    </AbsoluteFill>
  );
};

registerRoot(() => (
  <Composition id="Nutcracker" component={Reel} durationInFrames={F(TOTAL_BEAT)} fps={FPS} width={1080} height={1920} />
));
