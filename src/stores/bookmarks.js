import { defineStore } from 'pinia'

export const useBookmarksStore = defineStore('bookmarks', {
  state: () => ({
    bookmarkedAyahs: []
  }),
  getters: {
    isBookmarked: (state) => (globalNumber) => state.bookmarkedAyahs.includes(globalNumber),
    count: (state) => state.bookmarkedAyahs.length
  },
  actions: {
    toggle(globalNumber) {
      const idx = this.bookmarkedAyahs.indexOf(globalNumber)
      if (idx === -1) {
        this.bookmarkedAyahs.push(globalNumber)
      } else {
        this.bookmarkedAyahs.splice(idx, 1)
      }
    }
  },
  persist: true
})
