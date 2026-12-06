// Rich painted scene rendering with ambience, lighting, textures, character silhouette, and hover rings
export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  const DESIGN_WIDTH = 1280;
  const DESIGN_HEIGHT = 720;
  let view = { scale: 1, x: 0, y: 0 };

  function resize() {
    const ratio = window.devicePixelRatio || 1;
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    view.scale = Math.min(canvas.width / DESIGN_WIDTH, canvas.height / DESIGN_HEIGHT);
    view.x = (canvas.width - DESIGN_WIDTH * view.scale) / 2;
    view.y = (canvas.height - DESIGN_HEIGHT * view.scale) / 2;
  }
  resize();
  window.addEventListener('resize', resize);

  return {
    draw(worldState, inventory, dialogue, inputState) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = '#0a0d14';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.setTransform(view.scale, 0, 0, view.scale, view.x, view.y);

      const time = worldState.time || 0;

      // 1. Rich Painted Room Background
      const grad = ctx.createLinearGradient(0, 0, 0, DESIGN_HEIGHT);
      grad.addColorStop(0, '#18110b');
      grad.addColorStop(0.6, '#281a10');
      grad.addColorStop(1, '#1f130a');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, DESIGN_WIDTH, DESIGN_HEIGHT);

      // Wooden Plank Texture Lines (Wall and Floor)
      ctx.strokeStyle = '#120b06';
      ctx.lineWidth = 2;
      for (let y = 60; y < DESIGN_HEIGHT - 100; y += 45) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        // Add subtle wavy plank variation
        ctx.bezierCurveTo(DESIGN_WIDTH * 0.3, y + 2, DESIGN_WIDTH * 0.7, y - 2, DESIGN_WIDTH, y);
        ctx.stroke();
      }

      // Hanging Tools on Wall (Left side)
      ctx.fillStyle = '#22150b';
      ctx.strokeStyle = '#3d2614';
      ctx.lineWidth = 3;
      // Wrench silhouette
      ctx.beginPath();
      ctx.rect(70, 150, 12, 80);
      ctx.arc(76, 145, 10, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      // Coil of rope silhouette
      ctx.beginPath();
      ctx.ellipse(110, 260, 25, 15, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Floor Rug (Woven pattern under desk / center)
      ctx.fillStyle = '#4a2818';
      ctx.strokeStyle = '#6e3b22';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(220, 480, 480, 160, 20);
      ctx.fill();
      ctx.stroke();
      // Rug pattern lines
      ctx.strokeStyle = '#8a4828';
      ctx.lineWidth = 2;
      for (let rx = 240; rx < 680; rx += 40) {
        ctx.beginPath();
        ctx.moveTo(rx, 490);
        ctx.lineTo(rx, 630);
        ctx.stroke();
      }

      // 2. Window & Moonlight / Ocean view
      ctx.fillStyle = '#060a12';
      ctx.fillRect(780, 70, 380, 310);
      ctx.strokeStyle = '#2b1a0d';
      ctx.lineWidth = 14;
      ctx.strokeRect(780, 70, 380, 310);

      // Stars
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(810, 95, 3, 3);
      ctx.fillRect(890, 115, 2, 2);
      ctx.fillRect(1040, 90, 3, 3);
      ctx.fillRect(1110, 130, 2, 2);
      ctx.fillRect(950, 140, 2, 2);

      // Moon
      ctx.fillStyle = '#eef2ff';
      ctx.beginPath();
      ctx.arc(1070, 120, 28, 0, Math.PI * 2);
      ctx.fill();

      // Moonlight Shaft / Beam through window onto floor
      const beamGrad = ctx.createLinearGradient(960, 150, 500, 650);
      beamGrad.addColorStop(0, 'rgba(190, 220, 255, 0.16)');
      beamGrad.addColorStop(1, 'rgba(190, 220, 255, 0.0)');
      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      ctx.moveTo(930, 380);
      ctx.lineTo(1110, 380);
      ctx.lineTo(350, 650);
      ctx.lineTo(150, 650);
      ctx.closePath();
      ctx.fill();

      // Sea
      ctx.fillStyle = '#0b1624';
      ctx.fillRect(780, 270, 380, 110);

      // Animated Waves lapping at window
      ctx.strokeStyle = '#1d334a';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      const waveOffset = Math.sin(time * 3) * 6;
      ctx.moveTo(780, 310 + waveOffset);
      ctx.quadraticCurveTo(870, 300 - waveOffset, 970, 315 + waveOffset);
      ctx.quadraticCurveTo(1070, 330 - waveOffset, 1160, 310 + waveOffset);
      ctx.stroke();

      // Supply boat if arrived
      if (worldState.boatArrived) {
        ctx.fillStyle = '#1c1c1c';
        ctx.fillRect(910, 240, 130, 50);
        ctx.fillStyle = '#ffaa00';
        ctx.fillRect(935, 228, 10, 14);
        ctx.fillStyle = '#3a3a3a';
        ctx.fillRect(955, 215, 14, 25);
      }

      // 3. Wooden Desk & Props
      ctx.fillStyle = '#382211';
      ctx.fillRect(440, 390, 340, 190);
      ctx.fillStyle = '#26150a';
      ctx.fillRect(410, 570, 400, 30); // Desk base trim

      // Oil Can on desk
      ctx.fillStyle = '#c59b27';
      ctx.fillRect(460, 430, 40, 50);
      ctx.fillStyle = '#8a6815';
      ctx.fillRect(455, 425, 50, 8);

      // Brass Lamp Base & Body
      ctx.fillStyle = '#d4af37';
      ctx.beginPath();
      ctx.arc(610, 320, 38, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#444';
      ctx.fillRect(592, 358, 36, 42);
      ctx.fillRect(575, 312, 70, 14);

      // Candle-like Lamp Glow Flicker & Warm Focal Gradient
      const flicker = worldState.lampLit ? (Math.sin(time * 6) * 0.06 + Math.sin(time * 14) * 0.03) : 0;
      if (worldState.lampLit) {
        const warmGrad = ctx.createRadialGradient(610, 310, 15, 610, 310, 700 + flicker * 100);
        warmGrad.addColorStop(0, 'rgba(255, 220, 120, 0.45)');
        warmGrad.addColorStop(0.4, 'rgba(255, 160, 60, 0.2)');
        warmGrad.addColorStop(1, 'rgba(255, 100, 20, 0.0)');
        ctx.fillStyle = warmGrad;
        ctx.fillRect(0, 0, DESIGN_WIDTH, DESIGN_HEIGHT);

        // Flame core
        ctx.fillStyle = '#ff4500';
        ctx.beginPath();
        ctx.arc(610, 295, 16 + flicker * 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffff66';
        ctx.beginPath();
        ctx.arc(610, 290, 9 + flicker * 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const dimGrad = ctx.createRadialGradient(610, 320, 10, 610, 320, 250);
        dimGrad.addColorStop(0, 'rgba(120, 95, 50, 0.25)');
        dimGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = dimGrad;
        ctx.fillRect(0, 0, DESIGN_WIDTH, DESIGN_HEIGHT);
      }

      // Drifting Dust Motes in Lamplight
      if (worldState.dustMotes) {
        for (const m of worldState.dustMotes) {
          const distToLamp = Math.hypot(m.x - 610, m.y - 310);
          const moteAlpha = worldState.lampLit ? Math.max(0.05, m.alpha * (1 - distToLamp / 700)) : m.alpha * 0.3;
          ctx.fillStyle = `rgba(255, 240, 200, ${Math.max(0, moteAlpha)})`;
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Old Radio
      ctx.fillStyle = '#523826';
      ctx.fillRect(910, 310, 180, 110);
      ctx.fillStyle = '#1a1a1a';
      ctx.beginPath();
      ctx.arc(1000, 365, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#d4af37';
      ctx.fillRect(930, 330, 24, 16);
      ctx.strokeStyle = '#382211';
      ctx.lineWidth = 3;
      ctx.strokeRect(910, 310, 180, 110);

      // Wooden Crate
      ctx.fillStyle = '#61432f';
      ctx.fillRect(150, 430, 220, 170);
      ctx.strokeStyle = '#382211';
      ctx.lineWidth = 5;
      ctx.strokeRect(150, 430, 220, 170);
      ctx.beginPath();
      ctx.moveTo(150, 430); ctx.lineTo(370, 600);
      ctx.moveTo(370, 430); ctx.lineTo(150, 600);
      ctx.stroke();
      if (!worldState.crateOpen) {
        ctx.fillStyle = '#d4af37';
        ctx.beginPath();
        ctx.arc(260, 515, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#222';
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // 4. Pak Darma Character Silhouette (Peci, Sarung, Pipe with Smoke, Smooth Bob)
      const dx = worldState.darmaX;
      const darmaBob = Math.sin(worldState.darmaLegBob) * 6;

      // Body / Shirt (Navy/Blue coastal tunic)
      ctx.fillStyle = '#28384f';
      ctx.fillRect(dx - 35, 350 + darmaBob, 70, 150);

      // Head
      ctx.fillStyle = '#d4b29c';
      ctx.fillRect(dx - 26, 305 + darmaBob, 52, 50);

      // Peci Cap (Traditional black velvet cap)
      ctx.fillStyle = '#141414';
      ctx.fillRect(dx - 30, 290 + darmaBob, 60, 20);

      // Sarung (Woven plaid/striped sarong wrap)
      ctx.fillStyle = '#7a2222';
      ctx.fillRect(dx - 38, 480, 76, 110);
      ctx.strokeStyle = '#521414';
      ctx.lineWidth = 2;
      for (let sy = 495; sy < 580; sy += 18) {
        ctx.beginPath();
        ctx.moveTo(dx - 38, sy);
        ctx.lineTo(dx + 38, sy);
        ctx.stroke();
      }

      // Pipe & Glowing Ember
      ctx.fillStyle = '#332211';
      ctx.fillRect(dx + 12, 335 + darmaBob, 26, 8);
      ctx.fillStyle = '#ff4500'; // glowing ember
      ctx.beginPath();
      ctx.arc(dx + 38, 339 + darmaBob, 4, 0, Math.PI * 2);
      ctx.fill();

      // Smoke Wisps
      if (worldState.smokeParticles) {
        for (const s of worldState.smokeParticles) {
          ctx.fillStyle = `rgba(220, 220, 220, ${Math.max(0, s.alpha)})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 5. Inventory Strip
      ctx.fillStyle = '#17100b';
      ctx.fillRect(0, 620, DESIGN_WIDTH, 100);
      ctx.strokeStyle = '#3d2614';
      ctx.lineWidth = 4;
      ctx.strokeRect(0, 620, DESIGN_WIDTH, 100);

      const items = inventory.getItems();
      const selected = inventory.getSelected();
      items.forEach((item, idx) => {
        const sx = 400 + idx * 120;
        const sy = 635;
        const isSelected = selected === item.id;
        ctx.fillStyle = isSelected ? '#523826' : '#26150a';
        ctx.fillRect(sx, sy - (isSelected ? 10 : 0), 100, 70);
        ctx.strokeStyle = isSelected ? '#ffcc00' : '#8b5a2b';
        ctx.lineWidth = isSelected ? 3 : 2;
        ctx.strokeRect(sx, sy - (isSelected ? 10 : 0), 100, 70);

        ctx.fillStyle = '#fff';
        ctx.font = '16px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(item.name, sx + 50, sy + 35 - (isSelected ? 10 : 0));
      });

      // 6. Dialogue Box
      if (dialogue.isActive()) {
        ctx.fillStyle = '#f4e8c1';
        ctx.fillRect(140, 450, 1000, 150);
        ctx.strokeStyle = '#523826';
        ctx.lineWidth = 6;
        ctx.strokeRect(140, 450, 1000, 150);

        ctx.fillStyle = '#26150a';
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('Pak Darma / Radio:', 170, 490);

        ctx.font = '20px sans-serif';
        ctx.fillText(dialogue.getText(), 170, 535);

        ctx.fillStyle = '#8b5a2b';
        ctx.font = '14px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('[Click to continue]', 1110, 580);
      }

      // Win State Chapter Complete Card
      if (worldState.boatArrived && !dialogue.isActive()) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.88)';
        ctx.fillRect(340, 190, 600, 320);
        ctx.strokeStyle = '#d4af37';
        ctx.lineWidth = 4;
        ctx.strokeRect(340, 190, 600, 320);

        ctx.fillStyle = '#d4af37';
        ctx.font = 'bold 36px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CHAPTER COMPLETE', DESIGN_WIDTH / 2, 260);

        ctx.fillStyle = '#fff';
        ctx.font = '22px sans-serif';
        ctx.fillText('The supply boat has arrived at Selat Island.', DESIGN_WIDTH / 2, 325);
        ctx.fillText('The lighthouse shines brightly through the night.', DESIGN_WIDTH / 2, 365);

        ctx.fillStyle = '#8b5a2b';
        ctx.fillRect(540, 410, 200, 50);
        ctx.strokeStyle = '#d4af37';
        ctx.lineWidth = 2;
        ctx.strokeRect(540, 410, 200, 50);
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('Restart Game', DESIGN_WIDTH / 2, 442);
      }

      // Ripple Effect
      const ripple = inputState.getRipple();
      if (ripple) {
        ctx.strokeStyle = `rgba(255, 204, 0, ${ripple.alpha})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 7. Cursor, Hover Highlight Ring & Floating Cursor Label
      const mouse = inputState.getMouse();
      const hovered = inputState.getHovered();
      if (mouse.x >= 0 && mouse.y >= 0) {
        // Hover Highlight Ring around Hotspot
        if (hovered) {
          ctx.strokeStyle = '#ffcc00';
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          const centerX = hovered.x + hovered.w / 2;
          const centerY = hovered.y + hovered.h / 2;
          const radius = Math.max(hovered.w, hovered.h) * 0.55;
          ctx.arc(centerX, centerY, radius + Math.sin(time * 8) * 4, 0, Math.PI * 2);
          ctx.stroke();

          // Floating Cursor Label
          ctx.fillStyle = 'rgba(10, 13, 20, 0.88)';
          ctx.fillRect(mouse.x + 18, mouse.y + 18, hovered.label.length * 11 + 24, 34);
          ctx.strokeStyle = '#d4af37';
          ctx.lineWidth = 2;
          ctx.strokeRect(mouse.x + 18, mouse.y + 18, hovered.label.length * 11 + 24, 34);
          ctx.fillStyle = '#fff';
          ctx.font = '16px sans-serif';
          ctx.textAlign = 'left';
          ctx.fillText(hovered.label, mouse.x + 30, mouse.y + 40);
        }

        // Custom Cursor Dot
        ctx.fillStyle = '#ffcc00';
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }
  };
}
