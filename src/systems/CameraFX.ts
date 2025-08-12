import Phaser from "phaser";

/** Camera & screen tricks without custom shaders. */
export class CameraFX {
  private scene: Phaser.Scene;
  private vignette!: Phaser.GameObjects.Image;
  private chroma!: Phaser.GameObjects.Container;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    // Fullscreen vignette image; add once in each scene that uses CameraFX
    const w = scene.scale.width, h = scene.scale.height;
    this.vignette = scene.add.image(w/2, h/2, "vignette").setScrollFactor(0).setDepth(9998).setAlpha(0.0);
    // Fake chromatic aberration using 3 offset images in a container (overlay)
    const base = scene.add.image(w/2, h/2, "chromaBase").setAlpha(0);
    const r = scene.add.image(w/2+1, h/2, "chromaBase").setTint(0xff0000).setAlpha(0);
    const b = scene.add.image(w/2-1, h/2, "chromaBase").setTint(0x0000ff).setAlpha(0);
    this.chroma = scene.add.container(0,0,[base,r,b]).setDepth(9997);
  }

  shake(duration = 200) {
    this.scene.cameras.main.shake(duration, 0.0035);
  }

  vignettePulse() {
    this.scene.tweens.add({
      targets: this.vignette,
      alpha: { from: 0.0, to: 0.35 },
      yoyo: true,
      duration: 180
    });
  }

  chromaticOffsetPulse() {
    const [base, r, b] = this.chroma.list as Phaser.GameObjects.Image[];
    base.setAlpha(0.22); r.setAlpha(0.22); b.setAlpha(0.22);
    const tw = this.scene.tweens;
    tw.add({ targets: r, x: r.x + 2, duration: 60, yoyo: true });
    tw.add({ targets: b, x: b.x - 2, duration: 60, yoyo: true, onComplete: () => {
      base.setAlpha(0); r.setAlpha(0); b.setAlpha(0);
    }});
  }
}
