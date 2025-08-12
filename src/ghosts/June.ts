import Phaser from "phaser";
import { VentGraph } from "../systems/VentGraph";
import { ScareDirector } from "../systems/ScareDirector";

export class JuneGhost {
  private scene: Phaser.Scene;
  private graph: VentGraph;
  private sprite: Phaser.GameObjects.Image;
  private currentNode: string;
  private lastHumAt = 0;
  private lastDropAt = 0;

  constructor(scene: Phaser.Scene, graph: VentGraph) {
    this.scene = scene;
    this.graph = graph;
    // Represent June as a pale silhouette (rendered behind vents)
    this.sprite = scene.add.image(0,0,"juneSil").setDepth(150).setAlpha(0.0);
    this.currentNode = Object.keys(graph.nodes)[0];
  }

  /** Call each frame; moves June through vents hunting or misleading. */
  update(targetX: number, targetY: number, playerNoise: number, scare: ScareDirector) {
    if (!this.currentNode) return;

    const node = this.graph.nodes[this.currentNode];
    // Drift sprite toward node pos (vent positions on map)
    this.sprite.x += (node.x - this.sprite.x) * 0.08;
    this.sprite.y += (node.y - this.sprite.y) * 0.08;

    // Appear faintly when close to player
    const dToPlayer = Math.hypot(targetX - node.x, targetY - node.y);
    const targetAlpha = dToPlayer < 220 ? 0.35 : 0.0;
    this.sprite.setAlpha(Phaser.Math.Linear(this.sprite.alpha, targetAlpha, 0.1));

    // Move node step toward player occasionally
    if (Phaser.Math.Between(0, 100) < 2) {
      const next = this.graph.nextToward(this.currentNode, targetX, targetY);
      this.currentNode = next;
    }

    const now = this.scene.time.now / 1000;

    // Hum cue: if it's too quiet, she hums to "fill the void"
    if (playerNoise < 0.25 && now - this.lastHumAt > 4) {
      this.lastHumAt = now;
      try {
        this.scene.sound.play("june_hum", { detune: Phaser.Math.Between(-20, 15), volume: 0.4 });
      } catch (e) {
        // Silent fail if audio not available
      }
    }

    // Vent drop scare: if above player & noisy, drop a grate with a clang
    if (dToPlayer < 140 && playerNoise > 0.55 && now - this.lastDropAt > 6) {
      this.lastDropAt = now;
      scare.perform("VENT_DROP");
      // Fake a vent piece falling next to the player
      const p = this.scene.cameras.main.worldView;
      const gx = Phaser.Math.Clamp(targetX + Phaser.Math.Between(-32, 32), p.x+24, p.right-24);
      const gy = Phaser.Math.Clamp(targetY - 20, p.y+24, p.bottom-24);
      const plate = this.scene.add.image(gx, gy, "ventPlate").setAlpha(0).setDepth(500);
      this.scene.tweens.add({ targets: plate, alpha: 1, y: gy+12, duration: 140, yoyo: true, hold: 60, onComplete: () => plate.destroy() });
    }
  }
}
