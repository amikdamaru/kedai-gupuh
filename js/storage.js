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

// Uang tersimpan setiap hari selesai. ULANG memulai hari dengan uang tersimpan.
const MONEY_KEY = 'money';

export function getMoney() {
  try {
    const v = parseInt(localStorage.getItem(MONEY_KEY), 10);
    return Number.isFinite(v) && v > 0 ? v : 0;
  } catch {
    return 0;
  }
}

export function setMoney(v) {
  try {
    localStorage.setItem(MONEY_KEY, String(Math.max(0, v)));
  } catch {
    /* abaikan */
  }
}
