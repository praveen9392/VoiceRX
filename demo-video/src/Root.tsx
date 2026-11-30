import React from "react";
import { Composition } from "remotion";
import { HackathonDemo } from "./Composition";
import { YouTubeDemo } from "./YouTubeDemo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* 45-second fast pitch deck video */}
      <Composition
        id="HackathonDemo"
        component={HackathonDemo}
        durationInFrames={1350} // 45 seconds * 30 fps
        fps={30}
        width={1920}
        height={1080}
      />

      {/* 90-second YouTube Submission Video with Real Live Screen Recordings */}
      <Composition
        id="YouTubeDemo"
        component={YouTubeDemo}
        durationInFrames={2700} // 90 seconds * 30 fps
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
