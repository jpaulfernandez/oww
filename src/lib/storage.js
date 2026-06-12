const KEY = "oww_wish";

export function getSavedWish() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveWish(wish, story) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ wish, story, date: new Date().toISOString() }));
  } catch {
    // private mode etc. — the wish just won't persist
  }
}

export function clearWish() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // ignore
  }
}
