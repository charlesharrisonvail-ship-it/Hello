import React from 'react';
import {Composition, Still} from 'remotion';
import {Reel, FPS, TOTAL} from './Reel';
import {Cover} from './Cover';
export const Root: React.FC = () => (
  <>
    <Composition id="VailLuxury" component={Reel} durationInFrames={TOTAL * FPS} fps={FPS} width={1080} height={1920} />
    <Still id="LoftyThumb" component={Cover} width={1280} height={720} defaultProps={{frame: 1000}} />
  </>
);
