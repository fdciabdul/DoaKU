import { defineStore } from 'pinia'

export const useRuqyahStore = defineStore('ruqyah', {
  state: () => ({
    // Normalized ayah data keyed by global ayah number
    ayahs: {},
    // Ordered groups matching RUQYAH_AYAHS structure
    primaryGroups: [],
    additionalGroups: [],
    isLoading: false,
    loadingProgress: 0,
    error: null,
    lastFetchedAt: null
  }),
  getters: {
    getAyah: (state) => (globalNumber) => state.ayahs[globalNumber],
    allGlobalNumbers() {
      const primary = this.primaryGroups.flatMap(g => g.globalNumbers)
      const additional = this.additionalGroups.flatMap(g => g.globalNumbers)
      return [...primary, ...additional]
    },
    // Full playback queue including taawudh + bismillah between surahs
    allQueueItems() {
      const items = []
      const allGroups = [...this.primaryGroups, ...this.additionalGroups]
      for (const group of allGroups) {
        if (group.surah === 1) {
          items.push('taawudh')
        }
        if (group.ayahStart === 1 && group.surah !== 1 && group.surah !== 9) {
          items.push('bismillah')
        }
        items.push(...group.globalNumbers)
      }
      return items
    },
    isReady: (state) => state.primaryGroups.length > 0 && !state.isLoading
  }
})
