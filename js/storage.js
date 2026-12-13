// Local Storage: tepat satu nilai progres, lastCompletedDay.
const KEY = 'lastCompletedDay';

export function getLastCompletedDay() {
  try {
    const v = parseInt(localStorage.getItem(KEY), 10);
    return Number.isFinite(v) && v > 0 ? v : 0;
  } catch {
    return 0;
  }
}

export function setLastCompletedDay(day) {
  try {
    localStorage.setItem(KEY, String(day));
  } catch {
    /* storage penuh / diblokir: abaikan */
  }
}
