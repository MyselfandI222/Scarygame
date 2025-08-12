import Phaser from "phaser";
import { CameraFX } from "./CameraFX";

export type ScareKind = "SCREEN_POP" | "VENT_DROP" | "PROJECTOR_SWAP";

export interface ScareContext {
  intensity: number;        // 0..1 (how primed the player feels)
  timeSinceLast: number;    // seconds
  playerNoise: number;      // 0..1
  playerStillSeconds: number;
  inDarkness: boolean;
}

export class ScareDirector {
  private scene: Phaser.Scene;
  private lastScareAt = 0;
  private cooldown = 7; // min seconds between scares
  private screenGhost?: Phaser.GameObjects.Container;
  private fx: CameraFX;

  constructor(scene: Phaser.Scene, fx: CameraFX) {
    this.scene = scene;
    this.fx = fx;
  }

  /** Call this every update with current context; it may trigger a scare. */
  tick(ctx: ScareContext) {
    const now = this.scene.time.now / 1000;
    const timeSinceLast = now - this.lastScareAt;
    // "Score" a scare opportunity
    let urge = 0;

    // Build tension when quiet/still/dark
    urge += ctx.inDarkness ? 0.25 : 0;
    urge += (1 - ctx.playerNoise) * 0.25;
    urge += Math.min(ctx.playerStillSeconds / 8, 0.25);
    urge += Math.min(timeSinceLast / 20, 0.25);
    urge += ctx.intensity * 0.4;

    if (timeSinceLast < this.cooldown) return;        // hard gate
    if (Phaser.Math.FloatBetween(0, 1) < urge * 0.12) {
      // Choose a scare, weighted by situation
      const choice = this.pickScare(ctx);
      this.perform(choice);
      this.lastScareAt = now;
    }
  }

  private pickScare(ctx: ScareContext): ScareKind {
    // If very still & dark, prefer a full screen pop
    if (ctx.inDarkness && ctx.playerStillSeconds > 3) return "SCREEN_POP";
    // If moving near vents (the scene can force this), favor vent drop
    if (ctx.playerNoise > 0.6) return "VENT_DROP";
    // Otherwise mix
    return Phaser.Math.RND.pick(["SCREEN_POP", "VENT_DROP"]);
  }

  /** Execute the chosen scare. */
  perform(kind: ScareKind) {
    switch (kind) {
      case "SCREEN_POP": this.screenPop(); break;
      case "VENT_DROP": this.ventDropClang(); break;
      case "PROJECTOR_SWAP": /* reserved for later */ break;
    }
  }

  private screenPop() {
    // Create (or reuse) a screen‑space ghost slam
    const gw = this.scene.scale.width;
    const gh = this.scene.scale.height;

    // Lazily create a face container
    if (!this.screenGhost) {
      const c = this.scene.add.container(gw/2, gh/2).setDepth(9999).setVisible(false);
      const bg = this.scene.add.rectangle(0,0, gw,gh, 0x000000, 0.0).setOrigin(0.5);
      const face = this.scene.add.image(0, 10, "ghostFace").setScale(0.1).setAlpha(0);
      const vignette = this.scene.add.image(0, 0, "vignette").setScale(1).setAlpha(0);
      c.add([bg, face, vignette]);
      this.screenGhost = c;
    }
    const c = this.screenGhost;
    c.setVisible(true);

    // Reset state
    const bg = c.list[0] as Phaser.GameObjects.Rectangle;
    const face = c.list[1] as Phaser.GameObjects.Image;
    const vig  = c.list[2] as Phaser.GameObjects.Image;
    bg.setAlpha(0.0);
    face.setAlpha(0).setScale(0.12).setAngle(Phaser.Math.Between(-2,2));
    vig.setAlpha(0);

    // Audio stinger + camera FX
    try {
      this.scene.sound.play("sting", { volume: 0.9 });
    } catch (e) {
      // Silent fail if audio not available
    }
    this.fx.shake(250);
    this.fx.chromaticOffsetPulse();

    // Flash + slam zoom
    this.scene.tweens.killTweensOf([bg, face, vig]);
    
    // Create sequential tween effects
    this.scene.tweens.add({ targets: bg, alpha: 0.45, duration: 40 });
    this.scene.tweens.add({ targets: face, alpha: 1, duration: 40 });
    this.scene.tweens.add({ 
      targets: face, 
      scale: 1.25, 
      duration: 140, 
      ease: "Back.easeOut" 
    });
    this.scene.tweens.add({ targets: vig, alpha: 0.5, duration: 120 });
    this.scene.tweens.add({ 
      targets: [bg, face, vig], 
      alpha: 0, 
      duration: 220, 
      delay: 160, 
      onComplete: () => {
        c.setVisible(false);
      }
    });
  }

  private ventDropClang() {
    // Quick audio + camera knock; the scene can also spawn a vent object near the player.
    try {
      this.scene.sound.play("vent_clang", { volume: 0.65 });
    } catch (e) {
      // Silent fail if audio not available
    }
    this.fx.shake(180);
    this.fx.vignettePulse();
  }
}
