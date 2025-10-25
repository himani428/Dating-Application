import { create } from 'zustand';

export const useLikedStore = create((set) => ({
  liked: [],
  addLiked: (person) =>
    set((state) => ({
      liked: [...state.liked, person],
    })),
}));
