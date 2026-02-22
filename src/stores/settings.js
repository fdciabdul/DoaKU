import { defineStore } from 'pinia'

export const useSettingsStore = defineStore('settings', {
  state: () => ({
    locale: 'id',
    reciterId: 'ar.alafasy',
    reciterName: 'Mishary Rashid Al-Afasy',
    showTranslation: true,
    showTajweed: true,
    fontSize: 'medium',
    theme: 'auto',  // 'auto' | 'light' | 'dark'
    notificationsEnabled: false,
    reminderTime: '05:00'
  }),
  persist: true
})
