import Phaser from "phaser";

export class BootScene extends Phaser.Scene {
  constructor() { super("Boot"); }

  preload() {
    // Create simple audio buffers to avoid 403 errors
    // For now, we'll create silent audio to prevent errors
    const silentAudio = "data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvGAeB0CO1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvGAeB0CO1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvGAeB0CO1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvGAeB0CO1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvGAeB0CO1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvGAeB0CO1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvGAeB0CO1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvGAeB0CO1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvGAeB0CO1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvGAeB0CO1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvGAeB0CO1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvGAeB0CO1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvGAeB0CO1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvGAeB0CO1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvGAeB0CO1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvGAeB0CO1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvGAeB0CO1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvGAeB0CO1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvGAeB0CO1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvGAeB0CO1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvGAeB0CO1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvGAeB0CO1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvGAeB0CO1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvGAeB0CO1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvGAeB0CO1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvGAeB0CO1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvGAeB0CO1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvGAeB0CO1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvGAeB0CO1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvGAeB0CO1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvGAeB0CO1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvGAeB0CO1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvGAeB0CO1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvGAeB0CO1/LNeSsFJHfH8N2QQAoUXrTp66hVFA==";
    
    this.load.audio("sting", silentAudio);
    this.load.audio("vent_clang", silentAudio);
    this.load.audio("june_hum", silentAudio);
    this.load.audio("gasp", silentAudio);
    this.load.audio("exhale", silentAudio);

    // 1x1 white dot for primitives
    this.load.image("dot", "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGNgYAAAAAMAASsJTYQAAAAASUVORK5CYII=");
  }

  create() {
    // Procedural spooky face (placeholder)
    const w = 512, h = 512;
    const face = this.textures.createCanvas("ghostFace", w, h);
    if (face) {
      const ctx = face.getContext();
      ctx.fillStyle = "rgba(250,250,255,0.0)";
      ctx.fillRect(0,0,w,h);
      // halo
      ctx.beginPath(); ctx.arc(w/2, h/2, 210, 0, Math.PI*2);
      ctx.fillStyle = "rgba(255,255,255,0.06)"; ctx.fill();
      // face circle
      ctx.beginPath(); ctx.arc(w/2, h/2, 160, 0, Math.PI*2);
      ctx.fillStyle = "rgba(255,255,255,0.92)"; ctx.fill();
      // eyes
      ctx.beginPath(); ctx.arc(w*0.42, h*0.46, 26, 0, Math.PI*2);
      ctx.arc(w*0.58, h*0.46, 26, 0, Math.PI*2);
      ctx.fillStyle = "rgba(10,12,16,0.98)"; ctx.fill();
      // mouth
      ctx.beginPath(); ctx.ellipse(w*0.5, h*0.63, 44, 26, 0, 0, Math.PI*2);
      ctx.fillStyle = "rgba(10,12,16,0.98)"; ctx.fill();
      // hair streaks
      ctx.strokeStyle = "rgba(220,220,255,0.25)"; ctx.lineWidth = 6;
      for (let i=0;i<8;i++){ ctx.beginPath(); ctx.moveTo(w*0.32+i*8, h*0.26); ctx.lineTo(w*0.42+i*6, h*0.1); ctx.stroke(); }
      face.refresh();
    }

    // Simple vignette
    const vig = this.textures.createCanvas("vignette", w, h);
    if (vig) {
      const vctx = vig.getContext();
      const grad = vctx.createRadialGradient(w/2,h/2, 120, w/2,h/2, 260);
      grad.addColorStop(0,"rgba(0,0,0,0.0)");
      grad.addColorStop(1,"rgba(0,0,0,0.85)");
      vctx.fillStyle = grad; vctx.fillRect(0,0,w,h);
      vig.refresh();
    }

    // Chromatic base (blurred scene proxy—here just grey noise)
    const cb = this.textures.createCanvas("chromaBase", w, h);
    if (cb) {
      const c2 = cb.getContext();
      c2.fillStyle = "#777"; c2.fillRect(0,0,w,h);
      for (let i=0;i<800;i++){
        c2.fillStyle = `rgba(200,200,200,${Math.random()*0.08})`;
        c2.fillRect(Math.random()*w, Math.random()*h, 2,2);
      }
      cb.refresh();
    }

    // Vent plate
    const plate = this.textures.createCanvas("ventPlate", 64, 16);
    if (plate) {
      const pctx = plate.getContext();
      pctx.fillStyle = "#727b87"; pctx.fillRect(0,0,64,16);
      pctx.fillStyle = "#444"; for (let x=4;x<64;x+=6){ pctx.fillRect(x,2,2,12); }
      plate.refresh();
    }

    // June silhouette (for behind-vents)
    const june = this.textures.createCanvas("juneSil", 24, 42);
    if (june) {
      const j = june.getContext();
      j.fillStyle = "rgba(255,255,255,0.85)";
      j.fillRect(8,6,8,20); // head/torso blocky silhouette—replace with sprite later
      j.fillRect(6,26,12,2);
      j.fillRect(6,28,4,14); j.fillRect(14,28,4,14);
      june.refresh();
    }

    this.scene.start("Menu");
  }
}
