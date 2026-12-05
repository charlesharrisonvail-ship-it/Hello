import React from 'react';
import {
  AbsoluteFill, Audio, Composition, Easing, Freeze, OffthreadVideo, Sequence, interpolate, registerRoot,
  spring, staticFile, useCurrentFrame,
} from 'remotion';
import {continueRender, delayRender} from 'remotion';
import beats from './beats.json';
const FACES: [string, string, string, string][] = [
  ['EV Cormorant', 'cormorant-garamond-latin-700-italic', '700', 'italic'],
  ['EV DM Sans', 'dm-sans-latin-500-normal', '500', 'normal'],
  ['EV DM Sans', 'dm-sans-latin-700-normal', '700', 'normal'],
  ['EV Bebas', 'bebas-neue-latin-400-normal', '400', 'normal'],
];
const fontHandle = delayRender('local brand fonts');
Promise.all(FACES.map(([fam, file, weight, style]) => {
  const f = new FontFace(fam, `url(${staticFile(`fonts/${file}.woff2`)})`, {weight, style});
  return f.load().then((l) => document.fonts.add(l));
})).then(() => continueRender(fontHandle));
const displayI = 'EV Cormorant';
const ui = 'EV DM Sans';
const stamp = 'EV Bebas';
const c = {navy: '#0a1628', navyMid: '#0f1f3d', navyLight: '#172847', gold: '#c9a84c', goldBright: '#e8c66a', goldDim: '#8a6f2e', cream: '#f5f0e8', muted: '#7a8ba8'};

const FPS = 30;
// Beat n in seconds: grid measured from "Epical Drums 03" (Mixkit), track offset 12.165 s
const B = (n: number) => {
  const i = Math.floor(n), f = n - i, arr = beats as number[];
  const a = Math.max(0, arr[i] ?? i * 0.5), b = arr[i + 1] ?? a + 0.5;
  return a + (b - a) * f;
};
const F = (n: number) => Math.round(B(n) * FPS);
const S = (sec: number) => Math.round(sec * FPS);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const RET = 36.79;            // the drums come back (track 48.955 s)
const RETF = S(RET);
const MONTAGE_END = S(RET + 4);
const END_F = F(88);
const TOTAL = F(96);

type Shot = {from: number; to: number; src: 'v1' | 'v2' | 'v3'; at: number; push?: 'in' | 'out' | 'punch'; rate?: number; vol?: number; freeze?: boolean};
const SHOTS: Shot[] = [
  {from: 0, to: F(8), src: 'v3', at: 0.0, push: 'in', vol: 0.5},            // hook: snarling mask
  {from: F(8), to: F(16), src: 'v1', at: 8.0, push: 'in'},                  // horned one at the rail
  {from: F(16), to: F(20), src: 'v1', at: 24.2, push: 'punch'},             // red masks charge
  {from: F(20), to: F(28), src: 'v2', at: 11.5, push: 'in'},                // bearded walk
  {from: F(28), to: F(36), src: 'v3', at: 37.3, push: 'out'},               // horned walk
  {from: F(36), to: F(38), src: 'v2', at: 27.4, push: 'in'},                // into the freeze
  {from: F(38), to: F(44), src: 'v2', at: 28.4, freeze: true},              // anatomy freeze
  {from: F(44), to: F(48), src: 'v1', at: 32.2, push: 'in', vol: 0.55},     // front row + bells
  {from: F(48), to: F(53), src: 'v3', at: 4.5, rate: 0.55, vol: 0},         // the drop: slow-mo climb
  {from: F(53), to: F(61), src: 'v2', at: 24.6, push: 'in', vol: 0.55},
  {from: F(61), to: F(69), src: 'v3', at: 28.0, push: 'out', vol: 0.55},
  {from: F(69), to: RETF, src: 'v3', at: 36.0, push: 'in', vol: 0.55},
  // the return: one-beat punch montage
  ...([['v1', 9.0], ['v3', 0.4], ['v2', 27.6], ['v1', 26.6], ['v3', 6.0], ['v1', 33.3], ['v2', 15.2], ['v3', 1.3]] as const).map(
    ([src, at], k): Shot => ({from: S(RET + k * 0.5), to: S(RET + (k + 1) * 0.5), src, at, push: 'punch', vol: 0.15})),
  {from: MONTAGE_END, to: END_F, src: 'v2', at: 40.6, push: 'in', vol: 0.4}, // lit shield, crowd
];

const Footage: React.FC<{s: Shot}> = ({s}) => {
  const frame = useCurrentFrame();
  const len = s.to - s.from, t = frame / Math.max(1, len);
  let scale = 1.0;
  if (s.push === 'in') scale = interpolate(t, [0, 1], [1.03, 1.13]);
  if (s.push === 'out') scale = interpolate(t, [0, 1], [1.15, 1.04]);
  if (s.push === 'punch') scale = interpolate(frame, [0, 6], [1.24, 1.07], {...clamp, easing: Easing.out(Easing.cubic)});
  const vid = <OffthreadVideo src={staticFile(`${s.src}.mp4`)} startFrom={S(s.at)} playbackRate={s.rate ?? 1} volume={s.vol ?? 0.38} muted={s.freeze || s.vol === 0} />;
  if (s.freeze) {
    scale = interpolate(t, [0, 1], [1.06, 1.16]);
    return <AbsoluteFill style={{transform: `scale(${scale})`, transformOrigin: '50% 35%'}}><Freeze frame={0}>{vid}</Freeze></AbsoluteFill>;
  }
  return <AbsoluteFill style={{transform: `scale(${scale})`}}>{vid}</AbsoluteFill>;
};

// whip blur on chosen cuts
const WHIPS = [F(8), F(20), F(28), F(44), F(53), F(61), MONTAGE_END];
const useWhip = () => {
  const frame = useCurrentFrame();
  for (const w of WHIPS) {
    const d = frame - w;
    if (d >= -3 && d < 4) { const k = 1 - Math.abs(d + 0.5) / 4; return {blur: k * 24, x: (d < 0 ? -1 : 1) * k * 100}; }
  }
  return {blur: 0, x: 0};
};

const Pop: React.FC<{at: number; children: React.ReactNode; style?: React.CSSProperties; dy?: number}> = ({at, children, style, dy = 46}) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const p = spring({frame: frame - at, fps: FPS, config: {damping: 200, stiffness: 300}});
  return <div style={{opacity: p, transform: `translateY(${(1 - p) * dy}px)`, ...style}}>{children}</div>;
};
const Slam: React.FC<{at: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at, children, style}) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const p = spring({frame: frame - at, fps: FPS, config: {damping: 13, stiffness: 230, mass: 0.7}});
  return <div style={{transform: `scale(${interpolate(p, [0, 1], [2.1, 1])})`, opacity: Math.min(1, p * 3), ...style}}>{children}</div>;
};
const Rule: React.FC<{at: number; w?: number; center?: boolean}> = ({at, w = 220, center}) => {
  const frame = useCurrentFrame();
  const k = interpolate(frame, [at, at + 12], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  return <div style={{height: 3, width: w, margin: center ? '14px auto' : '14px 0', background: `linear-gradient(90deg, ${c.goldDim}, ${c.goldBright}, ${c.goldDim})`, transform: `scaleX(${k})`, transformOrigin: center ? '50%' : 'left'}} />;
};

const sh = '0 4px 26px rgba(0,0,0,0.75), 0 2px 4px rgba(0,0,0,0.6)';
const Kicker: React.FC<{children: React.ReactNode; color?: string; size?: number}> = ({children, color = c.goldBright, size = 48}) => (
  <div style={{fontFamily: stamp, fontSize: size, letterSpacing: '0.22em', color, textShadow: sh}}>{children}</div>
);
const Big: React.FC<{children: React.ReactNode; size?: number; color?: string}> = ({children, size = 160, color = c.cream}) => (
  <div style={{fontFamily: stamp, fontSize: size, lineHeight: 0.9, color, textShadow: sh, letterSpacing: '0.03em'}}>{children}</div>
);
const Script: React.FC<{children: React.ReactNode; size?: number; color?: string}> = ({children, size = 96, color = c.cream}) => (
  <div style={{fontFamily: displayI, fontStyle: 'italic', fontWeight: 700, fontSize: size, lineHeight: 1.02, color, textShadow: sh, textWrap: 'balance' as any}}>{children}</div>
);
const Body: React.FC<{children: React.ReactNode; size?: number}> = ({children, size = 40}) => (
  <div style={{fontFamily: ui, fontWeight: 500, fontSize: size, lineHeight: 1.3, color: c.cream, textShadow: sh, maxWidth: 900, textWrap: 'balance' as any}}>{children}</div>
);
const G: React.FC<{children: React.ReactNode}> = ({children}) => <span style={{color: c.goldBright}}>{children}</span>;

const SCRIM = {
  top: 'linear-gradient(180deg, rgba(10,22,40,0.92) 0%, rgba(10,22,40,0.75) 22%, rgba(10,22,40,0) 42%)',
  bottom: 'linear-gradient(0deg, rgba(10,22,40,0.92) 0%, rgba(10,22,40,0.75) 30%, rgba(10,22,40,0) 52%)',
  center: 'radial-gradient(75% 30% at 50% 50%, rgba(10,22,40,0.7), rgba(10,22,40,0) 100%)',
};
const During: React.FC<{from: number; to: number; children: React.ReactNode; style?: React.CSSProperties; scrim?: keyof typeof SCRIM}> = ({from, to, children, style, scrim}) => {
  const frame = useCurrentFrame();
  if (frame < from || frame >= to) return null;
  const out = interpolate(frame, [to - 5, to], [1, 0], clamp);
  const fin = interpolate(frame, [from, from + 6], [0, 1], clamp);
  return (<>
    {scrim && <AbsoluteFill style={{background: SCRIM[scrim], opacity: Math.min(out, fin)}} />}
    <AbsoluteFill style={{opacity: out, ...style}}>{children}</AbsoluteFill>
  </>);
};

// Anatomy callout: dot on the subject, a gold line that draws to a label
const Callout: React.FC<{at: number; x: number; y: number; lx: number; ly: number; title: string; sub: string; align: 'left' | 'right'}> = ({at, x, y, lx, ly, title, sub, align}) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const k = interpolate(frame, [at, at + 10], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const dot = spring({frame: frame - at, fps: FPS, config: {damping: 12, stiffness: 260}});
  const len = Math.hypot(lx - x, ly - y);
  const p = spring({frame: frame - at - 6, fps: FPS, config: {damping: 200, stiffness: 300}});
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <line x1={x} y1={y} x2={lx} y2={ly} stroke={c.goldBright} strokeWidth={3} strokeDasharray={len} strokeDashoffset={len * (1 - k)} />
        <circle cx={x} cy={y} r={11 * dot} fill={c.goldBright} />
        <circle cx={x} cy={y} r={24 * dot} fill="none" stroke={c.goldBright} strokeWidth={2} opacity={0.7} />
      </svg>
      <div style={{position: 'absolute', top: ly - 34, ...(align === 'left' ? {left: lx + 14} : {right: 1080 - lx + 14}), textAlign: align, opacity: p,
        transform: `translateX(${(1 - p) * (align === 'left' ? 30 : -30)}px)`, background: 'rgba(10,22,40,0.72)', border: `1px solid rgba(201,168,76,0.45)`, padding: '10px 20px 12px'}}>
        <div style={{fontFamily: stamp, fontSize: 46, letterSpacing: '0.16em', color: c.goldBright, lineHeight: 1}}>{title}</div>
        <div style={{fontFamily: ui, fontWeight: 500, fontSize: 28, color: c.cream, marginTop: 4}}>{sub}</div>
      </div>
    </>
  );
};

const Titles: React.FC = () => (
  <>
    {/* HOOK */}
    <During from={0} to={F(8)} scrim="top" style={{alignItems: 'center', textAlign: 'center', paddingTop: 260}}>
      <Pop at={0}><Kicker>AUSTRIA · LAST NIGHT</Kicker></Pop>
      <Slam at={F(1)}><Big size={250}>KRAMPUS</Big></Slam>
      <Rule at={F(3)} w={360} center />
      <Pop at={F(4)}><Script size={100} color={c.goldBright}>the Christmas devil.</Script></Pop>
    </During>
    {/* I · THE LEGEND */}
    <During from={F(8)} to={F(16)} scrim="bottom" style={{justifyContent: 'flex-end', paddingBottom: 470, paddingLeft: 70, paddingRight: 70}}>
      <Pop at={F(8.5)}><Kicker>I · THE LEGEND</Kicker></Pop>
      <Rule at={F(9)} />
      <Pop at={F(9.5)}><Script size={104}>St. Nicholas brings the gifts.</Script></Pop>
    </During>
    <During from={F(16)} to={F(20)} scrim="center" style={{justifyContent: 'center', alignItems: 'center', textAlign: 'center'}}>
      <Slam at={F(16)}><Big size={170}>HE BRINGS</Big></Slam>
      <Slam at={F(17)}><Big size={170} color={c.goldBright}>THE RECKONING.</Big></Slam>
    </During>
    {/* II · THE NAME */}
    <During from={F(20)} to={F(28)} scrim="top" style={{paddingTop: 260, paddingLeft: 70, paddingRight: 70}}>
      <Pop at={F(20.5)}><Kicker>II · THE NAME</Kicker></Pop>
      <Rule at={F(21)} />
      <Pop at={F(21.5)}><Script size={120}>from <G>Krampen,</G></Script></Pop>
      <Pop at={F(23.5)}><Body size={44}>old German for “claw.”</Body></Pop>
    </During>
    {/* III · THE ROOTS */}
    <During from={F(28)} to={F(36)} scrim="bottom" style={{justifyContent: 'flex-end', paddingBottom: 430, paddingLeft: 70, paddingRight: 70}}>
      <Pop at={F(28.5)}><Kicker>III · THE ROOTS</Kicker></Pop>
      <Rule at={F(29)} />
      <Pop at={F(29.5)}><Script size={112}>older than <G>Christmas.</G></Script></Pop>
      <Pop at={F(31.5)}><Body>Folklorists trace him to pre-Christian Alpine winter rites.</Body></Pop>
    </During>
    {/* ANATOMY freeze */}
    <During from={F(38)} to={F(44)} style={{}}>
      <AbsoluteFill style={{background: 'radial-gradient(70% 55% at 45% 35%, rgba(10,22,40,0) 30%, rgba(10,22,40,0.55) 100%)'}} />
      <Pop at={F(38)} style={{position: 'absolute', top: 190, width: '100%', textAlign: 'center'}}><Kicker size={52}>ANATOMY OF A KRAMPUS</Kicker></Pop>
      <Callout at={F(38.5)} x={600} y={330} lx={700} ly={300} title="HORNS" sub="half goat, half demon" align="left" />
      <Callout at={F(39.5)} x={540} y={600} lx={330} ly={720} title="CARVED MASK" sub="traditionally wood" align="right" />
      <Callout at={F(40.5)} x={500} y={1000} lx={330} ly={1130} title="FUR SUIT" sub="sheep & goat hides" align="right" />
      <Callout at={F(41.5)} x={860} y={1430} lx={700} ly={1620} title="CLAWS" sub="the “Krampen”" align="right" />
    </During>
    {/* THE BELLS */}
    <During from={F(44)} to={F(48)} scrim="bottom" style={{justifyContent: 'flex-end', paddingBottom: 430, paddingLeft: 70, paddingRight: 70}}>
      <Pop at={F(44.3)}><Kicker>THE BELLS</Kicker></Pop>
      <Rule at={F(44.6)} />
      <Pop at={F(45)}><Script size={100}>rung to drive off <G>winter's spirits.</G></Script></Pop>
    </During>
    {/* THE DROP */}
    <During from={F(48)} to={F(53)} scrim="center" style={{justifyContent: 'center', alignItems: 'center', textAlign: 'center'}}>
      <Pop at={F(48.6)}><Script size={120}>So why the</Script></Pop>
      <Slam at={F(50)}><Big size={230} color={c.goldBright}>BEATINGS?</Big></Slam>
    </During>
    <During from={F(53)} to={F(61)} scrim="top" style={{paddingTop: 260, paddingLeft: 70, paddingRight: 70}}>
      <Pop at={F(53.5)}><Script size={92}>St. Nicholas rewarded the good.</Script></Pop>
      <Rule at={F(55.5)} />
      <Pop at={F(56)}><Script size={92} color={c.goldBright}>Krampus warned the naughty.</Script></Pop>
    </During>
    {/* IV · THE RUTE */}
    <During from={F(61)} to={F(69)} scrim="bottom" style={{justifyContent: 'flex-end', paddingBottom: 430, paddingLeft: 70, paddingRight: 70}}>
      <Pop at={F(61.5)}><Kicker>IV · THE RUTE</Kicker></Pop>
      <Rule at={F(62)} />
      <Pop at={F(62.5)}><Script size={104}>a bundle of <G>birch switches.</G></Script></Pop>
      <Pop at={F(64.5)}><Body size={44}>One swat meant: behave, or he'd be back.</Body></Pop>
    </During>
    {/* V · THE BAN */}
    <During from={F(69)} to={RETF} scrim="top" style={{paddingTop: 260, paddingLeft: 70, paddingRight: 70}}>
      <Pop at={F(69.5)}><Kicker>V · THE BAN</Kicker></Pop>
      <Rule at={F(70)} />
      <Pop at={F(70.5)}><Script size={90}>The Church frowned on him.</Script></Pop>
      <Pop at={F(72)}><Script size={90}>Austria <G>banned</G> him in the 1930s.</Script></Pop>
    </During>
    {/* THE RETURN */}
    <During from={RETF} to={MONTAGE_END} scrim="center" style={{justifyContent: 'center', alignItems: 'center', textAlign: 'center'}}>
      <Slam at={RETF}><Big size={210}>HE CAME BACK</Big></Slam>
      <Slam at={S(RET + 1)}><Big size={250} color={c.goldBright}>ANYWAY.</Big></Slam>
    </During>
    <During from={MONTAGE_END} to={END_F} scrim="bottom" style={{justifyContent: 'flex-end', paddingBottom: 450, alignItems: 'center', textAlign: 'center', padding: '0 60px 450px'}}>
      <Pop at={MONTAGE_END + 4}><Kicker>EVERY DECEMBER, THE STREETS FILL</Kicker></Pop>
      <Rule at={MONTAGE_END + 10} w={300} center />
      <Pop at={MONTAGE_END + 16}><Script size={108}>Would <G>you</G> stand at the rail?</Script></Pop>
    </During>
  </>
);

const End: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin((frame - END_F) / 5) * 0.025;
  return (
    <AbsoluteFill style={{background: `radial-gradient(100% 70% at 50% 35%, #1d2f52, ${c.navyMid} 50%, ${c.navy})`, justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: 70}}>
      <Pop at={END_F}><Kicker size={46}>KRAMPUSLAUF · AUSTRIA</Kicker></Pop>
      <Slam at={F(89)}><Script size={150} color={c.cream}>Brave enough</Script></Slam>
      <Slam at={F(90)}><Big size={190} color={c.goldBright}>FOR THE RAIL?</Big></Slam>
      <Pop at={F(91)} style={{marginTop: 50}}>
        <div style={{transform: `scale(${pulse})`, background: c.gold, color: c.navy, fontFamily: stamp, fontSize: 54, letterSpacing: '0.12em', padding: '14px 40px', borderRadius: 999}}>
          COMMENT BELOW & FOLLOW FOR MORE
        </div>
      </Pop>
      <Pop at={F(92)} style={{marginTop: 70}}>
        <div style={{fontFamily: stamp, fontSize: 64, letterSpacing: '0.25em', color: c.goldBright}}>EPIVAIL</div>
        <div style={{fontFamily: ui, fontWeight: 700, fontSize: 32, color: c.cream, marginTop: 6}}>Charles Harrison, Epique Area/Growth Leader</div>
      </Pop>
    </AbsoluteFill>
  );
};

const Chrome: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      {frame < END_F && (
        <div style={{position: 'absolute', top: 76, left: 60, display: 'flex', alignItems: 'center', gap: 12, fontFamily: ui, fontWeight: 700, fontSize: 30, color: c.cream, textShadow: sh}}>
          <svg width="26" height="34" viewBox="0 0 24 32"><path d="M12 0C5.4 0 0 5.2 0 11.7 0 20.5 12 32 12 32s12-11.5 12-20.3C24 5.2 18.6 0 12 0zm0 16a4.5 4.5 0 110-9 4.5 4.5 0 010 9z" fill={c.goldBright} /></svg>
          Krampuslauf, Austria
        </div>
      )}
      <div style={{position: 'absolute', top: 70, right: 60, fontFamily: stamp, fontSize: 46, letterSpacing: '0.2em', color: c.gold, textShadow: sh}}>EPIVAIL</div>
      <div style={{position: 'absolute', bottom: 0, left: 0, height: 10, width: `${(frame / TOTAL) * 100}%`, background: `linear-gradient(90deg, ${c.goldDim}, ${c.goldBright})`}} />
    </>
  );
};

type Fx = {f: number; src: string; vol: number};
const SFX: Fx[] = [
  {f: F(1) - 2, src: 'stomp-apocalyptic', vol: 0.65},
  ...WHIPS.map((w) => ({f: w - 7, src: 'swoosh-quick', vol: 0.4})),
  {f: F(16), src: 'bass-hit-short', vol: 0.45},
  {f: F(17), src: 'impact-cine-big', vol: 0.45},
  {f: F(38) - 3, src: 'impact-deep-whoosh', vol: 0.5},
  ...[38.5, 39.5, 40.5, 41.5].map((b) => ({f: F(b), src: 'sparkle-touch', vol: 0.28})),
  {f: F(48.3), src: 'heartbeat-single', vol: 0.8},
  {f: F(49.3), src: 'heartbeat-single', vol: 0.8},
  {f: F(50), src: 'hit-blow', vol: 0.6},
  {f: RETF - S(4.86), src: 'riser-cine', vol: 0.45},
  {f: RETF, src: 'impact-epic-trailer', vol: 0.6},
  {f: S(RET + 1), src: 'bass-hit-short', vol: 0.55},
  {f: END_F - 6, src: 'air-whoosh-powerful', vol: 0.35},
  {f: F(90), src: 'impact-cine-big', vol: 0.35},
  {f: F(91), src: 'sparkle-touch', vol: 0.4},
];

const Reel: React.FC = () => {
  const frame = useCurrentFrame();
  const w = useWhip();
  const flash = (at: number, k = 0.7) => (frame >= at ? interpolate(frame, [at, at + 6], [k, 0], clamp) : 0);
  const musicVol = (fr: number) => interpolate(fr, [0, 4, TOTAL - 36, TOTAL], [0, 0.85, 0.85, 0], clamp);
  const drop = frame >= F(48) && frame < F(53);
  return (
    <AbsoluteFill style={{background: c.navy, overflow: 'hidden'}}>
      <Audio src={staticFile('music.mp3')} startFrom={S(12.165)} volume={musicVol} />
      {SFX.map((s, i) => (
        <Sequence key={i} from={Math.max(0, s.f)} durationInFrames={150}><Audio src={staticFile(`sfx/${s.src}.mp3`)} volume={s.vol} /></Sequence>
      ))}
      <AbsoluteFill style={{transform: `translateX(${w.x}px)`, filter: w.blur > 0.5 ? `blur(${w.blur}px)` : undefined}}>
        <AbsoluteFill style={{filter: drop ? 'contrast(1.2) saturate(0.25) brightness(0.85)' : 'contrast(1.12) saturate(1.08) brightness(0.97)'}}>
          {SHOTS.map((s, i) => (
            <Sequence key={i} from={s.from} durationInFrames={s.to - s.from}><Footage s={s} /></Sequence>
          ))}
        </AbsoluteFill>
        {/* cinematic grade: navy top/bottom, vignette, warm lift */}
        <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,22,40,0.7) 0%, rgba(10,22,40,0) 24%, rgba(10,22,40,0) 62%, rgba(10,22,40,0.75) 100%)'}} />
        <AbsoluteFill style={{background: 'radial-gradient(120% 80% at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.5) 100%)'}} />
        <AbsoluteFill style={{background: 'rgba(201,168,76,0.05)', mixBlendMode: 'soft-light'}} />
        <Titles />
        <During from={END_F} to={TOTAL + 2}><End /></During>
      </AbsoluteFill>
      <AbsoluteFill style={{background: '#fff', opacity: flash(F(1), 0.45) + flash(RETF, 0.75)}} />
      <AbsoluteFill style={{background: c.goldBright, opacity: flash(F(38), 0.35)}} />
      <Chrome />
    </AbsoluteFill>
  );
};

registerRoot(() => (
  <Composition id="Krampus" component={Reel} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
));
