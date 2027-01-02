import React from 'react';
import {Composition, Still, registerRoot} from 'remotion';
import {IQuit, IQ_TOTAL, IqCover} from './IQuit';
import {UB_TOTAL, UbCover, Undercover} from './Undercover';
const v = {fps: 30, width: 1080, height: 1920};
registerRoot(() => <><Composition id="Undercover" component={Undercover} durationInFrames={UB_TOTAL} {...v} /><Composition id="IQuit" component={IQuit} durationInFrames={IQ_TOTAL} {...v} />
  <Still id="UbCover" component={UbCover} width={1080} height={1920} /><Still id="UbSquare" component={() => <UbCover sq />} width={1080} height={1080} /><Still id="IqCover" component={IqCover} width={1080} height={1920} /><Still id="IqSquare" component={() => <IqCover sq />} width={1080} height={1080} /></>);
