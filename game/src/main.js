// Boot and game loop for Lamp of Selat Island
import { createWorld } from './world.js';
import { createInventory } from './inventory.js';
import { createDialogue } from './dialogue.js';
import { createRenderer } from './render.js';
import { createInput } from './input.js';
import { stageShot } from './shots.js';
import { initAudio, playLampIgnite, playRadioMelody, playBoatHorn, playBleep } from './audio.js';

const canvas = document.getElementById('game');
const world = createWorld();
const inventory = createInventory();
const dialogue = createDialogue();
const renderer = createRenderer(canvas);

let lastTime = performance.now();

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

if (shot) {
  stageShot(shot, world, inventory, dialogue);
  requestAnimationFrame(() => {
    renderer.draw(world.state, inventory, dialogue, { getHovered: () => null, getMouse: () => ({x:-100,y:-100}), getRipple: () => null });
    requestAnimationFrame(() => {
      renderer.draw(world.state, inventory, dialogue, { getHovered: () => null, getMouse: () => ({x:-100,y:-100}), getRipple: () => null });
      window.__shotReady = true;
    });
  });
} else {
  dialogue.show(["Pak Darma: 'The island is quiet tonight, child. We must tend to the lamp before the fog rolls in.'"]);

  const input = createInput(canvas, world, inventory, dialogue, {
    onHotspotClick(h) {
      initAudio();
      const selected = inventory.getSelected();

      if (h.id === 'lamp') {
        if (!world.state.lampLit) {
          if (selected === 'oil_can') {
            world.state.lampLit = true;
            playLampIgnite();
            dialogue.show(["Pak Darma: 'You lit her good, child. The light pierces the dark sea.'"]);
            inventory.unlock('brass_key');
          } else {
            dialogue.show(["Pak Darma: 'The lamp needs oil first. Grab the oil can from beside the desk.'"]);
          }
        } else {
          dialogue.show(["Pak Darma: 'The brass lamp burns warm and steady.'"]);
        }
      } else if (h.id === 'radio') {
        if (!world.state.lampLit) {
          dialogue.show(["Old Radio: *Static crackles* ... (The signal is weak while the lighthouse lamp is dark.)"]);
        } else {
          world.state.radioTalkCount++;
          playRadioMelody();
          if (world.state.radioTalkCount === 1) {
            dialogue.show(["Radio Weather Voice: 'Warning: storm front passing. A supply boat comes at dawn if the light burns.'"]);
          } else {
            inventory.unlock('brass_key');
            dialogue.show(["Radio Weather Voice: 'Take this brass key from the compartment. Open the old crate.'"]);
          }
        }
      } else if (h.id === 'crate') {
        if (!world.state.crateOpen) {
          if (selected === 'brass_key') {
            world.state.crateOpen = true;
            inventory.unlock('flare');
            playBleep(700, 'triangle', 0.2);
            dialogue.show(["Pak Darma: 'You opened the crate! The old keeper left a flare inside. Good work.'"]);
            if (world.state.lampLit) {
              world.state.boatArrived = true;
              playBoatHorn();
            }
          } else {
            dialogue.show(["Pak Darma: 'The wooden crate is locked tight. We need a brass key.'"]);
          }
        } else {
          dialogue.show(["Pak Darma: 'An empty crate. The old keeper's gear was well kept.'"]);
        }
      } else if (h.id === 'darma') {
        world.state.darmaTalkCount++;
        if (world.state.boatArrived) {
          dialogue.show(["Pak Darma: 'You lit her good, child. The old keeper would be proud.'"]);
        } else if (world.state.lampLit) {
          dialogue.show(["Pak Darma: 'Selat Island stands strong when the lamp burns bright.'"]);
        } else {
          dialogue.show(["Pak Darma: 'Find the oil can and tend to the lamp, child.'"]);
        }
      }
    }
  });

  window.addEventListener('pointerdown', (e) => {
    if (world.state.boatArrived && !dialogue.isActive()) {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      const x = (e.clientX - rect.left) * scaleX;
      const y = (e.clientY - rect.top) * scaleY;
      if (x >= 540 && x <= 740 && y >= 410 && y <= 460) {
        window.location.reload();
      }
    }
  });

  function gameLoop(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.1);
    lastTime = now;

    world.update(dt);
    dialogue.update(dt);
    input.updateRipple(dt);

    renderer.draw(world.state, inventory, dialogue, input);

    requestAnimationFrame(gameLoop);
  }

  requestAnimationFrame(gameLoop);
}
