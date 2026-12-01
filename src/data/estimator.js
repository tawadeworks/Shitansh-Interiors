export const AREA_MIN = 300;
export const AREA_MAX = 1500;
export const AREA_STEP = 50;

export const AREA_TICKS = [300, 600, 900, 1200, 1500];
export const AREA_PRESETS = [300, 400, 650, 1000, 1500];

export const DEFAULT_SCOPE = 'Full Turnkey';
export const SCOPE_TABS = ['Full Turnkey', 'Only Kitchen', 'Kitchen + Living', 'Bedroom & Wardrobe', 'Custom Scope'];

export const ROOM_MODULES = [
  {
    key: 'kitchen',
    title: 'Modular Kitchen',
    detail: 'Cabinets, soft-close hardware & counter',
    summaryLabel: 'Modular Kitchen',
    weight: 0.28,
  },
  {
    key: 'living',
    title: 'Living & Dining',
    detail: 'TV console, seating layout & wall accents',
    summaryLabel: 'Living & Dining',
    weight: 0.22,
  },
  {
    key: 'bedroom',
    title: 'Bedroom & Wardrobe',
    detail: 'Full-height wardrobes, bed & side tables',
    summaryLabel: 'Bedroom & Wardrobe',
    weight: 0.24,
  },
  {
    key: 'lightingCeiling',
    title: 'Lighting & False Ceiling',
    detail: 'Warm LEDs, cove lighting & ceiling work',
    summaryLabel: 'Lighting & Ceiling',
    weight: 0.14,
  },
  {
    key: 'paintDecor',
    title: 'Paint, Polishing & Final Styling',
    detail: 'Interior paint/texture, wood polish & handover styling',
    summaryLabel: 'Paint & Styling',
    weight: 0.12,
    wide: true,
  },
];

export const SCOPE_PRESETS = {
  'Full Turnkey': { kitchen: true, living: true, bedroom: true, lightingCeiling: true, paintDecor: true },
  'Only Kitchen': { kitchen: true, living: false, bedroom: false, lightingCeiling: false, paintDecor: false },
  'Kitchen + Living': { kitchen: true, living: true, bedroom: false, lightingCeiling: true, paintDecor: false },
  'Bedroom & Wardrobe': { kitchen: false, living: false, bedroom: true, lightingCeiling: true, paintDecor: true },
};
