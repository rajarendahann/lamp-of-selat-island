// Inventory strip along bottom edge
export const ITEM_OIL_CAN = 'oil_can';
export const ITEM_BRASS_KEY = 'brass_key';
export const ITEM_FLARE = 'flare';

export const ITEM_NAMES = {
  [ITEM_OIL_CAN]: 'Oil Can',
  [ITEM_BRASS_KEY]: 'Brass Key',
  [ITEM_FLARE]: 'Flare'
};

export function createInventory() {
  const items = [
    { id: ITEM_OIL_CAN, name: 'Oil Can', unlocked: true },
    { id: ITEM_BRASS_KEY, name: 'Brass Key', unlocked: false },
    { id: ITEM_FLARE, name: 'Flare', unlocked: false }
  ];
  let selectedId = null;

  return {
    getItems() {
      return items.filter(i => i.unlocked);
    },
    unlock(id) {
      const item = items.find(i => i.id === id);
      if (item) item.unlocked = true;
    },
    select(id) {
      if (selectedId === id) {
        selectedId = null;
      } else {
        const item = items.find(i => i.id === id);
        if (item && item.unlocked) selectedId = id;
      }
    },
    getSelected() {
      return selectedId;
    },
    clearSelection() {
      selectedId = null;
    }
  };
}
