import { watchEffect, ref } from 'vue'
import { useSettingsStore } from '@/stores/settings'

let _initialized = false

export function useTheme() {
  if (_initialized) return
  _initialized = true

  const settings = useSettingsStore()
  const resolvedTheme = ref('light')

  function getAutoTheme() {
    const hour = new Date().getHours()
    // Dark mode between 18:00 (6 PM) and 05:59 (6 AM)
    return (hour >= 18 || hour < 6) ? 'dark' : 'light'
  }

  function applyTheme() {
    const theme = settings.theme === 'auto' ? getAutoTheme() : settings.theme
    resolvedTheme.value = theme
    document.documentElement.setAttribute('data-theme', theme)
  }

  // React to settings changes
  watchEffect(applyTheme)

  // Re-check every minute for auto mode (handles hour transitions)
  setInterval(() => {
    if (settings.theme === 'auto') applyTheme()
  }, 60000)
}
