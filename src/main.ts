import Phaser from "phaser";
import { BootScene } from "./scenes/BootScene";
import { MenuScene } from "./scenes/MenuScene";
import { PrologueScene } from "./scenes/PrologueScene";
import { HospitalEntryScene } from "./scenes/HospitalEntryScene";
import { EvidenceBoardScene } from "./scenes/EvidenceBoardScene";

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  parent: "game",
  width: 960,
  height: 540,
  backgroundColor: "#000000",
  physics: { 
    default: "arcade", 
    arcade: { 
      debug: false,
      gravity: { x: 0, y: 0 }
    } 
  },
  scene: [BootScene, MenuScene, PrologueScene, HospitalEntryScene, EvidenceBoardScene],
  scale: { 
    mode: Phaser.Scale.FIT, 
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: 960,
    height: 540
  },
  audio: {
    disableWebAudio: false
  }
};

new Phaser.Game(config);
