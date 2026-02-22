import { ref, onMounted, onBeforeUnmount } from 'vue'

// Kaaba coordinates
const KAABA_LAT = 21.4225
const KAABA_LNG = 39.8262

function toRad(deg) { return deg * Math.PI / 180 }
function toDeg(rad) { return rad * 180 / Math.PI }

/**
 * Calculate Qibla bearing from a given position
 */
function calcQiblaBearing(lat, lng) {
  const φ1 = toRad(lat)
  const φ2 = toRad(KAABA_LAT)
  const ΔL = toRad(KAABA_LNG - lng)

  const x = Math.sin(ΔL) * Math.cos(φ2)
  const y = Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(ΔL)

  return (toDeg(Math.atan2(x, y)) + 360) % 360
}

/**
 * Get cardinal direction label in Indonesian
 */
function getDirectionLabel(deg) {
  const dirs = ['Utara', 'Timur Laut', 'Timur', 'Tenggara', 'Selatan', 'Barat Daya', 'Barat', 'Barat Laut']
  const idx = Math.round(deg / 45) % 8
  return dirs[idx]
}

export function useQiblaCompass() {
  const qiblaDegree = ref(null)
  const compassHeading = ref(null)
  const direction = ref('')
  const supported = ref(false)
  const permissionNeeded = ref(false)
  const loading = ref(true)

  let orientationHandler = null

  function handleOrientation(e) {
    // webkitCompassHeading for iOS, alpha for Android
    if (e.webkitCompassHeading != null) {
      compassHeading.value = e.webkitCompassHeading
    } else if (e.alpha != null) {
      // On Android with absolute orientation, alpha is degrees from north
      compassHeading.value = e.absolute ? (360 - e.alpha) : null
    }
  }

  async function requestPermission() {
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
      try {
        const perm = await DeviceOrientationEvent.requestPermission()
        if (perm === 'granted') {
          permissionNeeded.value = false
          startListening()
        }
      } catch { /* denied */ }
    }
  }

  function startListening() {
    // Try absolute orientation first (Android)
    if ('ondeviceorientationabsolute' in window) {
      orientationHandler = handleOrientation
      window.addEventListener('deviceorientationabsolute', orientationHandler, true)
      supported.value = true
    } else if ('ondeviceorientation' in window) {
      orientationHandler = handleOrientation
      window.addEventListener('deviceorientation', orientationHandler, true)
      supported.value = true
    }
  }

  onMounted(async () => {
    // Get user location
    try {
      let lat, lng
      // Try to reuse cached prayer times location
      const cached = localStorage.getItem('myruqyah_prayer_times')
      if (cached) {
        const data = JSON.parse(cached)
        if (data.lat && data.lng) {
          lat = data.lat
          lng = data.lng
        }
      }

      if (!lat) {
        const pos = await new Promise((resolve, reject) => {
          if (!navigator.geolocation) reject(new Error('no geo'))
          navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 5000 })
        })
        lat = pos.coords.latitude
        lng = pos.coords.longitude
      }

      const bearing = calcQiblaBearing(lat, lng)
      qiblaDegree.value = Math.round(bearing)
      direction.value = getDirectionLabel(bearing)
    } catch {
      // Fallback: Jakarta
      const bearing = calcQiblaBearing(-6.2088, 106.8456)
      qiblaDegree.value = Math.round(bearing)
      direction.value = getDirectionLabel(bearing)
    }

    loading.value = false

    // Check if iOS permission needed
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
      permissionNeeded.value = true
    } else {
      startListening()
    }
  })

  onBeforeUnmount(() => {
    if (orientationHandler) {
      window.removeEventListener('deviceorientationabsolute', orientationHandler, true)
      window.removeEventListener('deviceorientation', orientationHandler, true)
    }
  })

  return { qiblaDegree, compassHeading, direction, supported, permissionNeeded, requestPermission, loading }
}
