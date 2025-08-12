import Phaser from "phaser";

export class AudioManager {
  constructor(private scene: Phaser.Scene) {}

  setMuffle(amount: number) {
    // Quick & dirty global muffle: lower highs by ducking volume + lowpass filter simulation
    const s = this.scene.sound as any;
    if (s._globalVolume !== undefined) s.volume = Phaser.Math.Clamp(1 - amount*0.5, 0.4, 1);
    // (For real: route through WebAudio BiquadFilterNode; kept simple here.)
  }
}
