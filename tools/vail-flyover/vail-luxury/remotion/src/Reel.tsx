import React from 'react';
import {
  AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig,
} from 'remotion';
import '@fontsource/bebas-neue/400.css';
import '@fontsource/cormorant-garamond/700.css';
import '@fontsource/cormorant-garamond/700-italic.css';
import '@fontsource/dm-sans/700.css';
import '@fontsource/dm-sans/900.css';
import {STOPS} from './prices';
import cams from './cams.json';
import zs from './stops_z.json';

const display = 'Cormorant Garamond';
const ui = 'DM Sans';
const stamp = 'Bebas Neue';
const c = {
  navy: '#0a1628', navyMid: '#0f1f3d', navyLight: '#172847', gold: '#c9a84c',
  goldBright: '#e8c66a', goldDim: '#8a6f2e', cream: '#f5f0e8', muted: '#7a8ba8',
};
export const FPS = 30;
export const TOTAL = 70;
const f = (s: number) => Math.round(s * FPS);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const out3 = Easing.out(Easing.cubic);

// Shot windows (seconds) — must match SHOTS in vf/scene.html.
const SHOT: [number, number][] = [[7, 13.5], [15, 21.5], [23, 29.5], [31, 37.5], [39.5, 46], [50, 57]];
const T = {title: 0.15, homes: 1.1, sky: 1.9, sub: 2.6, ladder: 59.6, end: 64.6};
const priceAt = (i: number) => SHOT[i][0] + 1.6;

const fmt = (v: number) => '$' + Math.round(v).toLocaleString('en-US');
const short = (v: number) => (v >= 1e6 ? `$${(v / 1e6).toFixed(v >= 1e7 ? 1 : 2).replace(/\.?0+$/, '')}M` : fmt(v));

// ── camera: project a scene point (e, n, h) with this frame's view-projection matrix ──
const CAM = cams as Record<string, number[]>;
const project = (frame: number, e: number, n: number, h: number) => {
  const m = CAM[String(Math.min(frame, f(TOTAL) - 1))];
  if (!m) return null;
  const x = e, y = h, z = -n;
  const cx = m[0] * x + m[4] * y + m[8] * z + m[12];
  const cy = m[1] * x + m[5] * y + m[9] * z + m[13];
  const cw = m[3] * x + m[7] * y + m[11] * z + m[15];
  if (cw <= 0) return null;
  return {x: (cx / cw + 1) / 2 * 1080, y: (1 - cy / cw) / 2 * 1920};
};

// ── shakes: at most three ──
const SHAKES = [T.homes, priceAt(5), T.end + 0.45];
const useShake = () => {
  const frame = useCurrentFrame();
  let x = 0, y = 0;
  for (const s of SHAKES) {
    const d = frame - f(s);
    if (d >= 0 && d < 10) {
      const k = (1 - d / 10) * 12;
      x += Math.sin(d * 2.7) * k; y += Math.cos(d * 3.3) * k * 0.6;
    }
  }
  return `translate(${x}px, ${y}px)`;
};

const Slam: React.FC<{at: number; children: React.ReactNode; from?: number; style?: React.CSSProperties}> = ({at, children, from = 2.2, style}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < f(at)) return null;
  const p = spring({frame: frame - f(at), fps, config: {damping: 14, stiffness: 220, mass: 0.7}});
  return <div style={{transform: `scale(${interpolate(p, [0, 1], [from, 1])})`, opacity: Math.min(1, p * 3), ...style}}>{children}</div>;
};
const Pop: React.FC<{at: number; out?: number; children: React.ReactNode; dy?: number; style?: React.CSSProperties}> = ({at, out, children, dy = 50, style}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame: frame - f(at), fps, config: {damping: 200, stiffness: 300}});
  const o = out === undefined ? 1 : interpolate(frame, [f(out) - 8, f(out)], [1, 0], clamp);
  return <div style={{opacity: p * o, transform: `translateY(${(1 - p) * dy + (1 - o) * -30}px)`, ...style}}>{children}</div>;
};
const Stamp: React.FC<{children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties}> = ({children, size = 52, color = c.gold, style}) => (
  <div style={{fontFamily: stamp, fontSize: size, letterSpacing: '0.18em', color, textShadow: '0 3px 16px rgba(10,22,40,0.75)', ...style}}>{children}</div>
);
const Card: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <div style={{background: 'linear-gradient(160deg, rgba(23,40,71,0.92), rgba(10,22,40,0.94))', border: `2px solid ${c.goldDim}`, borderRadius: 26,
    boxShadow: '0 18px 50px rgba(0,0,0,0.45)', padding: '26px 44px', ...style}}>{children}</div>
);

// ── background plate: the rendered 3D flyover ──
const Plate: React.FC = () => {
  const frame = useCurrentFrame();
  return <Img src={staticFile(`fr/f${String(Math.min(frame, f(TOTAL) - 1)).padStart(5, '0')}.jpg`)} style={{width: 1080, height: 1920}} />;
};

// ── hook ──
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [f(5.6), f(6.4)], [1, 0], clamp);
  const flash = frame < f(T.homes) ? 0 : interpolate(frame, [f(T.homes), f(T.homes) + 5], [0.5, 0], clamp);
  if (o <= 0) return null;
  return (
    <AbsoluteFill style={{opacity: o}}>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,22,40,0.88) 0%, rgba(10,22,40,0.45) 30%, rgba(10,22,40,0) 52%)'}} />
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 250, textAlign: 'center'}}>
        <Pop at={T.title}><Stamp size={84} color={c.cream}>VAIL'S MOST EXPENSIVE</Stamp></Pop>
        <Slam at={T.homes} from={2.6}><div style={{fontFamily: stamp, fontSize: 330, lineHeight: 0.9, color: c.goldBright, letterSpacing: '0.04em', textShadow: '0 10px 40px rgba(0,0,0,0.55)'}}>HOMES</div></Slam>
        <Slam at={T.sky} from={1.6}><div style={{fontFamily: display, fontStyle: 'italic', fontWeight: 700, fontSize: 110, color: c.cream, marginTop: -10, textShadow: '0 4px 24px rgba(0,0,0,0.7)'}}>from the sky</div></Slam>
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 420}}>
        <Pop at={T.sub}><Card style={{padding: '18px 40px'}}><Stamp size={46} color={c.goldBright}>6 NEIGHBORHOODS · TOP RECORDED SALES</Stamp></Card></Pop>
      </AbsoluteFill>
      <AbsoluteFill style={{background: c.cream, opacity: flash}} />
    </AbsoluteFill>
  );
};

// ── one neighbourhood stop ──
const StopScene: React.FC<{i: number}> = ({i}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = STOPS[i];
  const [t0, t1] = SHOT[i];
  const a = t0 - 0.5, b = t1 + 0.6, pa = priceAt(i);
  if (frame < f(a) || frame >= f(b)) return null;
  const outK = interpolate(frame, [f(b) - 10, f(b)], [1, 0], clamp);
  const z = (zs as Record<string, number[]>)[s.key];
  const pin = project(frame, z[0], z[1], z[3] + 6);
  const pinP = spring({frame: frame - f(a + 0.35), fps, config: {damping: 11, stiffness: 180}});
  const badge = spring({frame: frame - f(a), fps, config: {damping: 13, stiffness: 240}});
  return (
    <AbsoluteFill style={{opacity: outK}}>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,22,40,0.7) 0%, rgba(10,22,40,0) 24%, rgba(10,22,40,0) 62%, rgba(10,22,40,0.65) 100%)'}} />
      {/* pin over the street */}
      {pin && pin.y > 380 && pin.y < 1500 && (
        <div style={{position: 'absolute', left: pin.x, top: pin.y, transform: `translate(-50%, -100%) scale(${pinP})`, transformOrigin: '50% 100%'}}>
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <div style={{width: 92, height: 92, borderRadius: 46, background: c.goldBright, border: `5px solid ${c.navy}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: stamp, fontSize: 66, color: c.navy, boxShadow: '0 8px 24px rgba(0,0,0,0.5)'}}>{i + 1}</div>
            <div style={{width: 6, height: 120, background: `linear-gradient(${c.goldBright}, rgba(232,198,106,0.2))`}} />
            <div style={{width: 26, height: 10, borderRadius: '50%', background: 'rgba(10,22,40,0.55)'}} />
          </div>
        </div>
      )}
      {/* top banner */}
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 235}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 28, transform: `translateY(${(1 - badge) * -40}px)`, opacity: badge,
          background: 'linear-gradient(160deg, rgba(23,40,71,0.9), rgba(10,22,40,0.92))', border: `2px solid ${c.goldDim}`, borderRadius: 30, padding: '18px 40px 18px 22px',
          boxShadow: '0 14px 40px rgba(0,0,0,0.4)'}}>
          <div style={{width: 118, height: 118, borderRadius: 59, border: `4px solid ${c.goldBright}`, background: 'rgba(10,22,40,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: stamp, fontSize: 84, color: c.goldBright}}>{i + 1}</div>
          <div>
            <div style={{fontFamily: stamp, fontSize: 92, lineHeight: 0.95, color: c.cream, letterSpacing: '0.04em', textShadow: '0 4px 22px rgba(10,22,40,0.85)'}}>{s.name.toUpperCase()}</div>
            <div style={{fontFamily: display, fontStyle: 'italic', fontWeight: 700, fontSize: 44, color: c.goldBright}}>{s.area} · about {s.ft.toLocaleString('en-US')} ft</div>
          </div>
        </div>
      </AbsoluteFill>
      {/* price card */}
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 430}}>
        <Pop at={pa - 0.35}>
          <Card style={{textAlign: 'center', minWidth: 700}}>
            <Stamp size={40} color={c.muted}>TOP RECORDED SALE</Stamp>
            {s.price ? (
              <div style={{fontFamily: display, fontWeight: 700, fontSize: 150, lineHeight: 1.0, color: c.goldBright}}>
                {frame < f(pa + 0.9)
                  ? <span style={{fontVariantNumeric: 'tabular-nums'}}>{short(interpolate(frame, [f(pa), f(pa + 0.9)], [s.price * 0.35, s.price], {...clamp, easing: out3}))}</span>
                  : <Slam at={pa + 0.9} from={1.3}>{short(s.price)}</Slam>}
              </div>
            ) : (
              <div style={{fontFamily: stamp, fontSize: 120, lineHeight: 1.05, color: c.gold, letterSpacing: '0.08em'}}>PRICE PENDING</div>
            )}
            <div style={{fontFamily: ui, fontWeight: 700, fontSize: 34, color: c.cream}}>{s.year ? `Closed ${s.year}` : 'Closed sale'}</div>
          </Card>
        </Pop>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ── finale: the ladder, then the end card ──
const Ladder: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < f(T.ladder) || frame >= f(T.end)) return null;
  const o = interpolate(frame, [f(T.end) - 10, f(T.end)], [1, 0], clamp);
  return (
    <AbsoluteFill style={{opacity: o}}>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,22,40,0.82) 0%, rgba(10,22,40,0.55) 55%, rgba(10,22,40,0.2) 100%)'}} />
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 250}}>
        <Pop at={T.ladder}><Stamp size={70} color={c.cream}>VAIL · TOP RECORDED SALES</Stamp></Pop>
        <div style={{marginTop: 40, width: 900}}>
          {STOPS.map((s, i) => (
            <Pop key={s.key} at={T.ladder + 0.35 + i * 0.22} dy={40}>
              <div style={{display: 'flex', alignItems: 'center', gap: 26, padding: '18px 30px', marginBottom: 16, borderRadius: 20,
                background: 'rgba(10,22,40,0.82)', border: `2px solid ${c.goldDim}`}}>
                <div style={{fontFamily: stamp, fontSize: 64, color: c.goldBright, width: 54, textAlign: 'center'}}>{i + 1}</div>
                <div style={{fontFamily: ui, fontWeight: 900, fontSize: 44, color: c.cream, flex: 1}}>{s.name}</div>
                <div style={{fontFamily: s.price ? display : stamp, fontWeight: 700, fontSize: s.price ? 66 : 46, color: s.price ? c.goldBright : c.gold, letterSpacing: s.price ? 0 : '0.08em'}}>
                  {s.price ? short(s.price) : 'PENDING'}
                </div>
              </div>
            </Pop>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const End: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < f(T.end)) return null;
  const bg = interpolate(frame, [f(T.end), f(T.end + 0.6)], [0, 1], clamp);
  const pulse = 1 + Math.sin((frame - f(T.end)) / 5) * 0.025;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: bg, background: 'linear-gradient(180deg, rgba(10,22,40,0.86) 0%, rgba(10,22,40,0.62) 50%, rgba(10,22,40,0.86) 100%)'}} />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: 70}}>
        <Pop at={T.end + 0.1}><div style={{fontFamily: display, fontWeight: 700, fontSize: 120, color: c.cream}}>Vail, Colorado.</div></Pop>
        <Pop at={T.end + 0.3}><div style={{fontFamily: display, fontStyle: 'italic', fontWeight: 700, fontSize: 62, color: c.goldBright, marginTop: 6}}>Which street would you pick?</div></Pop>
        <Slam at={T.end + 0.45} from={1.6}><div style={{fontFamily: display, fontWeight: 700, fontSize: 190, color: c.goldBright, lineHeight: 1.05, marginTop: 40}}>EpiVail</div></Slam>
        <Pop at={T.end + 0.8}><div style={{fontFamily: ui, fontWeight: 700, fontSize: 40, color: c.cream, marginTop: 10}}>Charles Harrison, Epique Area/Growth Leader</div></Pop>
        <Pop at={T.end + 1.0} style={{marginTop: 46}}>
          <div style={{transform: `scale(${pulse})`, background: c.gold, color: c.navy, fontFamily: stamp, fontSize: 56, letterSpacing: '0.12em', padding: '14px 40px', borderRadius: 999}}>
            COMMENT BELOW &amp; FOLLOW
          </div>
        </Pop>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Name pill throughout (Charles, 2026-12-07 wording) and the corner mark.
const Chrome: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const p = spring({frame: frame - f(0.6), fps, config: {damping: 200}});
  return (
    <>
      <div style={{position: 'absolute', top: 92, right: 60, fontFamily: stamp, fontSize: 48, letterSpacing: '0.2em', color: c.gold, textShadow: '0 2px 12px rgba(0,0,0,0.6)'}}>EPIVAIL</div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 300, display: 'flex', justifyContent: 'center', opacity: p}}>
        <div style={{background: 'rgba(10,22,40,0.85)', border: `2px solid ${c.gold}`, borderRadius: 999, padding: '12px 34px',
          fontFamily: ui, fontWeight: 700, fontSize: 34, color: c.cream}}>Charles Harrison - Epique Colorado - Area Leader</div>
      </div>
      <div style={{position: 'absolute', bottom: 0, left: 0, height: 12, width: `${(frame / durationInFrames) * 100}%`, background: `linear-gradient(90deg, ${c.goldDim}, ${c.goldBright})`}} />
    </>
  );
};

// ── sound: every visual event has its cue ──
const SFX: {at: number; src: string; vol: number}[] = [
  {at: 0.0, src: 'air-whoosh-powerful', vol: 0.35},
  {at: T.homes - 0.02, src: 'impact-cine-big', vol: 0.55},
  {at: T.sky, src: 'shimmer-sparkle-sweep', vol: 0.35},
  {at: T.sub, src: 'pop', vol: 0.4},
  ...SHOT.flatMap(([t0], i) => [
    {at: t0 - 1.6, src: 'whoosh-big', vol: 0.3},
    {at: t0 - 0.5, src: 'typewriter-hit-hard', vol: 0.45},
    {at: t0 - 0.15, src: 'sparkle-touch', vol: 0.35},
    {at: priceAt(i) - 0.35, src: 'swoosh-quick', vol: 0.35},
    {at: priceAt(i) + 0.9, src: i === 5 ? 'impact-cine-big' : 'bass-hit-short', vol: i === 5 ? 0.55 : 0.45},
  ]),
  {at: T.ladder - 0.1, src: 'swoosh-quick', vol: 0.4},
  ...STOPS.map((_, i) => ({at: T.ladder + 0.35 + i * 0.22, src: 'clock-tick-single', vol: 0.4})),
  {at: T.end - 0.1, src: 'air-whoosh-powerful', vol: 0.35},
  {at: T.end + 0.45, src: 'impact-cine-big', vol: 0.5},
];

export const Reel: React.FC = () => {
  const shake = useShake();
  const musicVol = (fr: number) => interpolate(fr, [0, 30, f(TOTAL) - 120, f(TOTAL)], [0, 0.55, 0.55, 0], clamp);
  return (
    <AbsoluteFill style={{background: c.navy, overflow: 'hidden'}}>
      <Audio src={staticFile('EternalHope.mp3')} startFrom={f(58)} volume={musicVol} />
      {SFX.map((s, i) => (
        <Sequence key={i} from={Math.max(0, f(s.at))} durationInFrames={f(3)}><Audio src={staticFile(`sfx/${s.src}.mp3`)} volume={s.vol} /></Sequence>
      ))}
      <AbsoluteFill style={{transform: shake}}>
        <Plate />
        <Hook />
        {STOPS.map((_, i) => <StopScene key={i} i={i} />)}
        <Ladder />
        <End />
      </AbsoluteFill>
      <Chrome />
    </AbsoluteFill>
  );
};
