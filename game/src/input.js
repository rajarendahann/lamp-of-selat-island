// Pointer input, cursor rendering, hotspot hover detection, click routing
import { playBleep } from './audio.js';

export function createInput(canvas, world, inventory, dialogue, callbacks) {
  let mouseX = -100;
  let mouseY = -100;
  let hoveredHotspot = null;
  let clickedRipple = null;

  window.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    mouseX = (e.clientX - rect.left) * scaleX;
    mouseY = (e.clientY - rect.top) * scaleY;

    hoveredHotspot = null;
    for (const h of world.hotspots) {
      if (mouseX >= h.x && mouseX <= h.x + h.w && mouseY >= h.y && mouseY <= h.y + h.h) {
        hoveredHotspot = h;
        break;
      }
    }
  });

  window.addEventListener('pointerdown', (e) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;

    clickedRipple = { x, y, radius: 5, alpha: 1.0 };
    playBleep(520, 'sine', 0.05);

    if (dialogue.isActive()) {
      dialogue.skipOrNext();
      return;
    }

    if (y >= 630) {
      const items = inventory.getItems();
      const slotWidth = 100;
      const startX = 400;
      items.forEach((item, idx) => {
        const sx = startX + idx * (slotWidth + 20);
        if (x >= sx && x <= sx + slotWidth && y <= 700) {
          inventory.select(item.id);
        }
      });
      return;
    }

    if (hoveredHotspot) {
      if (callbacks.onHotspotClick) {
        callbacks.onHotspotClick(hoveredHotspot);
      }
    } else {
      world.walkTo(x);
      inventory.clearSelection();
    }
  });

  return {
    getHovered() {
      return hoveredHotspot;
    },
    getMouse() {
      return { x: mouseX, y: mouseY };
    },
    getRipple() {
      return clickedRipple;
    },
    updateRipple(dt) {
      if (clickedRipple) {
        clickedRipple.radius += dt * 200;
        clickedRipple.alpha -= dt * 2.5;
        if (clickedRipple.alpha <= 0) clickedRipple = null;
      }
    }
  };
}
