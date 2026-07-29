import React, { useEffect, useState } from 'react';

const videoList = [
  "1106665_1080p_4k_1280x720.mp4",
  "1107191_1080p_Sanitary_1280x720.mp4",
  "1166776_Man_Smiling_1280x720.mp4",
  "1474131_People_1280x720.mp4",
  "1474335_People_Lifestyle_1280x720.mp4",
  "4931771_Person_Human_1280x720.mp4",
  "4935989_People_Person_1280x720.mp4",
  "4962374_Woman_Portrait_1280x720.mp4",
  "5369523_Coll_wavebreak_Millennial_1280x720.mp4",
  "5374097_Coll_wavebreak_Gen_Z_1280x720.mp4",
  "5381103_Coll_wavebreak_Gen_Z_1280x720.mp4",
  "5394500_Coll_wavebreak_People_1280x720.mp4",
  "5411355_Coll_wavebreak_People_1280x720.mp4",
  "5431647_Coll_wavebreak_People_1280x720 (1).mp4",
  "5998547_People_Person_1280x720.mp4",
  "6004017_Person_People_1280x720.mp4"
];

const modeIds = ['checkerboard', 'wave', 'spiral'];

export default function ShowcaseGrid() {
  const [activeModeIdx, setActiveModeIdx] = useState(0);
  const [checkerState, setCheckerState] = useState(0);
  const [waveStep, setWaveStep] = useState(0);
  const [spiralStep, setSpiralStep] = useState(0);

  const currentMode = modeIds[activeModeIdx];

  // Auto cycle transition modes every 20 seconds seamlessly
  useEffect(() => {
    const modeInterval = setInterval(() => {
      setActiveModeIdx(prev => (prev + 1) % modeIds.length);
    }, 20000);
    return () => clearInterval(modeInterval);
  }, []);

  // Animation Loop according to selected mode (Slower pacing)
  useEffect(() => {
    if (currentMode === 'checkerboard') {
      const timer = setInterval(() => {
        setCheckerState(prev => (prev === 0 ? 1 : 0));
      }, 5500); // 5.5s interval
      return () => clearInterval(timer);
    } 
    else if (currentMode === 'wave') {
      const timer = setInterval(() => {
        setWaveStep(prev => (prev + 1) % 7);
      }, 2600); // 2.6s interval
      return () => clearInterval(timer);
    } 
    else if (currentMode === 'spiral') {
      const timer = setInterval(() => {
        setSpiralStep(prev => (prev + 1) % 4);
      }, 4000); // 4.0s interval
      return () => clearInterval(timer);
    }
  }, [currentMode]);

  // Determine if a video cell should be revealed
  const isCellRevealed = (index) => {
    const row = Math.floor(index / 4);
    const col = index % 4;

    if (currentMode === 'checkerboard') {
      const isA = (row + col) % 2 === 0;
      return checkerState === 0 ? isA : !isA;
    }

    if (currentMode === 'wave') {
      const diag = row + col;
      return diag === waveStep || diag === (waveStep + 3) % 7;
    }

    if (currentMode === 'spiral') {
      const innerCore = (row === 1 || row === 2) && (col === 1 || col === 2);
      const corners = (row === 0 || row === 3) && (col === 0 || col === 3);
      const edges = !innerCore && !corners;

      if (spiralStep === 0) return innerCore;
      if (spiralStep === 1) return corners;
      if (spiralStep === 2) return edges;
      return innerCore || corners;
    }

    return true;
  };

  return (
    <div className="login-showcase">
      <div className="glow-orb orb-1"></div>
      <div className="glow-orb orb-2"></div>
      <div className="glow-orb orb-3"></div>

      <div className="video-grid">
        {videoList.map((src, index) => {
          const revealed = isCellRevealed(index);

          return (
            <div
              key={index}
              className={`video-square ${revealed ? 'revealed' : 'empty-square'} mode-${currentMode}`}
            >
              <video
                src={`/${src}`}
                autoPlay
                loop
                muted
                playsInline
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
