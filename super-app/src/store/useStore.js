import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useStore = create(
  persist(
    (set) => ({
      user: null,
      categories: [],
      notes: '',

      setUser: (userData) => set({ user: userData }),
      setCategories: (cats) => set({ categories: cats }),
      setNotes: (text) => set({ notes: text }),
      resetStore: () => set({ user: null, categories: [], notes: '' }),
    }),
    {
      name: 'super-app-storage',
      partialize: (state) => ({
        user: state.user,
        categories: state.categories,
        notes: state.notes,
      }),
    }
  )
)