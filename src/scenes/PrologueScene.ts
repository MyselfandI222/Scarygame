import Phaser from "phaser";

export class PrologueScene extends Phaser.Scene {
  private textLines: string[] = [
    "You are Dr. Sarah Chen, a psychiatrist investigating the mysterious disappearance",
    "of patients at Mercy General Hospital.",
    "",
    "Your colleague, June Morrison, vanished three days ago while working the night shift.",
    "",
    "Security footage shows her entering the abandoned east wing...",
    "but never leaving.",
    "",
    "Now you must uncover the truth behind The Forgotten Hospital.",
    "",
    "[ Press SPACE to continue ]"
  ];
  private currentLine = 0;
  private displayedText = "";
  private charIndex = 0;
  private textObject!: Phaser.GameObjects.Text;

  constructor() { super("Prologue"); }

  create() {
    this.cameras.main.setBackgroundColor("#0a0a0f");
    
    this.textObject = this.add.text(480, 270, "", {
      fontFamily: "monospace", 
      fontSize: "16px", 
      color: "#dddddd",
      align: "center",
      lineSpacing: 8
    }).setOrigin(0.5);

    // Start typing effect
    this.typeText();

    // Skip to hospital on space
    this.input.keyboard!.on("keydown-SPACE", () => {
      if (this.currentLine >= this.textLines.length) {
        this.scene.start("HospitalEntry");
      } else {
        // Skip typing effect
        this.displayedText = this.textLines.join('\n');
        this.textObject.setText(this.displayedText);
        this.currentLine = this.textLines.length;
      }
    });

    // Atmospheric audio
    this.time.delayedCall(2000, () => {
      try {
        this.sound.play("june_hum", { volume: 0.15, detune: -20 });
      } catch (e) {
        // Silent fail if audio not available
      }
    });
  }

  private typeText() {
    if (this.currentLine < this.textLines.length) {
      const currentLineText = this.textLines[this.currentLine];
      
      if (this.charIndex < currentLineText.length) {
        this.displayedText += currentLineText[this.charIndex];
        this.textObject.setText(this.displayedText);
        this.charIndex++;
        
        // Add typing sound occasionally
        if (Math.random() < 0.1) {
          // Subtle typing sound using existing audio
        }
        
        this.time.delayedCall(30, () => this.typeText());
      } else {
        // Move to next line
        this.displayedText += '\n';
        this.currentLine++;
        this.charIndex = 0;
        this.time.delayedCall(500, () => this.typeText());
      }
    }
  }
}
