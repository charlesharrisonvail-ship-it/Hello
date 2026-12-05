import React from 'react';
import {AbsoluteFill, Composition, Img, continueRender, delayRender, registerRoot, staticFile} from 'remotion';
const FACES: [string, string, string, string][] = [
  ['EV Cormorant', 'cormorant-garamond-latin-700-italic', '700', 'italic'],
  ['EV DM Sans', 'dm-sans-latin-700-normal', '700', 'normal'],
  ['EV Bebas', 'bebas-neue-latin-400-normal', '400', 'normal'],
];
const h = delayRender('fonts');
Promise.all(FACES.map(([fam, file, weight, style]) => new FontFace(fam, `url(${staticFile(`fonts/${file}.woff2`)})`, {weight, style}).load().then((l) => document.fonts.add(l)))).then(() => continueRender(h));
const c = {navy: '#0a1628', gold: '#c9a84c', goldBright: '#e8c66a', cream: '#f5f0e8'};
const sh = '0 6px 30px rgba(0,0,0,0.75), 0 2px 4px rgba(0,0,0,0.5)';
const Cover: React.FC<{square: boolean}> = ({square}) => (
  <AbsoluteFill style={{background: c.navy, overflow: 'hidden'}}>
    <Img src={staticFile('cover.jpg')} style={{position: 'absolute', width: 1080, height: 1920, top: square ? -200 : 120, filter: 'contrast(1.12) saturate(1.08)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,22,40,0.9) 0%, rgba(10,22,40,0.3) 32%, rgba(10,22,40,0.05) 60%, rgba(10,22,40,0.9) 100%)'}} />
    <div style={{position: 'absolute', top: square ? 40 : 70, right: square ? 44 : 60, fontFamily: 'EV Bebas', fontSize: 44, letterSpacing: '0.2em', color: c.gold, textShadow: sh}}>EPIVAIL</div>
    <div style={{position: 'absolute', top: square ? 80 : 220, width: '100%', textAlign: 'center'}}>
      <div style={{fontFamily: 'EV Bebas', fontSize: square ? 48 : 58, letterSpacing: '0.22em', color: c.goldBright, textShadow: sh}}>AUSTRIA · LAST NIGHT</div>
      <div style={{fontFamily: 'EV Bebas', fontSize: square ? 200 : 250, lineHeight: 0.92, color: c.cream, textShadow: sh}}>KRAMPUS</div>
    </div>
    <div style={{position: 'absolute', bottom: square ? 60 : 230, width: '100%', textAlign: 'center'}}>
      <div style={{fontFamily: 'EV Cormorant', fontStyle: 'italic', fontWeight: 700, fontSize: square ? 78 : 100, color: c.cream, textShadow: sh}}>why the <span style={{color: c.goldBright}}>beatings?</span></div>
    </div>
  </AbsoluteFill>
);
registerRoot(() => (<>
  <Composition id="CoverTall" component={Cover} defaultProps={{square: false}} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="CoverSquare" component={Cover} defaultProps={{square: true}} durationInFrames={1} fps={30} width={1080} height={1080} />
</>));
