import Phaser from "phaser";

export class MenuScene extends Phaser.Scene {
  constructor() { super("Menu"); }

  create() {
    const title = this.add.text(480, 190, "THE FORGOTTEN HOSPITAL", {
      fontFamily: "monospace", fontSize: "32px", color: "#ffffff"
    }).setOrigin(0.5);

    const start = this.add.text(480, 300, "[ Press SPACE to Begin ]", {
      fontFamily: "monospace", fontSize: "18px", color: "#aaaaaa"
    }).setOrigin(0.5);

    this.tweens.add({ targets: start, alpha: 0.1, duration: 900, yoyo: true, repeat: -1 });

    // micro scare on idle
    this.time.addEvent({ delay: 3800, loop: true, callback: () => {
      if (Phaser.Math.Between(0,100) < 18){
        title.setText("THE FORGOTTEN HOSPITAL").setAlpha(0.8);
        this.cameras.main.shake(60, 0.0015);
        try {
          this.sound.play("june_hum", { volume: 0.12, detune: Phaser.Math.Between(-30,30) });
        } catch (e) {
          // Silent fail if audio not available
        }
      }
    }});

    this.input.keyboard!.once("keydown-SPACE", () => this.scene.start("Prologue"));
  }
}
