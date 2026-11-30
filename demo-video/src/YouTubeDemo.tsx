import React from "react";
import { AbsoluteFill, Sequence, spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Scene1Hook } from "./Scene1Hook";
import { BrowserFrame } from "./BrowserFrame";
import { Scene3Impact } from "./Scene3Impact";
import { Scene4Outro } from "./Scene4Outro";

export const YouTubeDemo: React.FC = () => {
  // Total duration: 90 seconds = 2700 frames at 30 fps
  // Breakdown:
  // 1. Intro & Hook: 0 - 10s (300 frames)
  // 2. Live Demo Part 1 (Dashboard Overview): 10 - 24s (420 frames)
  // 3. Live Demo Part 2 (Patient Registry & Add Patient): 24 - 43s (570 frames)
  // 4. Live Demo Part 3 (Voice Consultation & Drug Matching): 43 - 62s (570 frames)
  // 5. Live Demo Part 4 (Prescription Approval & Letterhead): 62 - 76s (420 frames)
  // 6. Impact & Tech Stack: 76 - 84s (240 frames)
  // 7. Outro & Call to Action: 84 - 90s (180 frames)

  return (
    <AbsoluteFill style={{ backgroundColor: "#060913" }}>
      {/* 0 - 10s: Intro Hook & Problem */}
      <Sequence from={0} durationInFrames={300}>
        <Scene1Hook />
      </Sequence>

      {/* 10 - 24s: Live Walkthrough 1: Doctor Dashboard & OPD Queue */}
      <Sequence from={300} durationInFrames={420}>
        <BrowserFrame
          videoSrc="recordings/clip-1-dashboard.webm"
          urlBar="http://127.0.0.1:8000/#dashboard"
          stepNumber="STEP 1 OF 4"
          captionTitle="Doctor OPD Dashboard & Live Patient Queue"
          captionDesc="Real-time consultation metrics, today's waiting list, and clinical shortcuts"
        />
      </Sequence>

      {/* 24 - 43s: Live Walkthrough 2: Patient Registry & Add Patient Modal */}
      <Sequence from={720} durationInFrames={570}>
        <BrowserFrame
          videoSrc="recordings/clip-2-patients.webm"
          urlBar="http://127.0.0.1:8000/#patients"
          stepNumber="STEP 2 OF 4"
          captionTitle="Patient Directory & Accessible Add Patient Modal"
          captionDesc="Fast in-clinic patient registration with demographics, contact, and chief complaints"
        />
      </Sequence>

      {/* 43 - 62s: Live Walkthrough 3: Voice Consultation Studio & Live Indian Drug DB */}
      <Sequence from={1290} durationInFrames={570}>
        <BrowserFrame
          videoSrc="recordings/clip-3-consultation.webm"
          urlBar="http://127.0.0.1:8000/#consultation"
          stepNumber="STEP 3 OF 4"
          captionTitle="Voice-First Clinical Dictation & Indian Drug DB Matching"
          captionDesc="Natural speech capture, entity extraction, and Green/Yellow verified safety status"
        />
      </Sequence>

      {/* 62 - 76s: Live Walkthrough 4: Official Prescription Letterhead & Print View */}
      <Sequence from={1860} durationInFrames={420}>
        <BrowserFrame
          videoSrc="recordings/clip-4-letterhead.webm"
          urlBar="http://127.0.0.1:8000/#prescription"
          stepNumber="STEP 4 OF 4"
          captionTitle="Digital Prescription Letterhead with Doctor Approval Seal"
          captionDesc="ABDM-compliant digital prescription ready for 1-click printing, download, or sharing"
        />
      </Sequence>

      {/* 76 - 84s: Impact & Tech Stack Badges */}
      <Sequence from={2280} durationInFrames={240}>
        <Scene3Impact />
      </Sequence>

      {/* 84 - 90s: Outro & Hackathon Closing */}
      <Sequence from={2520} durationInFrames={180}>
        <Scene4Outro />
      </Sequence>
    </AbsoluteFill>
  );
};
