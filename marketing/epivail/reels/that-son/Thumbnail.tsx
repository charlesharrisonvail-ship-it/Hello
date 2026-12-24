import React from 'react';
import {AbsoluteFill, Img, Still, staticFile} from 'remotion';
import {brand as c} from './effects/kit';
import {Big, Script, FOIL} from './Reel';
const Square: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(180deg,#1d3a70,#0a1628 85%)', overflow: 'hidden'}}>
  <div style={{position: 'absolute', left: 700 - 1200, top: 640 - 1200, width: 2400, height: 2400, opacity: 0.35, background: 'repeating-conic-gradient(rgba(232,198,106,.5) 0deg 5deg,transparent 5deg 15deg)', maskImage: 'radial-gradient(circle,#000 15%,transparent 62%)', WebkitMaskImage: 'radial-gradient(circle,#000 15%,transparent 62%)'}} />
  <div style={{position: 'absolute', left: 56, top: 70}}>
    <Script size={78}>Every family has one.</Script>
    <Big size={250} style={{marginTop: 14}}>I’M</Big><Big size={250}>THAT</Big><Big size={330} fillStyle={FOIL}>SON.</Big>
  </div>
  <Img src={staticFile('freeze-cut.png')} style={{position: 'absolute', width: 700, right: -20, bottom: -40, filter: 'drop-shadow(0 0 4px rgba(255,240,200,.9)) drop-shadow(0 0 50px rgba(0,0,0,.6)) contrast(1.06) saturate(1.1)'}} />
  <div style={{position: 'absolute', left: 60, bottom: 50, fontFamily: c.stamp, fontSize: 48, letterSpacing: '0.2em', color: c.goldBright}}>EPIVAIL</div>
</AbsoluteFill>;
export const Thumb = () => <Still id="Square" component={Square} width={1080} height={1080} />;
