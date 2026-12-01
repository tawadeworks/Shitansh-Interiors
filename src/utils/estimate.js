import { ROOM_MODULES, SCOPE_PRESETS } from '../data/estimator.js';

export const formatArea = (area) => `${area.toLocaleString('en-IN')} sq. ft.`;

const roomsEqual = (a, b) => ROOM_MODULES.every(({ key }) => a[key] === b[key]);

/** Returns the preset tab matching the room selection, or "Custom Scope". */
export function detectScope(rooms) {
  return Object.keys(SCOPE_PRESETS).find((name) => roomsEqual(SCOPE_PRESETS[name], rooms)) ?? 'Custom Scope';
}

/**
 * Same pricing model as the reference estimator:
 * Full Turnkey at 300 sq. ft. = ₹4.0L–₹6.0L and 400 sq. ft. = ₹5.0L–₹7.0L,
 * module weights sum to 1.00, with up to ~12% economy at 1,500 sq. ft.
 */
export function calculateEstimate(area, rooms) {
  const active = ROOM_MODULES.filter(({ key }) => rooms[key]);
  const activeWeight = active.reduce((sum, m) => sum + m.weight, 0);
  const activeCount = active.length;

  const areaRatio = area / 300;
  const sizeEfficiency = 1 - Math.min(0.12, Math.max(0, (area - 300) / 1200) * 0.12);

  let min = 4.0 * areaRatio * activeWeight * sizeEfficiency;
  let max = 6.0 * areaRatio * activeWeight * sizeEfficiency;

  if (activeCount === 5 && area === 300) {
    min = 4.0;
    max = 6.0;
  } else if (activeCount === 5 && area === 400) {
    min = 5.0;
    max = 7.0;
  }

  const labels = active.map((m) => m.summaryLabel);

  return {
    range: `₹${min.toFixed(1)}L – ₹${max.toFixed(1)}L`,
    activeCount,
    note:
      labels.length > 0
        ? `Includes: ${labels.join(', ')}. Final quote depends on finish selection and site measurements.`
        : 'Select at least one space module to generate an estimate.',
  };
}
