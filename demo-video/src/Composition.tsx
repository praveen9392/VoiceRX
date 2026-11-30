import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { Scene1Hook } from "./Scene1Hook";
import { Scene2Showcase } from "./Scene2Showcase";
import { Scene3Impact } from "./Scene3Impact";
import { Scene4Outro } from "./Scene4Outro";

export const HackathonDemo: React.FC = () => {
  // Total 45 seconds at 30 fps = 1350 frames:
  // Scene 1: 0 - 8s (240 frames) -> Hook & Problem
  // Scene 2: 8 - 28s (600 frames) -> Solution & Live UI/Code Showcase
  // Scene 3: 28 - 38s (300 frames) -> Impact & Tech Stack
  // Scene 4: 38 - 45s (210 frames) -> Outro & Call to Action

  return (
    <AbsoluteFill style={{ backgroundColor: "#060913" }}>
      {/* 0 - 8s: Hook & Problem */}
      <Sequence from={0} durationInFrames={240}>
        <Scene1Hook />
      </Sequence>

      {/* 8 - 28s: Solution & Live UI / Architecture / Code */}
      <Sequence from={240} durationInFrames={600}>
        <Scene2Showcase />
      </Sequence>

      {/* 28 - 38s: Impact & Tech Stack */}
      <Sequence from={840} durationInFrames={300}>
        <Scene3Impact />
      </Sequence>

      {/* 38 - 45s: Outro & Call to Action */}
      <Sequence from={1140} durationInFrames={210}>
        <Scene4Outro />
      </Sequence>
    </AbsoluteFill>
  );
};
