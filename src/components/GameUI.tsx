"use client";

import { GameProvider } from "./GameProvider";
import CharacterSelect from "./CharacterSelect";
import Companion from "./Companion";
import Enemies from "./Enemies";
import Taskbar from "./Taskbar";
import OSMenuBar from "./OSMenuBar";
import MobileControls from "./MobileControls";

/** All interactive game/OS layers, mounted once under the GameProvider. */
export default function GameUI({ children }: { children: React.ReactNode }) {
  return (
    <GameProvider>
      <OSMenuBar />
      {children}
      <Enemies />
      <Companion />
      <Taskbar />
      <MobileControls />
      <CharacterSelect />
    </GameProvider>
  );
}
