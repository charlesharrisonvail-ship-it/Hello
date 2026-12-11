// Cargo Ridge - 30-second concept reel. Harrison Development.
// One composition, two layouts: vertical 1080x1920 (social) and 1920x1080 (study page header).
import React from 'react';
import {
  AbsoluteFill, Audio, Composition, Easing, Img, Sequence, continueRender, delayRender, interpolate,
  registerRoot, staticFile, useCurrentFrame, useVideoConfig,
} from 'remotion';

const FPS = 30, TOTAL = 900;
const C = {ink: '#0E1114', ink2: '#14181C', paper: '#F2F4F5', soft: '#A9B2BA', accent: '#DFFF1A'};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const sec = (s: number) => Math.round(s * FPS);

// fonts (HD brand: Space Grotesk light for display, Inter for labels)
const fontHandle = delayRender('fonts');
Promise.all([
  new FontFace('SG', `url(${staticFile('space-grotesk-latin-wght-normal.woff2')})`, {weight: '300 700'}).load(),
  new FontFace('Inter', `url(${staticFile('inter-latin-wght-normal.woff2')})`, {weight: '100 900'}).load(),
]).then(fs => { fs.forEach(f => (document as any).fonts.add(f)); continueRender(fontHandle); });

// Music bar = 2 s. The track's full groove drops at 8 s.
type Shot = {from: number; to: number; img: string; kicker: string; title: string; note?: string; pan: [number, number]; zoom: [number, number]; focusY?: number};
const SHOTS: Shot[] = [
  {from: 0, to: 8, img: 'aerial', kicker: 'A concept study', title: 'Cargo Ridge', note: 'Nine estates in the trees.', pan: [0.62, 0.42], zoom: [1.18, 1.04], focusY: 0.45},
  {from: 8, to: 12, img: 'ridge', kicker: 'The Ridge Estate', title: 'Stacked, cantilevered, flat-roofed', note: 'Ten acres to itself · 12 containers · ~5,100 sq ft', pan: [0.62, 0.48], zoom: [1.06, 1.16]},
  {from: 12, to: 16, img: 'pinnacle', kicker: 'The Pinnacle', title: 'Three storeys of steel', note: '16 containers · ~6,400 sq ft', pan: [0.30, 0.42], zoom: [1.16, 1.05]},
  {from: 16, to: 20, img: 'lodge', kicker: 'The Lodge Residence', title: 'Steel, cedar and glass', note: '8 containers · ~3,900 sq ft', pan: [0.52, 0.62], zoom: [1.04, 1.14]},
  {from: 20, to: 24, img: 'commons', kicker: 'The commons, by the gate', title: 'Club, pools, dining', note: 'Kept away from the homes', pan: [0.40, 0.56], zoom: [1.15, 1.05]},
  {from: 24, to: 27, img: 'stables', kicker: 'The stables', title: 'Horses, not neighbors', note: 'No perimeter fence. The forest is the boundary.', pan: [0.55, 0.45], zoom: [1.05, 1.15]},
];
const END = 27;

const useLayout = () => { const {width, height} = useVideoConfig(); return {W: width, H: height, vertical: height > width}; };

// Photo with a slow camera move. Source is 1376x768.
const Photo: React.FC<{s: Shot}> = ({s}) => {
  const f = useCurrentFrame(); const {W, H, vertical} = useLayout();
  const len = sec(s.to - s.from), t = interpolate(f, [0, len], [0, 1], clamp);
  const k = Easing.inOut(Easing.sin)(t);
  const z = interpolate(k, [0, 1], s.zoom);
  const px = interpolate(k, [0, 1], s.pan);
  // vertical: the picture fills a tall band; landscape: full frame
  const boxH = vertical ? 1240 : H, boxW = W;
  const base = Math.max(boxW / 1376, boxH / 768) * z;
  const iw = 1376 * base, ih = 768 * base;
  const x = -(iw - boxW) * px, y = -(ih - boxH) * (s.focusY ?? 0.5);
  return (
    <div style={{position: 'absolute', left: 0, top: vertical ? 240 : 0, width: boxW, height: boxH, overflow: 'hidden'}}>
      <Img src={staticFile(`${s.img}.png`)} style={{position: 'absolute', width: iw, height: ih, left: x, top: y}} />
      {/* grade: lift blacks a touch, cool shadows, warm the lit windows */}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(14,17,20,0.35) 0%, rgba(14,17,20,0) 30%, rgba(14,17,20,0) 55%, rgba(14,17,20,0.85) 100%)'}} />
      <AbsoluteFill style={{boxShadow: 'inset 0 0 220px rgba(0,0,0,0.55)'}} />
    </div>
  );
};

// Masked line reveal
const Reveal: React.FC<{at: number; children: React.ReactNode; style?: React.CSSProperties; dur?: number}> = ({at, children, style, dur = 18}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + dur], [0, 1], {...clamp, easing: ease});
  return (
    <div style={{overflow: 'hidden', ...style}}>
      <div style={{transform: `translateY(${(1 - p) * 105}%)`, opacity: p > 0 ? 1 : 0}}>{children}</div>
    </div>
  );
};

const Caption: React.FC<{s: Shot; first: boolean}> = ({s, first}) => {
  const f = useCurrentFrame(); const {vertical} = useLayout();
  const len = sec(s.to - s.from);
  const t0 = first ? 24 : 6;
  const rule = interpolate(f, [t0, t0 + 20], [0, 1], {...clamp, easing: ease});
  const out = interpolate(f, [len - 10, len], [1, 0], clamp);
  const big = first ? (vertical ? 168 : 150) : (vertical ? 92 : 84);
  return (
    <div style={{position: 'absolute', left: vertical ? 72 : 110, right: vertical ? 72 : 110, bottom: vertical ? (first ? 300 : 330) : 120, opacity: out}}>
      <div style={{width: (vertical ? 120 : 140) * rule, height: 4, background: C.accent, marginBottom: 26}} />
      <Reveal at={t0 + 4}><div style={{font: `600 ${vertical ? 30 : 26}px Inter`, letterSpacing: '0.22em', textTransform: 'uppercase', color: C.accent}}>{s.kicker}</div></Reveal>
      <Reveal at={t0 + 10} dur={22} style={{marginTop: 14}}><div style={{font: `300 ${big}px/1.02 SG`, letterSpacing: '-0.02em', color: C.paper}}>{s.title}</div></Reveal>
      {s.note && <Reveal at={t0 + (first ? 54 : 20)} style={{marginTop: 18}}><div style={{font: `400 ${vertical ? 36 : 30}px Inter`, color: C.soft}}>{s.note}</div></Reveal>}
    </div>
  );
};

// Snow drifting across everything
const Snow: React.FC = () => {
  const f = useCurrentFrame(); const {W, H} = useLayout();
  const flakes = React.useMemo(() => Array.from({length: 110}, (_, i) => {
    const r = (n: number) => { const x = Math.sin(i * 127.1 + n * 311.7) * 43758.5453; return x - Math.floor(x); };
    return {x: r(1), y: r(2), s: 2 + r(3) * 5, v: 0.6 + r(4) * 1.4, w: r(5) * 6.28, o: 0.35 + r(6) * 0.5};
  }), []);
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {flakes.map((k, i) => {
        const y = ((k.y * H + f * k.v * 3.2) % (H + 40)) - 20;
        const x = (k.x * W + Math.sin(f * 0.03 + k.w) * 22 + f * 0.4) % W;
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: k.s, height: k.s, borderRadius: '50%', background: '#fff', opacity: k.o, filter: k.s > 5 ? 'blur(1.5px)' : 'none'}} />;
      })}
    </AbsoluteFill>
  );
};

// Light sweep + brief blur on every cut
const CutFlash: React.FC = () => {
  const f = useCurrentFrame();
  let a = 0;
  for (const s of SHOTS.slice(1).map(s => s.from).concat(END)) { const d = f - sec(s); if (d >= -4 && d < 10) a = Math.max(a, d < 0 ? interpolate(d, [-4, 0], [0, 0.55]) : interpolate(d, [0, 10], [0.55, 0])); }
  return <AbsoluteFill style={{background: 'linear-gradient(115deg, rgba(255,240,215,0) 20%, rgba(255,240,215,1) 50%, rgba(255,240,215,0) 80%)', opacity: a, mixBlendMode: 'screen'}} />;
};

const Corner: React.FC = () => {
  const f = useCurrentFrame(); const {vertical} = useLayout();
  const o = interpolate(f, [10, 30, sec(END) - 8, sec(END)], [0, 1, 1, 0], clamp);
  return (
    <>
      <div style={{position: 'absolute', top: vertical ? 96 : 60, left: vertical ? 72 : 110, opacity: o, display: 'flex', alignItems: 'center', gap: 16}}>
        <div style={{width: 10, height: 10, background: C.accent}} />
        <div style={{font: '600 24px Inter', letterSpacing: '0.26em', color: C.paper}}>HARRISON DEVELOPMENT</div>
      </div>
      <div style={{position: 'absolute', bottom: vertical ? 150 : 48, left: vertical ? 72 : 110, right: vertical ? 72 : 110, opacity: o * 0.8, font: `400 ${vertical ? 22 : 18}px Inter`, color: C.soft, letterSpacing: '0.04em'}}>
        AI concept art · illustrative concept, not an offering
      </div>
    </>
  );
};

const EndCard: React.FC = () => {
  const f = useCurrentFrame(); const {vertical} = useLayout();
  const bg = interpolate(f, [0, 30], [0, 1], clamp);
  const logo = interpolate(f, [8, 34], [0, 1], {...clamp, easing: ease});
  const out = interpolate(f, [sec(3) - 14, sec(3)], [1, 0], clamp);
  return (
    <AbsoluteFill style={{opacity: out}}>
      <AbsoluteFill style={{filter: `blur(${bg * 14}px) brightness(${1 - bg * 0.72})`, transform: `scale(${1.08 + f * 0.0008})`}}>
        <Img src={staticFile('aerial.png')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </AbsoluteFill>
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', flexDirection: 'column', gap: vertical ? 40 : 26}}>
        <Img src={staticFile('hd-logo-horizontal.png')} style={{width: vertical ? 900 : 860, mixBlendMode: 'screen', opacity: logo, transform: `translateY(${(1 - logo) * 30}px)`}} />
        <div style={{width: 160 * logo, height: 4, background: C.accent}} />
        <Reveal at={22}><div style={{font: `300 ${vertical ? 76 : 64}px SG`, color: C.paper, textAlign: 'center'}}>Cargo Ridge, a concept study</div></Reveal>
        <Reveal at={32}><div style={{font: `600 ${vertical ? 36 : 30}px Inter`, letterSpacing: '0.16em', color: C.accent}}>HARRISONDEV.ORG</div></Reveal>
      </AbsoluteFill>
      <div style={{position: 'absolute', bottom: vertical ? 150 : 44, width: '100%', textAlign: 'center', font: `400 ${vertical ? 22 : 18}px Inter`, color: C.soft, opacity: logo}}>
        © 2026 Harrison Development · AI concept art · illustrative concept, not an offering
      </div>
    </AbsoluteFill>
  );
};

export const CargoRidge: React.FC = () => {
  const f = useCurrentFrame(); const {vertical} = useLayout();
  const fadeIn = interpolate(f, [0, 18], [1, 0], clamp);
  return (
    <AbsoluteFill style={{background: C.ink}}>
      {vertical && <AbsoluteFill style={{background: `radial-gradient(120% 60% at 50% 40%, ${C.ink2}, ${C.ink})`}} />}
      {SHOTS.map((s, i) => (
        <Sequence key={i} from={sec(s.from)} durationInFrames={sec(s.to - s.from)}>
          <Photo s={s} />
          <Caption s={s} first={i === 0} />
        </Sequence>
      ))}
      <Sequence from={sec(END)} durationInFrames={sec(30 - END)}><EndCard /></Sequence>
      <Snow />
      <CutFlash />
      <Corner />
      <AbsoluteFill style={{background: '#000', opacity: fadeIn}} />
      {/* music: "Vastness" by Andrew Ev, Mixkit Stock Music Free License; 2:10 to 2:40, quiet intro then the groove drops at 0:08 */}
      <Audio src={staticFile('vastness.mp3')} startFrom={sec(130)} volume={(fr) => interpolate(fr, [0, 12, TOTAL - 45, TOTAL], [0, 0.85, 0.85, 0], clamp)} />
      {SHOTS.slice(1).map(s => s.from).concat(END).map((t, i) => (
        <Sequence key={'w' + i} from={sec(t) - 8}><Audio src={staticFile(i === SHOTS.length - 1 ? 'sfx2350.mp3' : 'sfx1489.mp3')} volume={0.32} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};


// Cover / thumbnail: one frame, big title, kept inside the 3:4 grid crop of a 9:16 cover
export const Thumb: React.FC = () => {
  const {W, H, vertical} = useLayout();
  const img = vertical ? 'pinnacle' : 'pinnacle';
  return (
    <AbsoluteFill style={{background: C.ink}}>
      <Img src={staticFile(`${img}.png`)} style={{position: 'absolute', height: H, width: vertical ? H * 1376 / 768 : W, left: vertical ? -(H * 1376 / 768 - W) * 0.36 : 0, top: 0, objectFit: 'cover'}} />
      <AbsoluteFill style={{background: vertical
        ? 'linear-gradient(180deg, rgba(14,17,20,0.55) 0%, rgba(14,17,20,0) 22%, rgba(14,17,20,0) 48%, rgba(14,17,20,0.92) 78%, rgba(14,17,20,0.97) 100%)'
        : 'linear-gradient(90deg, rgba(14,17,20,0.92) 0%, rgba(14,17,20,0.6) 38%, rgba(14,17,20,0) 62%)'}} />
      <div style={{position: 'absolute', top: vertical ? 300 : 70, left: vertical ? 80 : 90, display: 'flex', alignItems: 'center', gap: 16}}>
        <div style={{width: 12, height: 12, background: C.accent}} />
        <div style={{font: `600 ${vertical ? 30 : 26}px Inter`, letterSpacing: '0.26em', color: C.paper}}>HARRISON DEVELOPMENT</div>
      </div>
      <div style={{position: 'absolute', left: vertical ? 80 : 90, right: vertical ? 80 : undefined, width: vertical ? undefined : 860, top: vertical ? 1010 : 300}}>
        <div style={{width: 150, height: 6, background: C.accent, marginBottom: 30}} />
        <div style={{font: `600 ${vertical ? 34 : 30}px Inter`, letterSpacing: '0.2em', color: C.accent}}>MODERN CONTAINER ESTATES</div>
        <div style={{font: `300 ${vertical ? 200 : 170}px/0.95 SG`, letterSpacing: '-0.03em', color: C.paper, marginTop: 18}}>Cargo<br />Ridge</div>
        <div style={{font: `400 ${vertical ? 40 : 36}px/1.3 Inter`, color: C.paper, marginTop: 28, maxWidth: 820}}>Nine homes. Ten acres each. The forest is the fence.</div>
      </div>
      <div style={{position: 'absolute', bottom: vertical ? 150 : 50, left: vertical ? 80 : 90, font: `400 ${vertical ? 24 : 20}px Inter`, color: C.soft}}>AI concept art · illustrative concept, not an offering</div>
    </AbsoluteFill>
  );
};

const Root: React.FC = () => (
  <>
    <Composition id="CargoRidgeReel" component={CargoRidge} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
    <Composition id="CargoRidgeFilm" component={CargoRidge} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} />
    <Composition id="ThumbVertical" component={Thumb} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="ThumbWide" component={Thumb} durationInFrames={1} fps={FPS} width={1920} height={1080} />
  </>
);
registerRoot(Root);
