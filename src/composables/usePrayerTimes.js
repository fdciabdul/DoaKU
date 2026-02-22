import { ref, onMounted } from 'vue'

const PRAYER_NAMES = {
  Fajr: 'Subuh',
  Sunrise: 'Syuruq',
  Dhuhr: 'Dzuhur',
  Asr: 'Ashar',
  Maghrib: 'Maghrib',
  Isha: 'Isya'
}

const CACHE_KEY = 'myruqyah_prayer_times'
const CACHE_TTL = 6 * 60 * 60 * 1000 // 6 hours

export function usePrayerTimes() {
  const times = ref(null)
  const loading = ref(true)
  const nextPrayer = ref(null)
  const location = ref('')

  function getCached() {
    try {
      const raw = localStorage.getItem(CACHE_KEY)
      if (!raw) return null
      const cached = JSON.parse(raw)
      const today = new Date().toDateString()
      if (cached.date === today && (Date.now() - cached.timestamp) < CACHE_TTL) {
        return cached
      }
    } catch {}
    return null
  }

  function setCache(data) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({
        ...data,
        date: new Date().toDateString(),
        timestamp: Date.now()
      }))
    } catch {}
  }

  function calcNextPrayer(timings) {
    const now = new Date()
    const nowMinutes = now.getHours() * 60 + now.getMinutes()
    const keys = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha']

    for (const key of keys) {
      const [h, m] = timings[key].split(':').map(Number)
      if (h * 60 + m > nowMinutes) {
        return { name: PRAYER_NAMES[key], time: timings[key] }
      }
    }
    // After Isha, next is Fajr tomorrow
    return { name: PRAYER_NAMES.Fajr, time: timings.Fajr, tomorrow: true }
  }

  async function fetchByCoords(lat, lng) {
    const today = new Date()
    const dd = String(today.getDate()).padStart(2, '0')
    const mm = String(today.getMonth() + 1).padStart(2, '0')
    const yyyy = today.getFullYear()

    const res = await fetch(
      `https://api.aladhan.com/v1/timings/${dd}-${mm}-${yyyy}?latitude=${lat}&longitude=${lng}&method=20`
    )
    const json = await res.json()
    return json.data
  }

  async function load() {
    // Try cache first
    const cached = getCached()
    if (cached) {
      times.value = cached.timings
      location.value = cached.location || ''
      nextPrayer.value = calcNextPrayer(cached.timings)
      loading.value = false
      return
    }

    try {
      // Try geolocation
      const pos = await new Promise((resolve, reject) => {
        if (!navigator.geolocation) reject(new Error('No geolocation'))
        navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 5000 })
      })

      const data = await fetchByCoords(pos.coords.latitude, pos.coords.longitude)
      const timings = {}
      for (const key of ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha']) {
        timings[key] = data.timings[key].replace(/\s*\(.*\)/, '')
      }
      const loc = data.meta?.timezone || ''
      times.value = timings
      location.value = loc
      nextPrayer.value = calcNextPrayer(timings)
      setCache({ timings, location: loc })
    } catch {
      // Fallback: Jakarta coordinates
      try {
        const data = await fetchByCoords(-6.2088, 106.8456)
        const timings = {}
        for (const key of ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha']) {
          timings[key] = data.timings[key].replace(/\s*\(.*\)/, '')
        }
        times.value = timings
        location.value = 'Jakarta (default)'
        nextPrayer.value = calcNextPrayer(timings)
        setCache({ timings, location: 'Jakarta (default)' })
      } catch {}
    }

    loading.value = false
  }

  onMounted(load)

  return { times, loading, nextPrayer, location, PRAYER_NAMES }
}
