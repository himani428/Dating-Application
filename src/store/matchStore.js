import { create } from 'zustand';

/**
 * Global in-memory store for likes/dislikes.
 * No backend/persistence — purely frontend as requested.
 */
export const useMatchStore = create((set, get) => ({
  liked: [],
  disliked: [],
  likeCounts: {},

  likePerson: (person) => {
    if (!person || !person.id) return;
    const current = get().liked || [];
    const exists = current.some((p) => p?.id === person.id);
    const next = exists ? current : [...current, person];
    const counts = {
      ...get().likeCounts,
      [person.id]: (get().likeCounts[person.id] || 0) + 1,
    };
    set({ liked: next, likeCounts: counts });
  },

  dislikePerson: (person) => {
    if (!person || !person.id) return;
    const current = get().disliked || [];
    const exists = current.some((p) => p?.id === person.id);
    set({ disliked: exists ? current : [...current, person] });
  },

  removeLiked: (id) => {
    if (!id) return;
    set({ liked: (get().liked || []).filter((p) => p?.id !== id) });
  },

  // helpers for UI
  isLiked: (id) => (get().liked || []).some((p) => p?.id === id),
  isDisliked: (id) => (get().disliked || []).some((p) => p?.id === id),
}));

/**
 * Tiny helper used by CronWatcher in App.js.
 * Returns a stable snapshot-like object with the current likeCounts.
 */
export function useLikeCounters() {
  const likeCounts = useMatchStore((s) => s.likeCounts);
  return { current: likeCounts };
}
