/**
 * LocalStorage Progress & Settings Persistence for MPC Sample Studio
 */

const STORAGE_KEY = 'mpc_sample_studio_v1';

const DEFAULT_STATE = {
  activeKitId: 'bb-02',
  bpm: 86,
  swing: 60,
  completedLabSteps: [],
  completedHardwareItems: [],
  completedKitDrills: [],
  completedFlipObjectives: [],
  graderBestScore: 0,
  graderBestStreak: 0,
  graderTotalHits: 0,
  customCcMap: null
};

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      completedLabSteps: Array.isArray(parsed.completedLabSteps) ? parsed.completedLabSteps : [],
      completedHardwareItems: Array.isArray(parsed.completedHardwareItems) ? parsed.completedHardwareItems : [],
      completedKitDrills: Array.isArray(parsed.completedKitDrills) ? parsed.completedKitDrills : [],
      completedFlipObjectives: Array.isArray(parsed.completedFlipObjectives) ? parsed.completedFlipObjectives : []
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveProgress(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore private mode quota errors
  }
}

export function resetProgress() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {}
  return { ...DEFAULT_STATE };
}
