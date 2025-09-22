/* Shared game configuration constants */
const NORMAL_CAMELS = [
  { name: 'blue', hex: '#3b82f6', type: 'normal', direction: 1 },
  { name: 'purple', hex: '#a855f7', type: 'normal', direction: 1 },
  { name: 'green', hex: '#22c55e', type: 'normal', direction: 1 },
  { name: 'red', hex: '#ef4444', type: 'normal', direction: 1 },
  { name: 'yellow', hex: '#facc15', type: 'normal', direction: 1 },
];

const CHAOS_CAMELS = [
  { name: 'white', hex: '#e5e7eb', type: 'chaos', direction: -1 },
  { name: 'black', hex: '#475569', type: 'chaos', direction: -1 },
];

const ALL_CAMELS = [...NORMAL_CAMELS, ...CHAOS_CAMELS];

const TRACK_LEN = 16; // finish line when a forward camel reaches or exceeds this index
