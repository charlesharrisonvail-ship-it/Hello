import React from 'react';
import {AbsoluteFill, Audio, Composition, Easing, OffthreadVideo, Sequence, Still, continueRender, delayRender, Img, interpolate, random, registerRoot, spring, staticFile, useCurrentFrame} from 'remotion';

const h = delayRender('fonts');
Promise.all([['Bebas', 'bebas'], ['Corm', 'corm'], ['DM', 'dm']].map(([n, f]) => new FontFace(n, `url(${staticFile(f + '.woff2')})`)).map((x) => x.load().then((y) => (document as any).fonts.add(y)))).then(() => continueRender(h));

const c = {navy: '#0a1628', light: '#172847', gold: '#c9a84c', bright: '#e8c66a', cream: '#f5f0e8', red: '#c8352b'};
const FPS = 30, F = (s: number) => Math.round(s * FPS);
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const sp = (f: number, at: number, damping = 13, stiffness = 230) => spring({frame: f - at, fps: FPS, config: {damping, stiffness, mass: 0.8}});
const CLIP = 21, END = 21, TOTAL = F(24.6);

// Olaf's lines, timed from the finished video: start, end, words, style
type Cue = [number, number, string, 'call' | 'slam' | 'soft'];
const CUES: Cue[] = [
  [0.1, 1.4, 'He shoots...', 'call'], [1.55, 2.75, 'OLAF DIVES!', 'slam'], [3.15, 4.25, 'HAM!', 'slam'],
  [4.35, 5.3, 'Vhat a SAVE!', 'slam'], [5.35, 6.9, 'Ze crowd goes VILD!', 'call'], [7.05, 8.5, 'Cheese, from ze left!', 'call'], [8.55, 9.4, 'GOT IT!', 'slam'],
  [10.6, 11.7, 'Ze new baby has', 'soft'], [11.7, 13.2, 'a terrible arm...', 'soft'], [13.4, 14.95, 'und I LOVE him!', 'soft'],
  [15.1, 16.6, 'Here comes ze big one...', 'call'], [19.5, 21.0, '...Zat one vas out.', 'soft'],
];
const SAVES = [2.85, 8.45]; // ham, cheese

const Caption: React.FC<{cue: Cue}> = ({cue: [a, b, text, kind]}) => {
  const f = useCurrentFrame(); const out = interpolate(f, [F(b - a) - 3, F(b - a)], [1, 0], cl);
  if (kind === 'slam') { const p = sp(f, 0, 12, 300); return <div style={{opacity: Math.min(1, p * 3) * out, transform: `rotate(-4deg) scale(${interpolate(p, [0, 1], [2.3, 1])})`, display: 'inline-block', background: c.bright, color: c.navy, fontFamily: 'Bebas', fontSize: text.length > 10 ? 190 : 230, lineHeight: 0.9, padding: '26px 42px 8px', whiteSpace: 'nowrap', boxShadow: `14px 14px 0 ${c.navy}`}}>{text}</div>; }
  if (kind === 'soft') return <div style={{opacity: out, display: 'inline-block', background: 'rgba(10,22,40,.88)', borderBottom: `8px solid ${c.gold}`, padding: '14px 40px 24px', fontFamily: 'Corm', fontStyle: 'italic', fontSize: 104, lineHeight: 1, color: c.cream, whiteSpace: 'nowrap'}}>{text.split(' ').map((w, i) => { const p = sp(f, i * 4, 17, 190); return <span key={i} style={{display: 'inline-block', marginRight: '.22em', opacity: Math.min(1, p), transform: `translateY(${(1 - p) * 44}px)`, color: /LOVE|out/.test(w) ? c.bright : undefined}}>{w}</span>; })}</div>;
  return <div style={{opacity: out, display: 'inline-flex', transform: `skewX(-9deg) translateX(${(1 - sp(f, 0, 18, 230)) * -500}px)`, boxShadow: '0 24px 60px rgba(4,10,22,.45)'}}><div style={{width: 22, background: c.gold}} /><div style={{background: c.navy, color: c.cream, fontFamily: 'Bebas', fontSize: text.length > 20 ? 112 : 132, lineHeight: 1, padding: '20px 40px 4px', whiteSpace: 'nowrap'}}>{text.split(' ').map((w, i) => <span key={i} style={{display: 'inline-block', transform: 'skewX(9deg)', marginRight: '.24em', color: /[A-Z]{3}|big/.test(w) ? c.bright : undefined, opacity: interpolate(f, [i * 3, i * 3 + 4], [0, 1], cl)}}>{w}</span>)}</div></div>;
};

const Board: React.FC = () => { // scorebug
  const f = useCurrentFrame(); const p = sp(f, 6, 17, 170); const n = SAVES.filter((s) => f >= F(s)).length; const last = n ? F(SAVES[n - 1]) : -99; const hit = sp(f, last, 9, 260); const out = f >= F(17.45); const s = f / FPS; const away = Math.max(interpolate(s, [4.2, 4.33, 5.15, 5.35], [0, 1, 1, 0], cl), interpolate(s, [7.2, 7.4, 8.6, 8.8], [0, 1, 1, 0], cl));
  const cell = {fontFamily: 'Bebas', fontSize: 62, lineHeight: '84px', height: 78, padding: '0 24px', color: c.cream} as const;
  return <div style={{position: 'absolute', top: 236, width: 1080, display: 'flex', justifyContent: 'center', transform: `translateY(${(1 - p) * -460}px)`, opacity: 1 - away}}><div style={{display: 'flex', transform: `translateY(${away * -90}px)`, boxShadow: '0 18px 44px rgba(4,10,22,.5)', border: `3px solid ${c.gold}`}}>
    <div style={{...cell, background: c.gold, color: c.navy}}>OLAF</div><div style={{...cell, background: c.navy, color: c.bright, minWidth: 44, textAlign: 'center', transform: n ? `scale(${1 + Math.max(0, 1 - hit) * 1.3})` : undefined}}>{n}</div>
    <div style={{...cell, background: c.light}}>FLOOR</div><div style={{...cell, background: c.navy, color: c.bright, minWidth: 44, textAlign: 'center'}}>{out ? 1 : 0}</div>
    <div style={{...cell, background: c.red, fontSize: 44}}>{f < F(15) ? 'LUNCH' : 'FINAL BITE'}</div></div></div>;
};
const Confetti: React.FC<{seed: string}> = ({seed}) => { const f = useCurrentFrame(); return <AbsoluteFill style={{pointerEvents: 'none'}}>{Array.from({length: 70}, (_, i) => { const s = i % 2 ? 1 : -1, v = 14 + random(seed + i) * 30, x = 540 - s * 600 + s * v * f * 0.95, y = 1250 - (26 + random(seed + 'y' + i) * 38) * f + 1.15 * f * f; return <div key={i} style={{position: 'absolute', left: x, top: y, width: 20, height: 30, background: [c.gold, c.cream, c.red, c.bright][i % 4], transform: `rotate(${f * (8 + i % 9) + i * 40}deg) scaleY(${Math.cos(f / 3 + i)})`}} />; })}</AbsoluteFill>; };
const Hearts: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill>{Array.from({length: 12}, (_, i) => { const t = (f - i * 2.4) / 42; if (t < 0 || t > 1) return null; return <svg key={i} width={90} height={84} viewBox="0 0 90 84" style={{position: 'absolute', left: 110 + random('h' + i) * 780 + Math.sin(t * 7 + i) * 26, top: 1180 - t * 760, opacity: Math.min(1, (1 - t) * 2.4), transform: `scale(${0.6 + random('k' + i) * 0.8})`}}><path d="M45 80C10 52 2 38 2 24 2 10 13 2 24 2c9 0 17 5 21 13C49 7 57 2 66 2c11 0 22 8 22 22 0 14-8 28-43 56z" fill={i % 3 ? c.red : c.bright} /></svg>; })}</AbsoluteFill>; };
const Wipe: React.FC = () => { const f = useCurrentFrame(); const x = interpolate(f, [0, 16], [-1900, 1500], cl); return <AbsoluteFill style={{overflow: 'hidden'}}><div style={{position: 'absolute', top: -60, height: 2040, left: x, width: 1300, transform: 'skewX(-14deg)', background: `linear-gradient(90deg, ${c.gold} 0 9%, ${c.navy} 9% 91%, ${c.gold} 91%)`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><span style={{fontFamily: 'Bebas', fontSize: 260, letterSpacing: 14, color: c.bright}}>EPIVAIL</span></div></AbsoluteFill>; };
const Intro: React.FC = () => { const f = useCurrentFrame(); const a = sp(f, 0, 15, 250), b = sp(f, 8, 15, 250), o = interpolate(f, [F(1.3), F(1.5)], [0, 1], {...cl, easing: Easing.in(Easing.cubic)}); return <div style={{position: 'absolute', top: 372, width: 1080, textAlign: 'center', transform: `translateX(${o * 1200}px)`}}>
  <div style={{transform: `skewX(-9deg) scale(${interpolate(a, [0, 1], [1.5, 1])})`, display: 'inline-block', background: c.navy, color: c.cream, fontFamily: 'Bebas', fontSize: 170, lineHeight: 0.9, padding: '24px 46px 6px'}}>ZE GOALKEEPER</div><br />
  <div style={{opacity: Math.min(1, b), transform: `translateY(${(1 - b) * 40}px)`, display: 'inline-block', background: c.gold, color: c.navy, fontFamily: 'Corm', fontStyle: 'italic', fontSize: 62, padding: '2px 34px 12px'}}>live from under ze high chair</div></div>; };
const Mark: React.FC = () => <div style={{position: 'absolute', top: 150, width: 1080, textAlign: 'center'}}><div style={{display: 'inline-block', background: 'rgba(10,22,40,.8)', border: `2px solid ${c.gold}`, borderRadius: 99, padding: '11px 30px', fontFamily: 'DM', fontSize: 27, color: c.cream}}><span style={{fontFamily: 'Bebas', color: c.bright, fontSize: 35, letterSpacing: 5, marginRight: 16, verticalAlign: -3}}>EPIVAIL</span>Charles Harrison - Mountain Area Leader Epique Colorado</div></div>;
const End: React.FC = () => { const f = useCurrentFrame(); const r = (at: number) => sp(f, at, 15, 230); const row = (at: number, l: string, v: string, hot = false) => <div style={{display: 'flex', justifyContent: 'space-between', width: 820, margin: '0 auto 16px', background: hot ? c.gold : c.light, color: hot ? c.navy : c.cream, fontFamily: 'Bebas', fontSize: 104, lineHeight: 1, padding: '20px 40px 4px', boxSizing: 'border-box', opacity: Math.min(1, r(at)), transform: `translateX(${(1 - r(at)) * (hot ? -700 : 700)}px)`}}><span>{l}</span><span>{v}</span></div>;
  return <AbsoluteFill style={{background: `radial-gradient(85% 60% at 50% 38%, ${c.light}, ${c.navy})`}}><div style={{position: 'absolute', top: 440, width: 1080, textAlign: 'center'}}>
    <div style={{fontFamily: 'Bebas', fontSize: 210, lineHeight: 0.9, color: c.cream, marginBottom: 40, transform: `scale(${interpolate(r(5), [0, 1], [1.7, 1])})`}}>FINAL SCORE</div>
    {row(12, 'OLAF', '2', true)}{row(18, 'FLOOR', '1 BEAN')}
    <div style={{fontFamily: 'Corm', fontStyle: 'italic', fontSize: 74, color: c.bright, marginTop: 34, opacity: Math.min(1, r(28))}}>Who cleans your floor?</div>
    <div style={{width: 620 * Math.min(1, r(34)), height: 4, background: c.gold, margin: '60px auto 46px'}} /><div style={{opacity: Math.min(1, r(38))}}><div style={{fontFamily: 'Bebas', fontSize: 120, letterSpacing: 16, color: c.gold, lineHeight: 1}}>EPIVAIL</div><div style={{fontFamily: 'DM', fontSize: 38, color: c.cream, marginTop: 14}}>Charles Harrison, Epique Area/Growth Leader</div></div>
  </div></AbsoluteFill>; };

const SFX: [number, string, number][] = [[0, 'whistle', 0.3], [0, 'stamp', 0.5], [1.3, 'whoosh', 0.45], [1.55, 'gasp', 0.5], [2.85, 'roar', 0.5], [2.85, 'chime', 0.2], [6.9, 'whoosh', 0.45], [8.45, 'roar', 0.42], [8.45, 'chime', 0.2], [13.4, 'pop', 0.35], [15.1, 'roll', 0.45], [17.0, 'boink', 0.6], [17.45, 'pop', 0.35], [20.75, 'whoosh', 0.55], [21.2, 'stamp', 0.6], [21.4, 'pop', 0.4], [21.6, 'pop', 0.4], [21.5, 'roar', 0.42]];
const Reel: React.FC = () => { const f = useCurrentFrame(); const t = f / FPS; const punch = SAVES.concat(1.55).reduce((a, s) => a + (t >= s ? 0.05 * Math.exp(-(t - s) * 7) : 0), 0);
  // tighter framing: keep his eyes clear of the scorebug, and keep the cheese jump to head and chest
  const crop = t >= 4.25 && t < 5.4 ? interpolate(t, [5.15, 5.4], [1.32, 1], cl) : interpolate(t, [8.0, 8.2, 9.05, 9.3], [1, 1.56, 1.56, 1], cl);
  return <AbsoluteFill style={{background: c.navy}}>
    <Sequence durationInFrames={F(CLIP)}><AbsoluteFill style={{transform: `scale(${(1 + punch) * crop})`, transformOrigin: '52% 0%'}}><OffthreadVideo src={staticFile('olaf.mp4')} volume={1.15} /></AbsoluteFill><AbsoluteFill style={{background: 'linear-gradient(180deg,rgba(10,22,40,.5),rgba(10,22,40,0) 22%,rgba(10,22,40,0) 62%,rgba(10,22,40,.45))'}} />
      {SAVES.map((s, i) => <Sequence key={s} from={F(s)} durationInFrames={60}><Confetti seed={'c' + i} /></Sequence>)}<Sequence from={F(13.3)} durationInFrames={72}><Hearts /></Sequence>
      <Sequence durationInFrames={F(1.5)}><Intro /></Sequence>
      {CUES.map((q) => <Sequence key={q[0]} from={F(q[0])} durationInFrames={F(q[1]) - F(q[0])}><div style={{position: 'absolute', top: 1370, width: 1080, textAlign: 'center'}}><Caption cue={q} /></div></Sequence>)}<Board /></Sequence>
    <Sequence from={F(END)}><End /></Sequence>
    <Sequence from={F(END) - 8} durationInFrames={16}><Wipe /></Sequence>{f < F(END) && <Mark />}
    <Audio src={staticFile('sfx/drums.wav')} volume={(x) => interpolate(x, [0, F(9.3), F(9.7), F(21), F(21.2), TOTAL - 20, TOTAL], [0.42, 0.42, 0, 0, 0.7, 0.7, 0], cl)} />
    <Audio src={staticFile('sfx/murmur.wav')} loop volume={(x) => interpolate(x, [0, F(9.5), F(10), F(15), F(16.6), F(16.7)], [0.34, 0.34, 0.1, 0.1, 0.26, 0], cl)} />
    {SFX.map(([a, s, v], i) => <Sequence key={i} from={F(a)} durationInFrames={110}><Audio src={staticFile(`sfx/${s}.wav`)} volume={v * 2.1} /></Sequence>)}
  </AbsoluteFill>; };
const Cover: React.FC<{sq?: boolean}> = ({sq}) => <AbsoluteFill style={{background: c.navy}}><AbsoluteFill style={{height: 1920, top: sq ? -330 : 0}}><Img src={staticFile('cover.jpg')} style={{width: 1080, height: 1920}} /></AbsoluteFill><AbsoluteFill style={{background: 'linear-gradient(180deg,rgba(10,22,40,.3),rgba(10,22,40,0) 30%,rgba(10,22,40,0) 55%,rgba(10,22,40,.7))'}} />
  <div style={{position: 'absolute', top: sq ? 700 : 1260, width: 1080, textAlign: 'center'}}><div style={{display: 'inline-block', transform: 'rotate(-4deg)', background: c.bright, color: c.navy, fontFamily: 'Bebas', fontSize: 196, lineHeight: 0.9, padding: '26px 44px 8px', boxShadow: `14px 14px 0 ${c.navy}`}}>ZE GOALKEEPER</div><br /><div style={{display: 'inline-block', background: c.navy, color: c.cream, fontFamily: 'Corm', fontStyle: 'italic', fontSize: 72, padding: '8px 36px 18px', marginTop: 22}}>No ham hits ze floor.</div></div>{!sq && <Mark />}</AbsoluteFill>;
registerRoot(() => <><Composition id="Reel" component={Reel} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} /><Still id="Cover" component={Cover} width={1080} height={1920} /><Still id="Square" component={() => <Cover sq />} width={1080} height={1080} /></>);
