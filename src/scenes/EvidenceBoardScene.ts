import Phaser from "phaser";

export class EvidenceBoardScene extends Phaser.Scene {
  private evidenceItems: string[] = [
    "Missing Person Report - June Morrison",
    "Security Badge Access Log - East Wing",
    "Patient Transfer Records - Ward 13",
    "Maintenance Report - Ventilation System",
    "Staff Schedule - Night Shift Anomalies"
  ];

  constructor() { super("EvidenceBoard"); }

  create() {
    this.cameras.main.setBackgroundColor("#1a1a1a");

    // Title
    this.add.text(480, 60, "EVIDENCE BOARD", {
      fontFamily: "monospace",
      fontSize: "24px",
      color: "#ffffff"
    }).setOrigin(0.5);

    // Background board
    this.add.rectangle(480, 300, 800, 400, 0x2a2a2a);
    this.add.rectangle(480, 300, 800, 400, 0x000000, 0).setStrokeStyle(2, 0x555555);

    // Evidence items
    this.evidenceItems.forEach((item, index) => {
      const y = 180 + index * 50;
      
      // Evidence card background
      const card = this.add.rectangle(480, y, 700, 40, 0x3a3a3a);
      card.setStrokeStyle(1, 0x666666);
      
      // Evidence text
      const text = this.add.text(480, y, item, {
        fontFamily: "monospace",
        fontSize: "14px",
        color: "#dddddd"
      }).setOrigin(0.5);

      // Make interactive
      card.setInteractive();
      text.setInteractive();

      const showDetails = () => {
        this.showEvidenceDetails(item, index);
      };

      card.on('pointerover', () => {
        card.setFillStyle(0x4a4a4a);
        text.setColor("#ffffff");
      });

      card.on('pointerout', () => {
        card.setFillStyle(0x3a3a3a);
        text.setColor("#dddddd");
      });

      card.on('pointerdown', showDetails);
      text.on('pointerdown', showDetails);
    });

    // Back button
    const backButton = this.add.text(480, 480, "[ Press ESC to return ]", {
      fontFamily: "monospace",
      fontSize: "16px",
      color: "#888888"
    }).setOrigin(0.5);

    this.tweens.add({ 
      targets: backButton, 
      alpha: 0.5, 
      duration: 1000, 
      yoyo: true, 
      repeat: -1 
    });

    // Input handling
    this.input.keyboard!.on("keydown-ESC", () => {
      this.scene.start("HospitalEntry");
    });

    // Atmospheric effects
    this.time.addEvent({
      delay: 5000,
      loop: true,
      callback: () => {
        if (Math.random() < 0.3) {
          this.cameras.main.shake(40, 0.001);
          try {
            this.sound.play("june_hum", { volume: 0.1, detune: Phaser.Math.Between(-40, -20) });
          } catch (e) {
            // Silent fail if audio not available
          }
        }
      }
    });
  }

  private showEvidenceDetails(item: string, index: number) {
    const details = [
      "Dr. June Morrison, 34, last seen entering East Wing at 11:47 PM. No exit recorded.",
      "Badge access shows June entered Ward 13 at 11:52 PM. Motion sensors failed to trigger.",
      "Three patients transferred to East Wing the night June disappeared. All records classified.",
      "Ventilation system in East Wing shows unusual air pressure readings. Multiple duct access points unsealed.",
      "June volunteered for extra night shifts in the weeks before her disappearance. Unusual behavior noted."
    ];

    // Create detail overlay
    const overlay = this.add.rectangle(480, 270, 900, 500, 0x000000, 0.8);
    overlay.setInteractive();

    const detailBox = this.add.rectangle(480, 270, 700, 300, 0x1a1a1a);
    detailBox.setStrokeStyle(2, 0x666666);

    const titleText = this.add.text(480, 180, item, {
      fontFamily: "monospace",
      fontSize: "16px",
      color: "#ffffff"
    }).setOrigin(0.5);

    const detailText = this.add.text(480, 270, details[index], {
      fontFamily: "monospace",
      fontSize: "14px",
      color: "#dddddd",
      align: "center",
      wordWrap: { width: 650 }
    }).setOrigin(0.5);

    const closeText = this.add.text(480, 380, "[ Click anywhere to close ]", {
      fontFamily: "monospace",
      fontSize: "12px",
      color: "#888888"
    }).setOrigin(0.5);

    // Close on click
    overlay.on('pointerdown', () => {
      overlay.destroy();
      detailBox.destroy();
      titleText.destroy();
      detailText.destroy();
      closeText.destroy();
    });

    // Audio effect
    try {
      this.sound.play("vent_clang", { volume: 0.3, detune: -20 });
    } catch (e) {
      // Silent fail if audio not available
    }
  }
}
