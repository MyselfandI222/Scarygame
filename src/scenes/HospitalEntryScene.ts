import Phaser from "phaser";
import { CameraFX } from "../systems/CameraFX";
import { ScareDirector } from "../systems/ScareDirector";
import { VentGraph } from "../systems/VentGraph";
import { JuneGhost } from "../ghosts/June";

export class HospitalEntryScene extends Phaser.Scene {
  private player!: Phaser.Types.Physics.Arcade.SpriteWithDynamicBody;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private keys!: any;
  private noiseBar!: Phaser.GameObjects.Rectangle;
  private breathGauge!: Phaser.GameObjects.Rectangle;
  private fx!: CameraFX;
  private scare!: ScareDirector;
  private ventGraph!: VentGraph;
  private june!: JuneGhost;

  private breathHold = 0;       // seconds held
  private breathCooldown = 0;   // seconds until can hold again
  private stillTimer = 0;
  private lastMove = { x: 0, y: 0 };

  constructor() { super("HospitalEntry"); }

  create() {
    // WORLD
    this.cameras.main.setBackgroundColor("#0b0c10");
    const bounds = { w: 1920, h: 1080 };
    this.physics.world.setBounds(0, 0, bounds.w, bounds.h);

    // Simple room blocks (walls as static bodies)
    const walls = this.physics.add.staticGroup();
    const addWall = (x:number, y:number, w:number, h:number) => {
      const g = this.add.rectangle(x, y, w, h, 0x151922).setOrigin(0);
      this.physics.add.existing(g, true);
      walls.add(g as any);
    };
    addWall(80, 80, 1760, 20);
    addWall(80, 80, 20, 920);
    addWall(80, 980, 1760, 20);
    addWall(1820, 80, 20, 920);
    // A few obstacles
    addWall(420, 240, 240, 20);
    addWall(900, 420, 20, 300);
    addWall(1220, 300, 180, 20);
    addWall(1380, 620, 220, 20);

    // PLAYER
    this.player = this.physics.add
      .sprite(280, 300, "dot")
      .setTint(0x99aaff)
      .setScale(2)
      .setCircle(8)
      .setCollideWorldBounds(true);
    this.physics.add.collider(this.player, walls);

    this.cameras.main.setBounds(0,0,bounds.w,bounds.h);
    this.cameras.main.startFollow(this.player, true, 0.08, 0.08);

    // INPUT
    this.cursors = this.input.keyboard!.createCursorKeys();
    this.keys = this.input.keyboard!.addKeys({ W:"W",A:"A",S:"S",D:"D", SHIFT:"SHIFT", SPACE:"SPACE", E:"E" });

    // UI
    this.noiseBar = this.add.rectangle(20, 20, 120, 8, 0x00ff7b).setOrigin(0,0).setScrollFactor(0).setDepth(2000);
    this.breathGauge = this.add.rectangle(20, 34, 120, 6, 0x7aa2ff).setOrigin(0,0).setScrollFactor(0).setDepth(2000);

    // Camera FX & Scares
    this.fx = new CameraFX(this);
    this.scare = new ScareDirector(this, this.fx);

    // VENTS (positions are over the room—pretend these are duct junctions)
    this.ventGraph = new VentGraph()
      .add("A", 300, 180, ["B"])
      .add("B", 600, 160, ["A","C", "E"])
      .add("C", 940, 180, ["B","D"])
      .add("D", 1280, 200, ["C","F"])
      .add("E", 600, 380, ["B","H"])
      .add("F", 1280, 420, ["D","G"])
      .add("G", 1580, 420, ["F"])
      .add("H", 620, 720, ["E", "I"])
      .add("I", 980, 760, ["H","J"])
      .add("J", 1380, 780, ["I"]);

    this.june = new JuneGhost(this, this.ventGraph);

    // Scripted "first day" slam to set tone (but safe from stacking)
    this.time.delayedCall(3500, () => this.scare.perform("VENT_DROP"));
    this.time.delayedCall(7000, () => this.scare.perform("SCREEN_POP"));

    // Hint text
    this.add.text(20, 50, "WASD/Arrows: Move • Hold SHIFT: Hold breath (quiet, but risky) • SPACE: Hum (mimic June)", 
      { fontSize: "12px", color: "#9aa3b1" }).setScrollFactor(0);

    // Evidence board access
    this.add.text(20, 70, "Press E near the evidence board to investigate", 
      { fontSize: "12px", color: "#9aa3b1" }).setScrollFactor(0);

    // Add evidence board
    const evidenceBoard = this.add.rectangle(1500, 300, 60, 80, 0x3a3a3a);
    evidenceBoard.setStrokeStyle(2, 0x666666);
  }

  update(_: number, dtMs: number) {
    const dt = dtMs / 1000;

    // --- movement ---
    const vx = (this.keys.A.isDown || this.cursors.left.isDown ? -1 : 0) +
               (this.keys.D.isDown || this.cursors.right.isDown ?  1 : 0);
    const vy = (this.keys.W.isDown || this.cursors.up.isDown ? -1 : 0) +
               (this.keys.S.isDown || this.cursors.down.isDown ?  1 : 0);
    const moving = !!(vx || vy);
    const baseSpeed = 210;
    const speed = baseSpeed * (this.isHoldingBreath() ? 0.75 : 1);
    const len = Math.hypot(vx, vy) || 1;
    this.player.setVelocity((vx/len)*speed, (vy/len)*speed);

    // track stillness
    if (Math.abs(this.player.body!.velocity.x) < 1 && Math.abs(this.player.body!.velocity.y) < 1) {
      this.stillTimer += dt;
    } else {
      this.stillTimer = 0;
    }

    // --- breath system ---
    if (this.keys.SHIFT.isDown && this.breathCooldown <= 0) {
      this.breathHold += dt;
      if (this.breathHold > 5.2) {           // over-hold -> involuntary gasp
        try {
          this.sound.play("gasp", { volume: 0.8 });
        } catch (e) {
          // Silent fail if audio not available
        }
        this.fx.shake(120);
        this.breathCooldown = 3.5;
        this.breathHold = 0;
      }
    } else {
      // releasing breath: small audible exhale if held long
      if (this.breathHold > 1.6) {
        try {
          this.sound.play("exhale", { volume: 0.35 });
        } catch (e) {
          // Silent fail if audio not available
        }
      }
      this.breathHold = 0;
      this.breathCooldown = Math.max(0, this.breathCooldown - dt);
    }

    // --- noise model ---
    let noise = 0.12;                          // idle cam hiss
    if (moving) noise += 0.55;
    if (this.isHoldingBreath()) noise *= 0.45; // quieter when holding
    if (this.breathCooldown > 0 && this.breathHold === 0) noise += 0.15; // post-gasp jitters

    // UI reflect noise + breath
    this.noiseBar.width = 120 * Phaser.Math.Clamp(noise, 0, 1);
    this.noiseBar.fillColor = noise > 0.6 ? 0xff425a : (noise > 0.35 ? 0xffc44d : 0x00ff7b);
    const breathFill = this.breathCooldown > 0 ? 0 : (this.breathHold / 5.2);
    this.breathGauge.width = 120 * Phaser.Math.Clamp(breathFill, 0, 1);

    // --- "hum" input: SPACE plays a fragment that can calm June or bait The Orderly later ---
    if (Phaser.Input.Keyboard.JustDown(this.keys.SPACE)) {
      try {
        this.sound.play("june_hum", { volume: 0.25, detune: Phaser.Math.Between(-10, 10) });
      } catch (e) {
        // Silent fail if audio not available
      }
    }

    // Check for evidence board interaction
    if (Phaser.Input.Keyboard.JustDown(this.keys.E)) {
      const distToBoard = Math.hypot(this.player.x - 1500, this.player.y - 300);
      if (distToBoard < 100) {
        this.scene.start("EvidenceBoard");
      }
    }

    // --- June AI ---
    this.june.update(this.player.x, this.player.y, noise, this.scare);

    // --- ScareDirector tick ---
    const inDark = true; // entry is dark; later make light-aware
    this.scare.tick({
      intensity: this.computeIntensity(noise),
      timeSinceLast: 0, // handled internally for cooldown, left here for future logic
      playerNoise: noise,
      playerStillSeconds: this.stillTimer,
      inDarkness: inDark
    });
  }

  private isHoldingBreath() {
    return this.keys.SHIFT.isDown && this.breathCooldown <= 0;
  }

  private computeIntensity(noise: number) {
    // Increase intensity when player is quiet & still (dread build); lower when running around
    const stillFactor = Phaser.Math.Clamp(this.stillTimer / 6, 0, 1);
    return Phaser.Math.Clamp((1 - noise) * 0.6 + stillFactor * 0.6, 0, 1);
  }
}
