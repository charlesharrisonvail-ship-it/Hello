import React from 'react';
import {AbsoluteFill, Audio, Composition, Easing, Img, OffthreadVideo, Sequence, Still, continueRender, delayRender, interpolate, random, registerRoot, spring, staticFile, useCurrentFrame} from 'remotion';

const h = delayRender('fonts');
Promise.all([['Bebas', 'bebas'], ['Corm', 'corm'], ['DM', 'dm']].map(([n, f]) => new FontFace(n, `url(${staticFile(f + '.woff2')})`).load().then((x) => (document as any).fonts.add(x)))).then(() => continueRender(h));

const c = {navy: '#0a1628', mid: '#0f1f3d', light: '#172847', gold: '#c9a84c', bright: '#e8c66a', cream: '#f5f0e8', red: '#c8352b', ice: '#dfeaf6'};
const FPS = 30, BEAT = 0.4633;
const F = (b: number) => Math.round(b * BEAT * FPS);
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const sp = (frame: number, at: number, damping = 13, stiffness = 210) => spring({frame: frame - at, fps: FPS, config: {damping, stiffness, mass: 0.8}});
// scene starts, in beats
const S = {news: 0, board: 7, how: 19, stat: 31, olaf: 37, line: 44, end: 52, total: 61};
export const TOTAL = F(S.total);

const Slam: React.FC<{at: number; children: React.ReactNode; size: number; color?: string; from?: number; style?: React.CSSProperties}> = ({at, children, size, color = c.cream, from = 2.4, style}) => {
  const f = useCurrentFrame(); const p = sp(f, at, 15, 260);
  return <div style={{fontFamily: 'Bebas', fontSize: size, lineHeight: 0.9, color, letterSpacing: 1, transform: `scale(${interpolate(p, [0, 1], [from, 1])})`, opacity: interpolate(f, [at, at + 3], [0, 1], cl), textShadow: '0 10px 34px rgba(4,10,22,.55)', whiteSpace: 'nowrap', ...style}}>{children}</div>;
};
const Script: React.FC<{at: number; children: string; size: number; color?: string; style?: React.CSSProperties}> = ({at, children, size, color = c.bright, style}) => {
  const f = useCurrentFrame();
  return <div style={{fontFamily: 'Corm', fontStyle: 'italic', fontSize: size, lineHeight: 1.05, color, textShadow: '0 4px 22px rgba(4,10,22,.7)', ...style}}>
    {children.split(' ').map((w, i) => { const p = sp(f, at + i * 2, 18, 170); return <span key={i} style={{display: 'inline-block', marginRight: '.24em', opacity: Math.min(1, p), transform: `translateY(${(1 - p) * 38}px) rotate(${(1 - p) * 5}deg)`}}>{w}</span>; })}
  </div>;
};
const Snow: React.FC<{n: number; speed?: number; seed?: string; opacity?: number}> = ({n, speed = 1, seed = 's', opacity = 0.9}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{opacity}}>{Array.from({length: n}, (_, i) => {
    const r = random(seed + i), z = 0.35 + random(seed + 'z' + i) ** 2 * 1.5;
    const y = ((random(seed + 'y' + i) * 2000 + f * (6 + 9 * z) * speed) % 2000) - 40;
    return <div key={i} style={{position: 'absolute', left: r * 1140 - 30 + Math.sin(f / 22 + i) * 22 * z, top: y, width: 9 * z, height: 9 * z, borderRadius: 99, background: '#fff', opacity: 0.45 + 0.4 * random(seed + 'o' + i), filter: z > 1.4 ? 'blur(2px)' : undefined}} />;
  })}</AbsoluteFill>;
};
const Bank: React.FC<{level: number}> = ({level}) => { // snow piling up at the bottom through the whole reel
  const top = 1920 - level;
  const path = (o: number, a: number) => { let d = `M0 1920 L0 ${top + o}`; for (let x = 0; x <= 1080; x += 60) d += ` L${x} ${top + o + Math.sin(x / 150 + a) * 26 + Math.sin(x / 61 + a * 3) * 9}`; return d + ' L1080 1920 Z'; };
  return <svg width={1080} height={1920} style={{position: 'absolute'}}><path d={path(-34, 1)} fill="#bfd2e8" /><path d={path(0, 2.6)} fill="#e6eff9" /><path d={path(46, 4.4)} fill="#ffffff" /></svg>;
};

const News: React.FC = () => {
  const f = useCurrentFrame(); const p = sp(f, 0, 14, 230);
  const fl = interpolate(f, [F(6.4), F(7)], [0, 1], {...cl, easing: Easing.in(Easing.cubic)});
  return <AbsoluteFill style={{background: c.navy}}>
    <AbsoluteFill style={{transform: `scale(${1.24 + f * 0.0009})`, transformOrigin: '50% 78%', filter: 'brightness(.72) saturate(1.1)'}}><OffthreadVideo src={staticFile('vail.mp4')} muted /></AbsoluteFill>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,22,40,.75), rgba(10,22,40,.05) 35%, rgba(10,22,40,.2) 65%, rgba(10,22,40,.9))'}} />
    <Snow n={70} />
    <div style={{position: 'absolute', left: 60, top: 640, width: 960, transform: `perspective(1400px) translateY(${(1 - p) * -900 - fl * 1500}px) rotate(${interpolate(p, [0, 1], [-14, -2.2]) + fl * 12}deg)`}}>
      <div style={{background: c.cream, padding: '34px 44px 40px', boxShadow: '0 50px 110px rgba(0,0,0,.6)', borderTop: `16px solid ${c.gold}`}}>
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: 'DM', fontSize: 27, letterSpacing: 3, color: c.navy, borderBottom: `4px double ${c.navy}`, paddingBottom: 14}}><span>MOUNTAIN NEWS</span><span>DEC 2026</span></div>
        <Slam at={5} size={184} color={c.navy} from={1.5} style={{textShadow: 'none', marginTop: 26}}>VAIL IS CLOUD</Slam>
        <Slam at={F(1)} size={184} color={c.navy} from={1.5} style={{textShadow: 'none'}}>SEEDING AGAIN</Slam>
        <div style={{position: 'relative', marginTop: 22, display: 'inline-block', padding: '4px 20px 10px'}}>
          <div style={{position: 'absolute', inset: 0, background: c.bright, transformOrigin: 'left', transform: `scaleX(${interpolate(f, [F(2.4), F(3.2)], [0, 1], {...cl, easing: Easing.out(Easing.cubic)})})`}} />
          <div style={{position: 'relative', fontFamily: 'Corm', fontStyle: 'italic', fontSize: 74, color: c.navy, opacity: interpolate(f, [F(2), F(2.6)], [0, 1], cl)}}>First time since 2020</div>
        </div>
      </div>
    </div>
  </AbsoluteFill>;
};

const CloudShape: React.FC<{fill: string; w: number}> = ({fill, w}) => <svg width={w} viewBox="0 0 400 220" style={{display: 'block', overflow: 'visible'}}><g fill={fill}><circle cx="110" cy="130" r="70" /><circle cx="190" cy="90" r="86" /><circle cx="280" cy="122" r="74" /><rect x="60" y="130" width="290" height="72" rx="36" /></g></svg>;
const Tag: React.FC<{children: string}> = ({children}) => <div style={{position: 'absolute', top: -34, left: 34, background: c.red, color: c.cream, fontFamily: 'Bebas', fontSize: 52, padding: '6px 24px 0', letterSpacing: 3, zIndex: 2, boxShadow: '0 8px 20px rgba(0,0,0,.4)'}}>{children}</div>;
const Pin: React.FC<{x: number; y: number}> = ({x, y}) => <div style={{position: 'absolute', left: x - 19, top: y - 19, width: 38, height: 38, borderRadius: 99, background: `radial-gradient(circle at 35% 30%, #ff9a8e, ${c.red} 60%)`, boxShadow: '0 10px 14px rgba(0,0,0,.5)'}} />;

const Board: React.FC = () => {
  const f = useCurrentFrame(); const a = sp(f, 2), b = sp(f, F(3)); const st = interpolate(f, [F(6), F(7)], [0, 1], {...cl, easing: Easing.inOut(Easing.cubic)});
  const stampP = sp(f, F(9.5), 16, 320);
  const shake = f >= F(9.5) && f < F(9.5) + 8 ? Math.sin(f * 2.6) * (8 - (f - F(9.5))) * 1.6 : 0;
  return <AbsoluteFill style={{background: `radial-gradient(80% 55% at 50% 42%, ${c.light}, ${c.navy})`}}>
    <svg width={1080} height={1920} style={{position: 'absolute', opacity: 0.13}}>{Array.from({length: 19}, (_, i) => <line key={'v' + i} x1={i * 60} x2={i * 60} y1={0} y2={1920} stroke={c.gold} />)}{Array.from({length: 33}, (_, i) => <line key={i} y1={i * 60} y2={i * 60} x1={0} x2={1080} stroke={c.gold} />)}</svg>
    <AbsoluteFill style={{transform: `scale(${1 + f * 0.00032}) translateX(${shake}px)`}}>
      <div style={{position: 'absolute', left: 70, top: 330, width: 430, transform: `translateX(${(1 - a) * -700}px) rotate(${interpolate(a, [0, 1], [-25, -4])}deg)`}}>
        <Tag>EXHIBIT A</Tag>
        <div style={{background: '#060d19', borderRadius: 52, padding: 16, border: `3px solid ${c.gold}`, boxShadow: '0 40px 80px rgba(0,0,0,.6)'}}>
          <div style={{height: 590, borderRadius: 38, overflow: 'hidden', position: 'relative', background: 'linear-gradient(180deg,#2b4f86,#7fa6d3)'}}>
            {[1, 2, 3, 4].map((n, i) => <Img key={n} src={staticFile(`first${n}.jpg`)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: interpolate(f, [F(i * 2) - 5, F(i * 2)], [i ? 0 : 1, 1], cl), transform: `scale(${1.04 + f * 0.0009})`}} />)}
            <AbsoluteFill style={{background: 'linear-gradient(180deg,rgba(10,22,40,0) 50%,rgba(10,22,40,.92))'}} />
            <div style={{position: 'absolute', bottom: 34, width: '100%', textAlign: 'center', fontFamily: 'Bebas', fontSize: 84, lineHeight: 1, color: c.cream}}>YES <span style={{fontFamily: 'Corm', fontStyle: 'italic', fontSize: 58}}>or</span> NO?</div>
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 540, top: 400, width: 480}}>
<Slam at={F(0.6)} size={122}>I ASKED ONE</Slam><Slam at={F(1.1)} size={156} color={c.bright}>QUESTION</Slam><Script at={F(1.6)} size={66} color={c.cream} style={{marginTop: 14}}>Should Vail fund it again?</Script>
      </div>
      <div style={{position: 'absolute', left: 120, top: 1075, width: 860, transform: `translateX(${(1 - b) * 1100}px) rotate(${interpolate(b, [0, 1], [22, 2.5])}deg)`}}>
        <Tag>EXHIBIT B</Tag>
        <div style={{background: 'linear-gradient(120deg,#f8f3e6,#e4ecdf)', border: `3px solid ${c.navy}`, outline: '2px solid #b9c7b4', outlineOffset: -16, padding: '52px 44px 34px', height: 340, boxSizing: 'border-box', color: c.navy, boxShadow: '0 40px 80px rgba(0,0,0,.6)', position: 'relative'}}>
          <div style={{fontFamily: 'DM', fontSize: 27, letterSpacing: 2}}>FROM: VAIL RESORTS</div>
          <div style={{fontFamily: 'Corm', fontStyle: 'italic', fontSize: 62, borderBottom: `3px solid ${c.navy}`, marginTop: 14, width: 480}}><span style={{fontFamily: 'DM', fontStyle: 'normal', fontSize: 24}}>PAY TO  </span>The Clouds</div>
          <div style={{position: 'absolute', right: 44, top: 98, border: `4px solid ${c.navy}`, fontFamily: 'Bebas', fontSize: 62, padding: '6px 18px 0', background: '#fff'}}>$ SHHH</div>
          <div style={{fontFamily: 'Corm', fontStyle: 'italic', fontSize: 52, marginTop: 26}}><span style={{fontFamily: 'DM', fontStyle: 'normal', fontSize: 24}}>MEMO  </span>Snow, please.</div>
        </div>
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute'}}><path d="M420 322 C 1000 520, 180 900, 560 1078" fill="none" stroke={c.red} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - st} opacity={st > 0 ? 1 : 0} /></svg>
      {f > 8 && <Pin x={420} y={322} />}{f >= F(7) && <Pin x={560} y={1078} />}
      {f >= F(7.3) && <AbsoluteFill style={{background: `rgba(10,22,40,${interpolate(f, [F(7.3), F(8)], [0, 0.8], cl)})`}} />}
      {f >= F(7.3) && <div style={{position: 'absolute', top: 660, width: 1080, textAlign: 'center'}}><Slam at={F(7.5)} size={212} style={{display: 'inline-block'}}>COINCIDENCE?</Slam></div>}
      {f >= F(9.5) && <div style={{position: 'absolute', top: 950, width: 1080, display: 'flex', justifyContent: 'center'}}><div style={{transform: `rotate(-8deg) scale(${interpolate(stampP, [0, 1], [3.2, 1])})`, opacity: Math.min(1, stampP * 3), border: `12px solid ${c.red}`, background: 'rgba(245,240,232,.95)', color: c.red, fontFamily: 'Bebas', fontSize: 200, lineHeight: 0.9, padding: '26px 46px 8px', letterSpacing: 6}}>PROBABLY.</div></div>}
    </AbsoluteFill>
  </AbsoluteFill>;
};

const How: React.FC = () => {
  const f = useCurrentFrame(); const s2 = F(4), s3 = F(8);
  const grow = interpolate(f, [s2 - 10, s3], [0.62, 1.14], {...cl, easing: Easing.inOut(Easing.cubic)});
  const dark = interpolate(f, [s2, s3], [0, 1], cl);
  const step = (at: number, end: number, n: string, big: string, small: string) => f >= at && f < end && <div key={n} style={{position: 'absolute', left: 70, top: 300, opacity: interpolate(f, [end - 5, end], [1, 0], cl), transform: `translateX(${interpolate(f, [end - 5, end], [0, -120], cl)}px)`}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 28}}><div style={{width: 118, height: 118, borderRadius: 99, background: c.gold, color: c.navy, fontFamily: 'Bebas', fontSize: 98, textAlign: 'center', lineHeight: '130px', transform: `scale(${sp(f, at, 9)}) rotate(${(1 - sp(f, at, 9)) * -160}deg)`}}>{n}</div><Slam at={at + 3} size={168} from={1.7}>{big}</Slam></div>
    <Script at={at + 10} size={72} style={{marginTop: 18}}>{small}</Script></div>;
  const flame = 1 + Math.sin(f * 1.3) * 0.13 + Math.sin(f * 2.9) * 0.08;
  return <AbsoluteFill style={{background: 'linear-gradient(180deg,#0a1628 0%,#1b3459 46%,#5d7fa9 78%)'}}>
    <svg width={1080} height={1920} style={{position: 'absolute', transform: `translateY(${f * -0.18}px) scale(1.04)`}}>
      <path d="M0 1380 L170 1190 L300 1290 L470 1080 L640 1270 L800 1130 L1080 1370 L1080 1920 L0 1920Z" fill="#33547f" /><path d="M470 1080 L402 1164 L436 1150 L468 1184 L502 1152 L548 1167Z M170 1190 L122 1244 L176 1232 L222 1230Z M800 1130 L738 1184 L800 1174 L862 1182Z" fill="#dfeaf6" />
      <path d="M0 1560 L260 1420 L520 1530 L800 1390 L1080 1510 L1080 1920 L0 1920Z" fill="#152a4c" />
      {Array.from({length: 26}, (_, i) => { const x = i * 44 - 10, y = 1610 + Math.sin(i * 2.1) * 36, k = 50 + random('t' + i) * 60; return <path key={i} d={`M${x} ${y} l${k * 0.34} ${k * 1.5} l${-k * 0.68} 0Z`} fill="#0b1a31" />; })}
      <path d="M0 1690 Q540 1590 1080 1690 L1080 1920 L0 1920Z" fill="#dfeaf6" />
    </svg>
    {/* burner */}
    <div style={{position: 'absolute', left: 225, top: 1345, width: 130, height: 300}}>
      <div style={{position: 'absolute', left: 35, bottom: 210, width: 60, height: 100 * flame, background: `radial-gradient(60% 70% at 50% 75%, #fff6cf, ${c.bright} 45%, #e8772e 80%)`, borderRadius: '50% 50% 45% 45% / 70% 70% 30% 30%', filter: 'drop-shadow(0 0 34px #e8a03e)'}} />
      <div style={{position: 'absolute', left: 25, top: 88, width: 80, height: 34, background: c.gold, borderRadius: 8}} /><div style={{position: 'absolute', left: 53, top: 120, width: 24, height: 130, background: '#9fb0c6'}} /><div style={{position: 'absolute', left: 0, top: 205, width: 130, height: 96, background: '#40587c', borderRadius: 14, border: `4px solid ${c.gold}`}} />
    </div>
    {/* silver iodide rising into the storm */}
    {Array.from({length: 90}, (_, i) => { const birth = 6 + i * 1.5, t = (f - birth) / 58; if (t < 0 || t > 1) return null; const e = Easing.inOut(Easing.quad)(t); const x = 290 + e * (250 + (random('x' + i) - 0.5) * 460) + Math.sin(t * 9 + i) * 22, y = 1370 - e * 480; return <div key={i} style={{position: 'absolute', left: x, top: y, width: 15, height: 15, transform: `rotate(45deg) scale(${1 - t * 0.35})`, background: i % 3 ? c.bright : '#fff', boxShadow: `0 0 16px ${c.bright}`, opacity: Math.min(1, (1 - t) * 5)}} />; })}
    {f >= s3 - 14 && Array.from({length: 150}, (_, i) => { const st = s3 - 14 + random('d' + i) * 26, k = 9 + random('k' + i) * 9, y = 900 + (((f - st) * k) % 900); if (f < st) return null; const z = 8 + random('m' + i) * 14; return <div key={i} style={{position: 'absolute', left: 90 + random('n' + i) * 900 + Math.sin(f / 14 + i) * 14, top: y, width: z, height: z, borderRadius: 20, background: '#fff', opacity: 0.95}} />; })}
    <div style={{position: 'absolute', left: 540, top: 850, transform: `translate(-50%,-50%) scale(${grow}) translateY(${Math.sin(f / 14) * 8}px)`}}>
      <div style={{position: 'relative', filter: 'drop-shadow(0 34px 40px rgba(5,12,26,.45))'}}><CloudShape fill="#f3f7fc" w={800} /><div style={{position: 'absolute', inset: 0, opacity: dark}}><CloudShape fill="#8ea6c4" w={800} /></div><div style={{position: 'absolute', left: 60, top: -26, transform: 'scale(.86)', opacity: 0.95 - dark * 0.72}}><CloudShape fill="#ffffff" w={740} /></div></div>
    </div>
    {step(0, s2, '1', 'LIGHT IT UP', 'Burners send up silver iodide.')}
    {step(s2, s3, '2', 'FIND A STORM', 'Ice grabs onto every speck.')}
    {step(s3, F(12) + 9, '3', 'LET IT SNOW', 'And then a little extra.')}
  </AbsoluteFill>;
};

const Stat: React.FC = () => {
  const f = useCurrentFrame(); const r = interpolate(f, [0, F(2)], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const hit = sp(f, F(2), 10, 260); const lo = Math.round(8 * r), hi = Math.round(12 * r);
  return <AbsoluteFill style={{background: `radial-gradient(80% 55% at 50% 40%, #24446f, ${c.navy})`}}>
    <Snow n={150} speed={1.7} seed="st" />
    <div style={{position: 'absolute', top: 470, width: 1080, textAlign: 'center'}}>
      <div style={{fontFamily: 'Bebas', fontSize: 400, lineHeight: 0.86, color: c.bright, whiteSpace: 'nowrap', transform: `scale(${1 + (f >= F(2) ? (1 - hit) * 0.16 : 0)})`, textShadow: '0 20px 60px rgba(0,0,0,.5)', fontVariantNumeric: 'tabular-nums'}}>{lo}-{hi}%</div>
      <Slam at={F(2)} size={176} style={{display: 'inline-block', marginTop: 24}}>MORE SNOW</Slam>
      <Script at={F(2.7)} size={78} color={c.cream} style={{marginTop: 14}}>from a seeded storm, roughly.</Script>
    </div>
  </AbsoluteFill>;
};

const Olaf: React.FC = () => {
  const f = useCurrentFrame(); const w = F(S.line - S.olaf);
  const z = interpolate(f, [0, w], [1.02, 1.1]);
  return <AbsoluteFill style={{background: '#fff'}}>
    <AbsoluteFill style={{transform: `scale(${z})`, transformOrigin: '60% 40%'}}><OffthreadVideo src={staticFile('olaf.mp4')} startFrom={2} playbackRate={0.68} muted /></AbsoluteFill>
    <Snow n={60} seed="o" />
    <div style={{position: 'absolute', top: 1190, width: 1080, textAlign: 'center'}}>
      <div style={{position: 'relative', display: 'inline-block', transform: `rotate(-3deg) scale(${interpolate(sp(f, F(2.5), 14, 260), [0, 1], [2.6, 1])})`, opacity: interpolate(f, [F(2.5), F(2.5) + 3], [0, 1], cl), background: c.navy, borderBottom: `14px solid ${c.gold}`, padding: '30px 44px 10px', boxShadow: '0 40px 80px rgba(10,22,40,.45)'}}>
        <div style={{fontFamily: 'Bebas', fontSize: 176, lineHeight: 0.9, color: c.cream, whiteSpace: 'nowrap'}}>YOU'RE WELCOME</div>
      </div>
      <Script at={F(4)} size={86} color={c.navy} style={{marginTop: 26, textShadow: '0 0 24px #fff, 0 0 10px #fff'}}>Love, Charles & Olaf</Script>
    </div>
    <AbsoluteFill style={{background: '#fff', opacity: interpolate(f, [0, 9], [1, 0], cl)}} />
  </AbsoluteFill>;
};
// Professor Olaf clip and his approved HeyGen voice; words timed from the finished audio
const WORDS: [number, string][] = [[0.08, 'He has...'], [0.9, 'how you say...'], [1.62, 'a PROBLEM.'], [2.68, 'PROST!']];
const Line: React.FC = () => {
  const f = useCurrentFrame(); const cur = WORDS.filter(([a]) => f >= Math.round(a * FPS)).length - 1; const [at, word] = WORDS[Math.max(0, cur)]; const big = cur >= 2;
  const p = sp(f, Math.round(at * FPS), 14, 280);
  return <AbsoluteFill><AbsoluteFill style={{transform: `scale(${1.02 + f * 0.0005})`, transformOrigin: '50% 35%'}}><OffthreadVideo src={staticFile('talk2.mp4')} startFrom={30} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></AbsoluteFill>
    <Snow n={40} seed="l" />
    <div style={{position: 'absolute', top: 262, width: 1080, textAlign: 'center'}}><span style={{fontFamily: 'Corm', fontStyle: 'italic', fontSize: 62, color: c.cream, background: 'rgba(10,22,40,.82)', padding: '6px 30px 14px'}}>Olaf, on Charles taking credit</span></div>
    {cur >= 0 && <div style={{position: 'absolute', top: 1290, width: 1080, textAlign: 'center'}}><div style={{display: 'inline-block', fontFamily: 'Bebas', fontSize: big ? 210 : 150, lineHeight: 0.92, color: big ? c.navy : c.cream, background: big ? c.bright : c.navy, borderBottom: big ? 'none' : `10px solid ${c.gold}`, padding: '22px 34px 8px', opacity: Math.min(1, p * 2), transform: `scale(${interpolate(p, [0, 1], [big ? 1.8 : 1.2, 1])}) rotate(${big ? -3 : 0}deg)`, boxShadow: '0 30px 70px rgba(10,22,40,.5)'}}>{word}</div></div>}
  </AbsoluteFill>;
};

const End: React.FC = () => {
  const f = useCurrentFrame(); const p = interpolate(f, [0, 12], [0, 1], {...cl, easing: Easing.out(Easing.cubic)}); const ln = interpolate(f, [F(2.4), F(3.6)], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  return <AbsoluteFill style={{background: `radial-gradient(85% 60% at 50% 38%, ${c.light}, ${c.navy})`, clipPath: `inset(${(1 - p) * 100}% 0 0 0)`}}>
    <Snow n={110} seed="e" speed={0.7} />
    <div style={{position: 'absolute', top: 480, width: 1080, textAlign: 'center'}}>
      <Slam at={6} size={232} style={{display: 'block'}}>NOW TAKING</Slam><Slam at={F(1)} size={164} color={c.bright} style={{display: 'block', marginTop: 8}}>POWDER REQUESTS</Slam>
      <Script at={F(1.8)} size={84} color={c.cream} style={{marginTop: 24}}>Drop yours in the comments.</Script>
      <div style={{width: 620 * ln, height: 4, background: c.gold, margin: '70px auto 54px'}} />
      <div style={{opacity: ln, transform: `translateY(${(1 - ln) * 30}px)`}}><div style={{fontFamily: 'Bebas', fontSize: 120, letterSpacing: 16, color: c.gold, lineHeight: 1}}>EPIVAIL</div><div style={{fontFamily: 'DM', fontSize: 38, color: c.cream, marginTop: 14}}>Charles Harrison, Epique Area/Growth Leader</div></div>
    </div>
    <Bank level={210} />
  </AbsoluteFill>;
};

const Mark: React.FC = () => <div style={{position: 'absolute', top: 150, width: 1080, textAlign: 'center'}}><div style={{display: 'inline-block', background: 'rgba(10,22,40,.78)', border: `2px solid ${c.gold}`, borderRadius: 99, padding: '13px 30px', fontFamily: 'DM', fontSize: 28, color: c.cream}}><span style={{fontFamily: 'Bebas', color: c.bright, fontSize: 36, letterSpacing: 5, marginRight: 16, verticalAlign: -3}}>EPIVAIL</span>Charles Harrison - Mountain Area Leader Epique Colorado</div></div>;

const SFX: [number, string, number][] = [[0, 'whoosh', 0.5], [0.35, 'boom', 0.55], [1, 'stamp', 0.45], [6.5, 'whoosh', 0.6], [7.6, 'pop', 0.3], [8.1, 'pop', 0.3], [10, 'whoosh', 0.5], [13, 'twang', 0.5], [14.5, 'boom', 0.5], [16.5, 'stamp', 1], [19, 'whoosh', 0.5], [19.2, 'hiss', 0.35], [23, 'pop', 0.5], [27, 'pop', 0.5], [27.3, 'chime', 0.35], ...Array.from({length: 8}, (_, i) => [31 + i * 0.25, 'tick', 0.5] as [number, string, number]), [33, 'boom', 0.8], [36.9, 'whump', 1], [39.5, 'boom', 0.9], [41, 'chime', 0.3], [52, 'whoosh', 0.6], [52.4, 'stamp', 0.5], [53, 'stamp', 0.6], [54.4, 'chime', 0.35]];

const Reel: React.FC = () => {
  const f = useCurrentFrame(); const seq = (k: keyof typeof S, n: keyof typeof S, el: React.ReactNode, extra = 0) => <Sequence from={F(S[k])} durationInFrames={F(S[n]) - F(S[k]) + extra}>{el}</Sequence>;
  const level = interpolate(f, [0, F(7), F(19), F(31), F(35.6), F(37)], [20, 80, 160, 260, 380, 2100], cl);
  return <AbsoluteFill style={{background: c.navy}}>
    {seq('board', 'how', <Board />)}{seq('news', 'board', <News />)}{seq('how', 'stat', <How />)}{seq('stat', 'olaf', <Stat />)}{seq('olaf', 'line', <Olaf />)}{seq('line', 'end', <Line />, 14)}
    {f < F(37) && <Bank level={level} />}
    {seq('end', 'total', <End />)}
    {f < F(S.end) && <Mark />}
    <Sequence durationInFrames={F(38)}><Audio src={staticFile('music.wav')} volume={(x) => interpolate(x, [0, F(7.3), F(7.6), F(10.6), F(11), F(36.7), F(37.2)], [0.6, 0.6, 0.16, 0.16, 0.6, 0.6, 0], cl)} /></Sequence>
    <Sequence from={F(S.end) - 3}><Audio src={staticFile('music.wav')} startFrom={F(50) - 3} volume={(x) => interpolate(x, [0, 9, F(5), F(9)], [0, 0.6, 0.6, 0], cl)} /></Sequence>
    <Sequence from={F(7.7)} durationInFrames={50}><Audio src={staticFile('ask.wav')} volume={1.5} /></Sequence>
    <Sequence from={F(S.line)} durationInFrames={F(8)}><Audio src={staticFile('olafline.wav')} volume={1.25} /></Sequence>
    {SFX.map(([b, s, v], i) => <Sequence key={i} from={F(b)} durationInFrames={100}><Audio src={staticFile(`sfx/${s}.wav`)} volume={v} /></Sequence>)}
  </AbsoluteFill>;
};
const Cover: React.FC<{sq?: boolean}> = ({sq}) => <AbsoluteFill style={{background: '#fff'}}>
  <AbsoluteFill style={{height: 1920, top: sq ? -250 : 0}}><OffthreadVideo src={staticFile('olaf.mp4')} startFrom={34} muted /></AbsoluteFill>
  <div style={{position: 'absolute', top: sq ? 640 : 1130, width: 1080, textAlign: 'center'}}><div style={{display: 'inline-block', transform: 'rotate(-3deg)', background: c.navy, borderBottom: `14px solid ${c.gold}`, padding: '26px 40px 8px', boxShadow: '0 40px 80px rgba(10,22,40,.45)'}}><div style={{fontFamily: 'Bebas', fontSize: 92, color: c.bright, lineHeight: 1}}>CLOUD SEEDING IS BACK</div><div style={{fontFamily: 'Bebas', fontSize: 176, lineHeight: 0.92, color: c.cream}}>YOU'RE WELCOME</div></div></div>
  {!sq && <Mark />}
</AbsoluteFill>;
registerRoot(() => <><Composition id="Reel" component={Reel} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} /><Still id="Cover" component={Cover} width={1080} height={1920} /><Still id="Square" component={() => <Cover sq />} width={1080} height={1080} /></>);
