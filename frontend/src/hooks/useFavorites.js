import { useState } from 'react';

// Saved cars stay on the visitor's phone. No account is needed.
const storageKey = 'kaystech-saved-cars';

function readSaved() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(storageKey));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function useFavorites() {
  const [savedIds, setSavedIds] = useState(readSaved);

  function toggleSaved(id) {
    const next = savedIds.includes(id) ? savedIds.filter((item) => item !== id) : [...savedIds, id];
    setSavedIds(next);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // Private browsing can block storage. The heart still works until the page closes.
    }
  }

  return { savedIds, toggleSaved };
}

export default useFavorites;
