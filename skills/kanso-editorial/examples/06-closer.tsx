import React from 'react';
import { DarkroomCloserFrame } from '../primitives';

export const previewCanvas = { width: 1080, height: 1440 };

export default function CloserDarkroomSlide() {
  return (
    <DarkroomCloserFrame
      kicker="Architectural Acoustics"
      headline="Silence is architecture."
      subline="Shape the room, and you shape the stillness within it."
      cornerTag="靜寂"
    />
  );
}
