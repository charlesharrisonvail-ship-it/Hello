import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, OffthreadVideo, interpolate, registerRoot, staticFile, useCurrentFrame} from 'remotion';
import {Brand, EndCard, Grad, Pop, Sfx, Shot, Shots, Stamp, Subs, Win, bebas, c, clamp, s, serifI, shadow, ui, FPS} from './common';

// ── shared bits ──
const Saying: React.FC<{n: string; de: string; lit?: string; litAt?: number; a: number; top?: number}> = ({n, de, lit, litAt, a, top = 230}) => (
  <AbsoluteFill style={{alignItems: 'center', textAlign: 'center', padding: `${top}px 60px 0`}}>
    <Pop at={a + 0.1}><div style={{fontFamily: bebas, fontSize: 52, letterSpacing: '0.3em', color: c.goldBright, textShadow: shadow}}>{n}</div></Pop>
    <Pop at={a + 0.35} scaleFrom={1.2}><div style={{fontFamily: bebas, fontSize: 118, lineHeight: 0.98, color: c.cream, textShadow: shadow}}>{de}</div></Pop>
    {lit && litAt !== undefined && <Pop at={litAt}><div style={{display: 'inline-block', background: 'rgba(10,22,40,0.78)', borderRadius: 18, padding: '8px 26px', marginTop: 22, fontFamily: serifI, fontStyle: 'italic', fontWeight: 700, fontSize: 66, color: c.goldBright, textShadow: shadow}}>{lit}</div></Pop>}
  </AbsoluteFill>
);
const Meaning: React.FC<{a: number; text: string; top?: number}> = ({a, text, top = 300}) => (
  <AbsoluteFill style={{alignItems: 'center', textAlign: 'center', padding: `${top}px 70px 0`}}>
    <Pop at={a + 0.15}><div style={{display: 'inline-block', background: 'rgba(10,22,40,0.85)', border: `3px solid ${c.goldBright}`, borderRadius: 22, padding: '18px 34px'}}>
      <div style={{fontFamily: bebas, fontSize: 40, letterSpacing: '0.25em', color: c.goldBright}}>IT MEANS</div>
      <div style={{fontFamily: ui, fontWeight: 900, fontSize: 60, color: c.cream, lineHeight: 1.1}}>{text}</div>
    </div></Pop>
  </AbsoluteFill>
);

// ═════════ REEL 1: Olaf's deadpan dictionary (voice: Olaf v2, deep) ═════════
const R1_END = 25.4, R1_TOTAL = R1_END + 4.6;
const R1_SHOTS: Shot[] = [
  {a: 0, b: 4.2, src: 'oface.mp4'},
  {a: 4.2, b: 6.8, src: 'c1123_192233.mp4'},
  {a: 6.8, b: 9.65, src: 'c171038.mp4'},
  {a: 9.65, b: 12.25, src: 'oglasses.jpg', photo: true, focus: [0.5, 0.35]},
  {a: 12.25, b: 14.6, src: 'c171830.mp4'},
  {a: 14.6, b: 16.85, src: 'c1123_192556.mp4', rate: 0.95},
  {a: 16.85, b: 20.0, src: 'c171048.mp4', from: 1},
  {a: 20.0, b: 22.3, src: 'c182110.mp4', from: 0.5},
  {a: 22.3, b: R1_END, src: 'olake.jpg', photo: true, focus: [0.5, 0.4]},
];
const R1_LINES: [number, number, string][] = [
  [0, 2.1, 'Guten Tag. Professor Olaf.'],
  [2.1, 4.2, 'Today: German sayings.'],
  [4.2, 6.8, 'Number one: Ich verstehe nur Bahnhof.'],
  [6.8, 9.65, 'It means, "I only understand train station."'],
  [9.65, 12.25, 'We say this when we understand nothing.'],
  [12.25, 14.6, 'Like when Charles orders Glühwein in German.'],
  [14.6, 16.85, 'Number two: Da steppt der Bär.'],
  [16.85, 18.5, '"The bear is dancing there."'],
  [18.5, 20.9, 'It means, this is where the party is.'],
  [20.9, 22.3, 'The bear was dancing.'],
  [22.3, 23.9, 'Olaf was not invited.'],
  [23.9, R1_END, 'Tschüss.'],
];
const Reel1: React.FC = () => {
  const music = (f: number) => interpolate(f, [0, 10, s(24.6), s(24.6) + 20, s(R1_TOTAL) - 30, s(R1_TOTAL)], [0, 0.11, 0.11, 0.4, 0.4, 0], clamp);
  return (
    <AbsoluteFill style={{background: c.navy}}>
      <Audio src={staticFile('waltz.mp3')} volume={music} />
      <Audio src={staticFile('vo1.wav')} volume={1} />
      <Sfx list={[[4.2, 'typewriter-hit-hard', 0.5], [12.4, 'typewriter-hit-hard', 0.55], [14.6, 'typewriter-hit-hard', 0.5], [22.35, 'vinyl-scratch-small', 0.5]]} />
      <Shots shots={R1_SHOTS} />
      <Grad />
      <Win a={0} b={4.2} style={{alignItems: 'center', textAlign: 'center', paddingTop: 1020}}>
        <Pop at={0.2}><div style={{fontFamily: bebas, fontSize: 52, letterSpacing: '0.3em', color: c.cream, textShadow: shadow}}>PROFESSOR OLAF'S</div></Pop>
        <Pop at={0.5} scaleFrom={1.2}><div style={{fontFamily: bebas, fontSize: 132, lineHeight: 0.95, color: c.goldBright, textShadow: shadow}}>GERMAN DICTIONARY</div></Pop>
      </Win>
      <Win a={4.2} b={9.65}><Saying a={4.2} n="SAYING Nº 1" de="Ich verstehe nur Bahnhof" lit={'"I only understand train station." 🚉'} litAt={6.85} /></Win>
      <Win a={9.65} b={12.25}><Meaning a={9.65} text="I have no idea what you're saying." /></Win>
      <Stamp a={12.4} b={14.6} text="NUR BAHNHOF." rot={-9} top={300} />
      <Win a={14.6} b={20.0}><Saying a={14.6} n="SAYING Nº 2" de="Da steppt der Bär" lit={'"The bear is dancing there." 🐻'} litAt={16.9} /></Win>
      <Win a={20.0} b={22.3}><Meaning a={20.0} text="This is where the party is." /></Win>
      <Stamp a={22.35} b={R1_END} text="NOT INVITED." rot={-11} top={330} />
      <Subs lines={R1_LINES} />
      <EndCard a={R1_END} b={R1_TOTAL} l1="Which saying" l2="should Olaf teach next?" cta="COMMENT BELOW & FOLLOW" />
      <Brand until={R1_END} />
    </AbsoluteFill>
  );
};

// ═════════ REEL 2: Words to travel by (no voice, cinematic, Bach) ═════════
const R2_END = 30, R2_TOTAL = R2_END + 4.6;
const R2_SHOTS: Shot[] = [
  {a: 0, b: 4.0, src: 'c1125_161813.mp4', from: 0.5},
  {a: 4.0, b: 7.5, src: 'c124203.mp4'},
  {a: 7.5, b: 11.0, src: 'c1125_161358.mp4', from: 0.5},
  {a: 11.0, b: 14.0, src: 'c145033.mp4'},
  {a: 14.0, b: 17.5, src: 'c182206.mp4'},
  {a: 17.5, b: 20.5, src: 'c172502.mp4'},
  {a: 20.5, b: 23.5, src: 'c1125_161559.mp4'},
  {a: 23.5, b: 27.0, src: 'c142158.mp4'},
  {a: 27.0, b: R2_END, src: 'c1125_143935.mp4', from: 0.5},
];
const Line: React.FC<{at: number; text: string; color?: string; size?: number}> = ({at, text, color = c.cream, size = 92}) => (
  <Pop at={at} dist={20}><div style={{fontFamily: serifI, fontStyle: 'italic', fontWeight: 700, fontSize: size, lineHeight: 1.08, color, textShadow: shadow}}>{text}</div></Pop>
);
const mid: React.CSSProperties = {alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 70px'};
const low: React.CSSProperties = {alignItems: 'center', justifyContent: 'flex-end', textAlign: 'center', padding: '0 70px 470px'};
const Kick: React.FC<{at: number; text: string}> = ({at, text}) => (
  <Pop at={at}><div style={{fontFamily: bebas, fontSize: 46, letterSpacing: '0.3em', color: c.goldBright, textShadow: shadow, marginBottom: 14}}>{text}</div></Pop>
);
const Reel2: React.FC = () => {
  const music = (f: number) => interpolate(f, [0, 20, s(R2_TOTAL) - 45, s(R2_TOTAL)], [0, 0.85, 0.85, 0], clamp);
  return (
    <AbsoluteFill style={{background: c.navy}}>
      <Audio src={staticFile('bach.mp3')} volume={music} />
      <Shots shots={R2_SHOTS} />
      <Grad />
      <AbsoluteFill style={{background: 'radial-gradient(90% 60% at 50% 55%, rgba(10,22,40,0.55), rgba(10,22,40,0.25))'}} />
      <Win a={0} b={4.0} style={mid}><Kick at={0.3} text="GERMAN WISDOM · I" /><Line at={0.8} text="Aller Anfang ist schwer." color={c.goldBright} size={110} /></Win>
      <Win a={4.0} b={7.5} style={low}><Line at={4.4} text="Every beginning is hard." /></Win>
      <Win a={7.5} b={11.0} style={low}><Line at={7.9} text="The first trip." /><Line at={8.7} text="The first step." /><Line at={9.5} text="The first anything." color={c.goldBright} /></Win>
      <Win a={11.0} b={14.0} style={low}><Line at={11.4} text="Go anyway." size={110} /></Win>
      <Win a={14.0} b={17.5} style={mid}><Kick at={14.3} text="GERMAN WISDOM · II" /><Line at={14.8} text="Alles hat ein Ende…" color={c.goldBright} size={110} /></Win>
      <Win a={17.5} b={20.5} style={low}><Line at={17.9} text="Everything has an end." /></Win>
      <Win a={20.5} b={23.5} style={mid}><Line at={20.9} text="…nur die Wurst" color={c.goldBright} size={110} /><Line at={21.6} text="hat zwei." color={c.goldBright} size={110} /></Win>
      <Win a={23.5} b={27.0} style={low}><Line at={23.9} text="…only the sausage" /><Line at={24.6} text="has two. 🌭" /></Win>
      <Win a={27.0} b={R2_END} style={low}><Line at={27.4} text="So enjoy both ends" /><Line at={28.1} text="of every trip." color={c.goldBright} /></Win>
      <EndCard a={R2_END} b={R2_TOTAL} l1="Which one" l2="do you live by, I or II?" cta="COMMENT BELOW & FOLLOW" />
      <Brand until={R2_END} />
    </AbsoluteFill>
  );
};

// ═════════ REEL 3: Guess the German saying (quiz, upbeat) ═════════
const R3_END = 24.6, R3_TOTAL = R3_END + 4.8;
const R3_SHOTS: Shot[] = [
  {a: 0, b: 3.0, src: 'c1123_192002.mp4', from: 1},
  {a: 3.0, b: 6.5, src: 'c1124_112834.mp4'},
  {a: 6.5, b: 10.5, src: 'c1125_140634.mp4', from: 1},
  {a: 10.5, b: 14.0, src: 'c1123_192520.mp4'},
  {a: 14.0, b: 17.4, src: 'c150326.mp4'},
  {a: 17.4, b: 21.4, src: 'c145241.mp4'},
  {a: 21.4, b: R3_END, src: 'c140906.mp4'},
];
const Options: React.FC<{a: number; opts: string[]; correct: number; reveal: number; until: number}> = ({a, opts, correct, reveal, until}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  if (t < a || t >= until) return null;
  const shown = t >= reveal;
  const count = Math.max(0, 3 - Math.floor(t - (reveal - 3)));
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding: '0 60px'}}>
      {opts.map((o, i) => {
        const right = i === correct;
        const bg = shown ? (right ? c.green : 'rgba(10,22,40,0.55)') : 'rgba(10,22,40,0.85)';
        return (
          <Pop key={i} at={a + 0.15 + i * 0.25} style={{width: '100%'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 22, background: bg, opacity: shown && !right ? 0.55 : 1, border: `3px solid ${shown && right ? c.cream : c.goldBright}`, borderRadius: 22, padding: '18px 26px', marginBottom: 22, transform: `scale(${shown && right ? 1.04 : 1})`}}>
              <div style={{fontFamily: bebas, fontSize: 70, color: c.goldBright, width: 56}}>{'ABC'[i]}</div>
              <div style={{fontFamily: ui, fontWeight: 900, fontSize: 50, color: c.cream, lineHeight: 1.1, flex: 1}}>{o}</div>
              {shown && right && <div style={{fontSize: 60}}>✅</div>}
            </div>
          </Pop>
        );
      })}
      {!shown && t >= reveal - 3 && (
        <div style={{marginTop: 20, width: 150, height: 150, borderRadius: 999, background: c.red, border: `6px solid ${c.goldBright}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: bebas, fontSize: 110, color: c.cream}}>{count}</div>
      )}
    </AbsoluteFill>
  );
};
const Quip: React.FC<{a: number; text: string}> = ({a, text}) => (
  <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', textAlign: 'center', padding: '0 70px 330px'}}>
    <Pop at={a}><div style={{display: 'inline-block', background: 'rgba(10,22,40,0.78)', borderRadius: 18, padding: '8px 26px', fontFamily: serifI, fontStyle: 'italic', fontWeight: 700, fontSize: 68, color: c.cream, textShadow: shadow, lineHeight: 1.1}}>{text}</div></Pop>
  </AbsoluteFill>
);
const Reel3: React.FC = () => {
  const music = (f: number) => interpolate(f, [0, 8, s(R3_TOTAL) - 30, s(R3_TOTAL)], [0, 0.5, 0.5, 0], clamp);
  const ticks: [number, string, number][] = [7.5, 8.5, 9.5, 18.4, 19.4, 20.4].map((t) => [t, 'tick', 0.6]);
  return (
    <AbsoluteFill style={{background: c.navy}}>
      <Audio src={staticFile('house.mp3')} volume={music} />
      <Sfx list={[[0.1, 'bass-hit-short', 0.6], [3.0, 'swoosh-quick', 0.5], [10.5, 'ding', 0.6], [10.5, 'sparkle-touch', 0.5], [14.0, 'swoosh-quick', 0.5], [21.4, 'ding', 0.6], [21.4, 'sparkle-touch', 0.5], ...ticks]} />
      <Shots shots={R3_SHOTS} />
      <Grad />
      <Win a={0} b={3.0} style={{alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
        <Pop at={0.1} scaleFrom={1.4}><div style={{fontFamily: bebas, fontSize: 96, letterSpacing: '0.1em', color: c.cream, textShadow: shadow}}>GUESS THE</div></Pop>
        <Pop at={0.4} scaleFrom={1.4}><div style={{fontFamily: bebas, fontSize: 170, lineHeight: 0.9, color: c.goldBright, textShadow: shadow}}>GERMAN SAYING</div></Pop>
        <Pop at={1.1}><div style={{display: 'inline-block', background: 'rgba(10,22,40,0.78)', borderRadius: 18, padding: '8px 26px', fontFamily: ui, fontWeight: 900, fontSize: 48, color: c.cream, marginTop: 20}}>2 rounds. No Google. 🇩🇪</div></Pop>
      </Win>
      <Win a={3.0} b={6.5} style={{}}><Saying a={3.0} n="ROUND 1" de="Tomaten auf den Augen haben" lit={'Literally: "to have tomatoes on your eyes" 🍅👀'} litAt={4.2} /></Win>
      <Win a={6.5} b={14.0} style={{}}>
        <AbsoluteFill style={{alignItems: 'center', paddingTop: 230}}><div style={{fontFamily: bebas, fontSize: 64, letterSpacing: '0.08em', color: c.goldBright, textShadow: shadow}}>TOMATEN AUF DEN AUGEN</div></AbsoluteFill>
        <Options a={6.5} reveal={10.5} until={14.0} correct={1} opts={["You're hungover", "You can't see what's right in front of you", 'You really love salad']} />
      </Win>
      <Win a={10.5} b={14.0}><Quip a={11.2} text="Like walking right past a giant Christmas pyramid." /></Win>
      <Win a={14.0} b={17.4}><Saying a={14.0} n="ROUND 2" de="Das ist nicht mein Bier" lit={'Literally: "that is not my beer" 🍺'} litAt={15.1} /></Win>
      <Win a={17.4} b={R3_END} style={{}}>
        <AbsoluteFill style={{alignItems: 'center', paddingTop: 230}}><div style={{fontFamily: bebas, fontSize: 64, letterSpacing: '0.08em', color: c.goldBright, textShadow: shadow}}>NICHT MEIN BIER</div></AbsoluteFill>
        <Options a={17.4} reveal={21.4} until={R3_END} correct={1} opts={['I ordered the wine', 'Not my problem', 'Another round, bitte']} />
      </Win>
      <Win a={21.4} b={R3_END}><Quip a={22.0} text="(This one, however, IS my beer.)" /></Win>
      <EndCard a={R3_END} b={R3_TOTAL} l1="How many" l2="did you get? 0, 1 or 2?" cta="COMMENT YOUR SCORE 👇" />
      <Brand until={R3_END} />
    </AbsoluteFill>
  );
};


// ═════════ REEL 4: Olaf vs. German dog sayings (indignant) ═════════
const R4_END = 28.3, R4_TOTAL = R4_END + 4.6;
const R4_SHOTS: Shot[] = [
  {a: 0, b: 4.6, src: 'talk2.mp4'},
  {a: 4.6, b: 6.9, src: 'oface.mp4'},
  {a: 6.9, b: 10.3, src: 'c1123_192233.mp4', from: 0.5},
  {a: 10.3, b: 13.1, src: 'c171038.mp4', from: 0.5},
  {a: 13.1, b: 16.6, src: 'oyard.mp4'},
  {a: 16.6, b: 20.2, src: 'c1125_161358.mp4', from: 0.5},
  {a: 20.2, b: 23.2, src: 'c182110.mp4', from: 0.5},
  {a: 23.2, b: 25.9, src: 'oyard.mp4', from: 4.2},
  {a: 25.9, b: R4_END, src: 'talk1.mp4', from: 1.5},
];
const R4_LINES: [number, number, string][] = [
  [0, 2.3, 'Guten Tag. Professor Olaf.'],
  [2.3, 4.8, 'Today: German sayings about dogs.'],
  [4.8, 6.0, 'I am not happy.'],
  [6.0, 8.6, 'Number one: Da liegt der Hund begraben.'],
  [8.6, 10.4, '"That is where the dog is buried."'],
  [10.4, 13.1, 'It means, this is the real problem.'],
  [13.1, 14.4, 'Excuse me.'],
  [14.4, 15.6, 'I am not buried.'],
  [15.6, 16.8, 'I am right here.'],
  [16.8, 20.2, 'Number two: Hunde, die bellen, beißen nicht.'],
  [20.2, 21.9, '"Dogs that bark do not bite."'],
  [21.9, 23.3, 'This one is true.'],
  [23.3, 25.1, 'I bark at the mailman every day.'],
  [25.1, 26.0, 'I never bite.'],
  [26.0, 26.9, 'Mostly.'],
  [26.9, R4_END, 'Tschüss.'],
];
const Reel4: React.FC = () => {
  const music = (f: number) => interpolate(f, [0, 10, s(R4_END - 0.5), s(R4_END - 0.5) + 20, s(R4_TOTAL) - 30, s(R4_TOTAL)], [0, 0.1, 0.1, 0.4, 0.4, 0], clamp);
  return (
    <AbsoluteFill style={{background: c.navy}}>
      <Audio src={staticFile('bach.mp3')} volume={music} />
      <Audio src={staticFile('vo4.wav')} volume={1} />
      <Sfx list={[[6.0, 'typewriter-hit-hard', 0.5], [13.2, 'vinyl-scratch-small', 0.5], [14.5, 'typewriter-hit-hard', 0.55], [16.8, 'typewriter-hit-hard', 0.5], [26.05, 'typewriter-hit-hard', 0.55]]} />
      <Shots shots={R4_SHOTS} />
      <Grad />
      <Win a={0} b={4.6} style={{alignItems: 'center', textAlign: 'center', paddingTop: 1000}}>
        <Pop at={0.2}><div style={{fontFamily: bebas, fontSize: 52, letterSpacing: '0.3em', color: c.cream, textShadow: shadow}}>PROFESSOR OLAF VS.</div></Pop>
        <Pop at={0.5} scaleFrom={1.2}><div style={{fontFamily: bebas, fontSize: 132, lineHeight: 0.95, color: c.goldBright, textShadow: shadow}}>GERMAN DOG SAYINGS</div></Pop>
      </Win>
      <Stamp a={4.85} b={6.0} text="NOT HAPPY." rot={-8} top={300} />
      <Win a={6.0} b={10.3}><Saying a={6.0} n="SAYING Nº 1" de="Da liegt der Hund begraben" lit={'"That is where the dog is buried." 🪦'} litAt={8.7} /></Win>
      <Win a={10.3} b={13.1}><Meaning a={10.3} text="This is the real problem." /></Win>
      <Stamp a={14.5} b={16.6} text="NOT BURIED." rot={-10} top={300} />
      <Win a={16.8} b={20.2}><Saying a={16.8} n="SAYING Nº 2" de="Hunde, die bellen, beißen nicht" lit={'"Dogs that bark do not bite." 🐕'} litAt={20.3} /></Win>
      <Win a={20.2} b={23.2}><Meaning a={21.9} text="All bark, no bite." /></Win>
      <Stamp a={26.05} b={R4_END} text="MOSTLY." rot={-11} top={330} />
      <Subs lines={R4_LINES} />
      <EndCard a={R4_END} b={R4_TOTAL} l1="Is Olaf right" l2="to be offended?" cta="COMMENT BELOW & FOLLOW" />
      <Brand until={R4_END} />
    </AbsoluteFill>
  );
};

// ═════════ REEL 5: Professor Olaf's pig quiz (playful) ═════════
const R5_END = 31.6, R5_TOTAL = R5_END + 4.8;
const R5_SHOTS: Shot[] = [
  {a: 0, b: 3.1, src: 'talk1.mp4'},
  {a: 3.1, b: 5.8, src: 'c1123_192002.mp4', from: 1},
  {a: 5.8, b: 10.5, src: 'c1124_112834.mp4', from: 0.5},
  {a: 10.5, b: 14.2, src: 'c1125_140634.mp4', from: 1},
  {a: 14.2, b: 16.6, src: 'oglasses.jpg', photo: true, focus: [0.5, 0.35]},
  {a: 16.6, b: 21.7, src: 'c1125_161813.mp4', from: 0.5},
  {a: 21.7, b: 24.1, src: 'c1123_192520.mp4', from: 0.5},
  {a: 24.1, b: 28.5, src: 'mug_mannheim.mp4', from: 0.3},
  {a: 28.5, b: R5_END, src: 'talk2.mp4', from: 1.5},
];
const R5_LINES: [number, number, string][] = [
  [0, 2.2, 'Guten Tag. Professor Olaf.'],
  [2.2, 3.1, 'Pop quiz.'],
  [3.1, 4.8, 'German sayings about pigs.'],
  [4.8, 6.8, 'Number one: Schwein haben.'],
  [6.8, 7.8, '"To have pig."'],
  [7.8, 8.9, 'What does it mean?'],
  [8.9, 10.4, 'You have three seconds.'],
  [10.4, 12.2, 'It means, you are lucky.'],
  [12.2, 14.2, 'In Germany, a pig is good luck.'],
  [14.2, 15.75, 'I do not make the rules.'],
  [15.75, 18.7, 'Number two: Ich glaube, mein Schwein pfeift.'],
  [18.7, 20.5, '"I think my pig is whistling."'],
  [20.5, 21.6, 'Three seconds.'],
  [21.6, 23.9, 'It means, I cannot believe it.'],
  [23.9, 26.4, 'Like when Charles says, "just one more mug."'],
  [26.4, 28.45, 'Ich glaube, mein Schwein pfeift.'],
  [28.45, 30.1, 'Comment your score.'],
  [30.1, R5_END, 'Tschüss.'],
];
const Reel5: React.FC = () => {
  const music = (f: number) => interpolate(f, [0, 8, s(R5_END - 0.3), s(R5_END - 0.3) + 15, s(R5_TOTAL) - 30, s(R5_TOTAL)], [0, 0.1, 0.1, 0.45, 0.45, 0], clamp);
  const ticks: [number, string, number][] = [7.75, 8.75, 9.75, 18.85, 19.85, 20.85].map((t) => [t, 'tick', 0.45]);
  return (
    <AbsoluteFill style={{background: c.navy}}>
      <Audio src={staticFile('house.mp3')} volume={music} />
      <Audio src={staticFile('vo5.wav')} volume={1} />
      <Sfx list={[[2.3, 'bass-hit-short', 0.5], [4.9, 'swoosh-quick', 0.45], [10.5, 'ding', 0.55], [10.5, 'sparkle-touch', 0.45], [15.85, 'swoosh-quick', 0.45], [21.75, 'ding', 0.55], [21.75, 'sparkle-touch', 0.45], [24.1, 'vinyl-scratch-small', 0.4], ...ticks]} />
      <Shots shots={R5_SHOTS} />
      <Grad />
      <Win a={0} b={3.1} style={{alignItems: 'center', textAlign: 'center', paddingTop: 1000}}>
        <Pop at={0.15} scaleFrom={1.3}><div style={{fontFamily: bebas, fontSize: 56, letterSpacing: '0.3em', color: c.cream, textShadow: shadow}}>PROFESSOR OLAF'S</div></Pop>
        <Pop at={0.4} scaleFrom={1.3}><div style={{fontFamily: bebas, fontSize: 160, lineHeight: 0.92, color: c.goldBright, textShadow: shadow}}>POP QUIZ 🐷</div></Pop>
      </Win>
      <Win a={3.1} b={4.8} style={{alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
        <Pop at={3.2}><div style={{display: 'inline-block', background: 'rgba(10,22,40,0.8)', borderRadius: 18, padding: '10px 30px', fontFamily: ui, fontWeight: 900, fontSize: 56, color: c.cream}}>2 pig sayings. No Google. 🇩🇪</div></Pop>
      </Win>
      <Win a={4.8} b={7.0}><Saying a={4.8} n="ROUND 1" de="Schwein haben" lit={'Literally: "to have pig" 🐷'} litAt={6.9} /></Win>
      <Win a={7.0} b={14.2}>
        <AbsoluteFill style={{alignItems: 'center', paddingTop: 230}}><div style={{fontFamily: bebas, fontSize: 72, letterSpacing: '0.08em', color: c.goldBright, textShadow: shadow}}>SCHWEIN HABEN</div></AbsoluteFill>
        <Options a={7.0} reveal={10.75} until={14.2} correct={1} opts={['You have bad table manners', 'You are lucky', 'You own a farm']} />
      </Win>
      <Win a={12.3} b={14.2}><Quip a={12.3} text="In Germany, a pig is good luck. 🍀" /></Win>
      <Stamp a={14.3} b={15.8} text="NOT MY RULES." rot={-9} top={300} size={100} />
      <Win a={15.8} b={18.85}><Saying a={15.8} n="ROUND 2" de="Ich glaube, mein Schwein pfeift" lit={'Literally: "I think my pig is whistling" 🐷🎶'} litAt={18.9} /></Win>
      <Win a={18.85} b={24.0}>
        <AbsoluteFill style={{alignItems: 'center', paddingTop: 230}}><div style={{fontFamily: bebas, fontSize: 72, letterSpacing: '0.08em', color: c.goldBright, textShadow: shadow}}>MEIN SCHWEIN PFEIFT</div></AbsoluteFill>
        <Options a={18.85} reveal={21.75} until={24.0} correct={2} opts={['My pig is musical', 'I am very hungry', 'I cannot believe it!']} />
      </Win>
      <Stamp a={24.2} b={26.4} text="ONE MORE MUG?!" rot={-8} top={300} size={100} />
      <Stamp a={26.5} b={28.45} text="SCHWEIN PFEIFT." rot={-10} top={300} size={100} />
      <Subs lines={R5_LINES} />
      <EndCard a={R5_END} b={R5_TOTAL} l1="How many" l2="did you get? 0, 1 or 2?" cta="COMMENT YOUR SCORE 👇" />
      <Brand until={R5_END} />
    </AbsoluteFill>
  );
};

// ═════════ REEL 6: Olaf the food critic (sassy) ═════════
const R6_END = 28.8, R6_TOTAL = R6_END + 4.6;
const R6_SHOTS: Shot[] = [
  {a: 0, b: 3.3, src: 'oglasses.jpg', photo: true, focus: [0.5, 0.35]},
  {a: 3.3, b: 6.9, src: 'c145241.mp4', from: 0.4},
  {a: 6.9, b: 9.6, src: 'c142158.mp4', from: 0.4},
  {a: 9.6, b: 12.0, src: 'c171048.mp4', from: 1},
  {a: 12.0, b: 15.65, src: 'talk2.mp4', from: 0.8},
  {a: 15.65, b: 18.4, src: 'c142158.mp4', from: 0.6},
  {a: 18.4, b: 21.1, src: 'c150326.mp4', from: 0.3},
  {a: 21.1, b: 24.85, src: 'c1123_192520.mp4', from: 1.5},
  {a: 24.85, b: R6_END, src: 'talk1.mp4', from: 0.6},
];
const R6_LINES: [number, number, string][] = [
  [0, 2.2, 'Guten Tag. Professor Olaf,'],
  [2.2, 3.25, 'food critic.'],
  [3.25, 6.85, 'Number one: Was der Bauer nicht kennt, frisst er nicht.'],
  [6.85, 9.55, '"What the farmer does not know, he does not eat."'],
  [9.55, 11.9, 'It means, people will not try new things.'],
  [11.9, 13.7, 'Olaf is not a farmer.'],
  [13.7, 15.65, 'Olaf tries everything.'],
  [15.65, 16.45, 'Strudel.'],
  [16.45, 17.3, 'Spätzle.'],
  [17.3, 18.4, 'Your sandwich.'],
  [18.4, 21.0, 'Number two: Jetzt geht\'s um die Wurst.'],
  [21.0, 22.85, '"Now it is about the sausage."'],
  [22.85, 24.85, 'It means, this is the big moment.'],
  [24.85, 27.1, 'For Olaf, it is always about the Wurst.'],
  [27.1, R6_END, 'Guten Appetit.'],
];
const Reel6: React.FC = () => {
  const music = (f: number) => interpolate(f, [0, 10, s(R6_END - 0.5), s(R6_END - 0.5) + 20, s(R6_TOTAL) - 30, s(R6_TOTAL)], [0, 0.11, 0.11, 0.4, 0.4, 0], clamp);
  return (
    <AbsoluteFill style={{background: c.navy}}>
      <Audio src={staticFile('waltz.mp3')} volume={music} />
      <Audio src={staticFile('vo6.wav')} volume={1} />
      <Sfx list={[[3.3, 'typewriter-hit-hard', 0.5], [12.0, 'typewriter-hit-hard', 0.55], [15.7, 'clap-single', 0.4], [16.5, 'clap-single', 0.4], [17.4, 'vinyl-scratch-small', 0.45], [18.45, 'typewriter-hit-hard', 0.5], [25.3, 'typewriter-hit-hard', 0.55]]} />
      <Shots shots={R6_SHOTS} />
      <Grad />
      <Win a={0} b={3.3} style={{alignItems: 'center', textAlign: 'center', paddingTop: 1000}}>
        <Pop at={0.2}><div style={{fontFamily: bebas, fontSize: 52, letterSpacing: '0.3em', color: c.cream, textShadow: shadow}}>PROFESSOR OLAF,</div></Pop>
        <Pop at={0.5} scaleFrom={1.2}><div style={{fontFamily: bebas, fontSize: 150, lineHeight: 0.95, color: c.goldBright, textShadow: shadow}}>FOOD CRITIC 🍽️</div></Pop>
      </Win>
      <Win a={3.3} b={9.6}><Saying a={3.3} n="SAYING Nº 1" de="Was der Bauer nicht kennt, frisst er nicht" lit={'"What the farmer doesn\'t know, he doesn\'t eat." 🧑‍🌾'} litAt={6.95} /></Win>
      <Win a={9.6} b={12.0}><Meaning a={9.6} text="People won't try new things." /></Win>
      <Stamp a={12.0} b={13.95} text="NOT A FARMER." rot={-9} top={300} size={100} />
      <Stamp a={14.0} b={15.65} text="TRIES EVERYTHING." rot={-7} top={300} size={92} />
      <Win a={15.65} b={18.4} style={{alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
        {[['Strudel ✅', 15.7], ['Spätzle ✅', 16.5], ['Your sandwich ✅', 17.4]].map(([t, at]) => (
          <Pop key={t as string} at={at as number} scaleFrom={1.3}><div style={{display: 'inline-block', background: 'rgba(10,22,40,0.85)', border: `3px solid ${c.goldBright}`, borderRadius: 20, padding: '10px 34px', marginBottom: 22, fontFamily: ui, fontWeight: 900, fontSize: 70, color: c.cream}}>{t}</div></Pop>
        ))}
      </Win>
      <Win a={18.4} b={22.85}><Saying a={18.4} n="SAYING Nº 2" de="Jetzt geht's um die Wurst" lit={'"Now it\'s about the sausage." 🌭'} litAt={21.1} /></Win>
      <Win a={22.85} b={24.85}><Meaning a={22.85} text="This is the big moment." /></Win>
      <Stamp a={25.3} b={R6_END} text="ALWAYS THE WURST." rot={-9} top={330} size={96} />
      <Subs lines={R6_LINES} />
      <EndCard a={R6_END} b={R6_TOTAL} l1="What should" l2="Olaf review next?" cta="COMMENT BELOW & FOLLOW" />
      <Brand until={R6_END} />
    </AbsoluteFill>
  );
};

// ═════════ thumbnails ═════════
const Thumb: React.FC<{reel: 1 | 2 | 3 | 4 | 5 | 6; square: boolean}> = ({reel, square}) => {
  const bg = {1: 'oglasses.jpg', 2: 'thumb2.jpg', 3: 'thumb3.jpg', 4: 'olake.jpg', 5: 'german_olaf.png', 6: 'oglasses.jpg'}[reel];
  const big = square ? 0.8 : 1;
  const T = {
    1: {k: "PROFESSOR OLAF'S", t: 'GERMAN DICTIONARY', sub: '"I only understand train station." 🚉', stamp: 'NUR BAHNHOF.'},
    2: {k: 'GERMAN WISDOM', t: 'ALLES HAT EIN ENDE…', sub: '…nur die Wurst hat zwei. 🌭', stamp: ''},
    3: {k: 'GUESS THE', t: 'GERMAN SAYING', sub: 'Tomatoes on your eyes?! 🍅👀', stamp: '2 ROUNDS'},
    4: {k: 'PROFESSOR OLAF VS.', t: 'GERMAN DOG SAYINGS', sub: '"I am not buried." 🐕', stamp: 'NOT HAPPY.'},
    5: {k: "PROFESSOR OLAF'S", t: 'PIG POP QUIZ', sub: 'What does "to have pig" mean? 🐷', stamp: '3 SECONDS'},
    6: {k: 'PROFESSOR OLAF,', t: 'FOOD CRITIC', sub: 'It is always about the Wurst. 🌭', stamp: 'TRIES EVERYTHING'},
  }[reel];
  return (
    <AbsoluteFill style={{background: c.navy}}>
      <Img src={staticFile(bg)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 35%'}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,22,40,0.5) 0%, rgba(10,22,40,0) 25%, rgba(10,22,40,0) 45%, rgba(10,22,40,0.9) 100%)'}} />
      <div style={{position: 'absolute', top: 60, right: 60, fontFamily: bebas, fontSize: 46, letterSpacing: '0.2em', color: c.gold, textShadow: shadow}}>EPIVAIL</div>
      {T.stamp && <div style={{position: 'absolute', top: square ? 90 : 160, left: 50, transform: 'rotate(-8deg)', border: `6px solid ${c.goldBright}`, borderRadius: 16, padding: '2px 26px', background: 'rgba(179,38,46,0.92)', fontFamily: bebas, fontSize: 76 * big, color: c.cream}}>{T.stamp}</div>}
      <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', textAlign: 'center', padding: `0 50px ${square ? 70 : 240}px`}}>
        <div style={{fontFamily: bebas, fontSize: 54 * big, letterSpacing: '0.3em', color: c.cream, textShadow: shadow}}>{T.k}</div>
        <div style={{fontFamily: bebas, fontSize: (reel === 2 || reel === 4 ? 150 : 170) * big, lineHeight: 0.95, color: c.goldBright, textShadow: shadow}}>{T.t}</div>
        <div style={{fontFamily: serifI, fontStyle: 'italic', fontWeight: 700, fontSize: 72 * big, color: c.cream, textShadow: shadow, marginTop: 8}}>{T.sub}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

registerRoot(() => (
  <>
    <Composition id="Reel1" component={Reel1} durationInFrames={s(R1_TOTAL)} fps={FPS} width={1080} height={1920} />
    <Composition id="Reel2" component={Reel2} durationInFrames={s(R2_TOTAL)} fps={FPS} width={1080} height={1920} />
    <Composition id="Reel3" component={Reel3} durationInFrames={s(R3_TOTAL)} fps={FPS} width={1080} height={1920} />
    <Composition id="Reel4" component={Reel4} durationInFrames={s(R4_TOTAL)} fps={FPS} width={1080} height={1920} />
    <Composition id="Reel5" component={Reel5} durationInFrames={s(R5_TOTAL)} fps={FPS} width={1080} height={1920} />
    <Composition id="Reel6" component={Reel6} durationInFrames={s(R6_TOTAL)} fps={FPS} width={1080} height={1920} />
    {([1, 2, 3, 4, 5, 6] as const).map((r) => (
      <React.Fragment key={r}>
        <Composition id={`T${r}tall`} component={() => <Thumb reel={r} square={false} />} durationInFrames={1} fps={FPS} width={1080} height={1920} />
        <Composition id={`T${r}sq`} component={() => <Thumb reel={r} square />} durationInFrames={1} fps={FPS} width={1080} height={1080} />
      </React.Fragment>
    ))}
  </>
));
