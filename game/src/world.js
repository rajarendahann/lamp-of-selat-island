// Game world, hotspots, puzzles, and character state with ambience
export const WORLD_WIDTH = 1280;
export const WORLD_HEIGHT = 720;

export function createWorld() {
  const state = {
    lampLit: false,
    radioTalkCount: 0,
    crateOpen: false,
    boatArrived: false,
    darmaX: 350,
    darmaTargetX: 350,
    darmaWalking: false,
    darmaLegBob: 0,
    darmaTalkCount: 0,
    gameOver: false,
    time: 0
  };

  const hotspots = [
    { id: 'lamp', x: 530, y: 180, w: 220, h: 240, label: 'Brass Lamp' },
    { id: 'radio', x: 900, y: 280, w: 200, h: 160, label: 'Old Radio' },
    { id: 'crate', x: 150, y: 430, w: 220, h: 170, label: 'Wooden Crate' },
    { id: 'darma', x: 280, y: 300, w: 140, h: 300, label: 'Pak Darma' }
  ];

  // Dust motes for lamplight ambience
  const dustMotes = [];
  for (let i = 0; i < 40; i++) {
    dustMotes.push({
      x: Math.random() * WORLD_WIDTH,
      y: Math.random() * WORLD_HEIGHT,
      vx: (Math.random() - 0.5) * 15,
      vy: -10 - Math.random() * 20,
      size: 1 + Math.random() * 2.5,
      alpha: 0.2 + Math.random() * 0.5
    });
  }

  // Smoke particles from pipe
  const smokeParticles = [];
  let smokeTimer = 0;

  return {
    state,
    hotspots,
    dustMotes,
    smokeParticles,
    update(dt) {
      state.time += dt;

      if (state.darmaWalking) {
        const dx = state.darmaTargetX - state.darmaX;
        if (Math.abs(dx) < 2) {
          state.darmaX = state.darmaTargetX;
          state.darmaWalking = false;
        } else {
          state.darmaX += Math.sign(dx) * 160 * dt;
          state.darmaLegBob += dt * 12;
        }
      } else {
        // Idle gentle breathing bob
        state.darmaLegBob += dt * 2;
      }

      // Update dust motes
      for (const m of dustMotes) {
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        if (m.y < 0) {
          m.y = WORLD_HEIGHT + 10;
          m.x = Math.random() * WORLD_WIDTH;
        }
        if (m.x < 0) m.x = WORLD_WIDTH;
        if (m.x > WORLD_WIDTH) m.x = 0;
      }

      // Update smoke particles
      smokeTimer += dt;
      if (smokeTimer > 0.6) {
        smokeTimer = 0;
        smokeParticles.push({
          x: state.darmaX + 18,
          y: 330,
          vx: (Math.random() - 0.5) * 10,
          vy: -25 - Math.random() * 15,
          radius: 4 + Math.random() * 4,
          alpha: 0.5
        });
      }

      for (let i = smokeParticles.length - 1; i >= 0; i--) {
        const s = smokeParticles[i];
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.radius += dt * 8;
        s.alpha -= dt * 0.3;
        if (s.alpha <= 0) {
          smokeParticles.splice(i, 1);
        }
      }
    },
    walkTo(x) {
      state.darmaTargetX = Math.max(100, Math.min(WORLD_WIDTH - 200, x));
      state.darmaWalking = true;
    }
  };
}
