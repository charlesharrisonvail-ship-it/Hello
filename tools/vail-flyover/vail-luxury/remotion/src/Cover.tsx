import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import '@fontsource/bebas-neue/400.css';
import '@fontsource/cormorant-garamond/700-italic.css';
import '@fontsource/dm-sans/700.css';
import '@fontsource/dm-sans/900.css';

const c = {navy: '#0a1628', gold: '#c9a84c', goldBright: '#e8c66a', goldDim: '#8a6f2e', cream: '#f5f0e8', red: '#b3261e'};
// Lofty thumbnail 1280×720 (title top-left, italic subtitle, name pill bottom-left, red badge bottom-right).
export const Cover: React.FC<{frame: number}> = ({frame}) => (
  <AbsoluteFill style={{background: c.navy}}>
    <Img src={staticFile(`fr/f${String(frame).padStart(5, '0')}.jpg`)} style={{position: 'absolute', width: 1280, height: 2276, top: -900}} />
    <AbsoluteFill style={{background: 'linear-gradient(100deg, rgba(10,22,40,0.92) 0%, rgba(10,22,40,0.6) 42%, rgba(10,22,40,0) 70%)'}} />
    <div style={{position: 'absolute', left: 56, top: 48}}>
      <div style={{fontFamily: 'Bebas Neue', fontSize: 52, letterSpacing: '0.16em', color: c.cream}}>VAIL'S MOST EXPENSIVE</div>
      <div style={{fontFamily: 'Bebas Neue', fontSize: 190, lineHeight: 0.85, color: c.goldBright, letterSpacing: '0.03em'}}>HOMES</div>
      <div style={{fontFamily: 'Cormorant Garamond', fontStyle: 'italic', fontWeight: 700, fontSize: 68, color: c.cream, marginTop: 4}}>from the sky</div>
    </div>
    <div style={{position: 'absolute', left: 56, bottom: 44, background: 'rgba(10,22,40,0.88)', border: `2px solid ${c.gold}`, borderRadius: 999,
      padding: '10px 28px', fontFamily: 'DM Sans', fontWeight: 700, fontSize: 26, color: c.cream}}>Charles Harrison - Epique Colorado - Area Leader</div>
    <div style={{position: 'absolute', right: 44, bottom: 44, background: c.red, borderRadius: 14, padding: '12px 24px',
      fontFamily: 'DM Sans', fontWeight: 900, fontSize: 30, color: '#fff', boxShadow: '0 8px 24px rgba(0,0,0,0.45)'}}>▶ 6 neighborhoods · top sales</div>
    <div style={{position: 'absolute', top: 40, right: 48, fontFamily: 'Bebas Neue', fontSize: 40, letterSpacing: '0.2em', color: c.gold, textShadow: '0 2px 12px rgba(0,0,0,0.6)'}}>EPIVAIL</div>
  </AbsoluteFill>
);
