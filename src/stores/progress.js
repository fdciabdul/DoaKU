import { defineStore } from 'pinia'

function todayKey() {
  return new Date().toISOString().slice(0, 10)
}

export const useProgressStore = defineStore('progress', {
  state: () => ({
    dailyRecords: {}
  }),
  getters: {
    todayRecord(state) {
      const key = todayKey()
      if (!state.dailyRecords[key]) {
        return { readAyahs: [], repeatCounts: {} }
      }
      return state.dailyRecords[key]
    },
    todayReadCount() {
      return this.todayRecord.readAyahs.length
    },
    todayTotalRepeats() {
      const counts = this.todayRecord.repeatCounts
      return Object.values(counts).reduce((sum, c) => sum + c, 0)
    },
    getRepeatCount() {
      return (globalNumber) => this.todayRecord.repeatCounts[globalNumber] || 0
    },
    streakDays(state) {
      let streak = 0
      const now = new Date()
      for (let i = 0; i < 365; i++) {
        const d = new Date(now)
        d.setDate(d.getDate() - i)
        const key = d.toISOString().slice(0, 10)
        if (state.dailyRecords[key] && state.dailyRecords[key].readAyahs.length > 0) {
          streak++
        } else if (i > 0) {
          break
        }
      }
      return streak
    }
  },
  actions: {
    _ensureToday() {
      const key = todayKey()
      if (!this.dailyRecords[key]) {
        this.dailyRecords[key] = { readAyahs: [], repeatCounts: {} }
      }
    },
    markAsRead(globalNumber) {
      this._ensureToday()
      const key = todayKey()
      if (!this.dailyRecords[key].readAyahs.includes(globalNumber)) {
        this.dailyRecords[key].readAyahs.push(globalNumber)
      }
    },
    incrementRepeat(globalNumber) {
      this._ensureToday()
      const key = todayKey()
      const counts = this.dailyRecords[key].repeatCounts
      counts[globalNumber] = (counts[globalNumber] || 0) + 1
      this.markAsRead(globalNumber)
    }
  },
  persist: true
})
