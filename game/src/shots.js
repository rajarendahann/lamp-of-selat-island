// Screenshot harness for ?shot= query param
export function stageShot(name, world, inventory, dialogue) {
  if (name === 'start') {
    world.state.lampLit = false;
    world.state.crateOpen = false;
    world.state.boatArrived = false;
    inventory.unlock('oil_can');
    dialogue.show(["Pak Darma: 'The island is quiet tonight, child. We must tend to the lamp before the fog rolls in.'"]);
  } else if (name === 'play') {
    world.state.lampLit = true;
    world.state.crateOpen = false;
    world.state.boatArrived = false;
    inventory.unlock('oil_can');
    inventory.unlock('brass_key');
    dialogue.show(["Radio Weather Voice: 'Warning: storm front passing. A supply boat comes at dawn if the light burns.'"]);
  } else if (name === 'end') {
    world.state.lampLit = true;
    world.state.crateOpen = true;
    world.state.boatArrived = true;
    inventory.unlock('oil_can');
    inventory.unlock('brass_key');
    inventory.unlock('flare');
    dialogue.show(["Pak Darma: 'You lit her good, child. The supply boat has arrived safely at Selat Island.'"]);
  }
}
