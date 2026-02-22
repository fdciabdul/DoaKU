import { audioManager } from '@/services/audio/audioManager'
import { useAudioStore } from '@/stores/audio'
import { useRuqyahStore } from '@/stores/ruqyah'
import { useSettingsStore } from '@/stores/settings'
import { useProgressStore } from '@/stores/progress'
import { getAyahAudioUrl } from '@/data/quranMeta'

// Global flag: event listeners are set up once, not per component
let _initialized = false

function _initGlobalListeners() {
  if (_initialized) return
  _initialized = true

  const audioStore = useAudioStore()

  audioManager.on('timeupdate', ({ currentTime, duration }) => {
    audioStore.currentTime = currentTime
    audioStore.duration = duration
  })

  audioManager.on('buffering', (val) => {
    audioStore.isBuffering = val
  })

  audioManager.on('ended', () => {
    if (audioStore.repeatMode === 'one') {
      _playQueueItem(audioStore.queue[audioStore.queueIndex])
      return
    }
    // Auto-advance to next
    if (audioStore.hasNext) {
      audioStore.queueIndex++
      _playQueueItem(audioStore.queue[audioStore.queueIndex])
    } else if (audioStore.repeatMode === 'all' && audioStore.queue.length > 0) {
      audioStore.queueIndex = 0
      _playQueueItem(audioStore.queue[0])
    } else {
      // Queue finished
      audioStore.currentAyah = null
      audioStore.currentLabel = ''
      audioStore.isPlaying = false
      audioStore.currentTime = 0
      audioStore.duration = 0
      audioStore.queue = []
      audioStore.queueIndex = -1
    }
  })

  audioManager.on('next', () => {
    if (!audioStore.hasNext) return
    audioStore.queueIndex++
    _playQueueItem(audioStore.queue[audioStore.queueIndex])
  })

  audioManager.on('prev', () => {
    if (!audioStore.hasPrev) return
    audioStore.queueIndex--
    _playQueueItem(audioStore.queue[audioStore.queueIndex])
  })
}

// Play any queue item: string ('taawudh'/'bismillah') or number (global ayah)
function _playQueueItem(item) {
  const audioStore = useAudioStore()
  const settingsStore = useSettingsStore()

  if (item === 'taawudh') {
    const audioUrl = `/audio/${settingsStore.reciterId}/audhubillah.mp3`
    audioStore.currentAyah = 'taawudh'
    audioStore.currentLabel = "A'udhu billah"
    audioStore.isPlaying = true
    audioStore.isBuffering = true
    audioManager.play(audioUrl)
    audioManager.updateMetadata("A'udhu billahi minash shaytanir rajim", settingsStore.reciterName)
    return
  }

  if (item === 'bismillah') {
    const audioUrl = `/audio/${settingsStore.reciterId}/1.mp3`
    audioStore.currentAyah = 'bismillah'
    audioStore.currentLabel = 'Bismillah'
    audioStore.isPlaying = true
    audioStore.isBuffering = true
    audioManager.play(audioUrl)
    audioManager.updateMetadata('Bismillahir rahmanir rahim', settingsStore.reciterName)
    return
  }

  // Quran CDN item: { surah, ayah, label }
  if (typeof item === 'object' && item.surah && item.ayah) {
    const audioUrl = getAyahAudioUrl(item.surah, item.ayah)
    const label = item.label || `${item.surah}:${item.ayah}`
    audioStore.currentAyah = `q-${item.surah}-${item.ayah}`
    audioStore.currentLabel = label
    audioStore.isPlaying = true
    audioStore.isBuffering = true
    audioManager.play(audioUrl)
    audioManager.updateMetadata(label, 'Mishary Rashid Al-Afasy')
    return
  }

  // Regular ruqyah ayah (global number)
  const ruqyahStore = useRuqyahStore()
  const progressStore = useProgressStore()
  const ayah = ruqyahStore.getAyah(item)
  if (!ayah) return

  audioStore.currentAyah = item
  audioStore.currentLabel = `${ayah.surahName}: ${ayah.ayahInSurah}`
  audioStore.isPlaying = true
  audioStore.isBuffering = true

  audioManager.play(ayah.audioUrl)
  audioManager.updateMetadata(
    `${ayah.surahName}: ${ayah.ayahInSurah}`,
    settingsStore.reciterName
  )

  progressStore.markAsRead(item)
}

export function useAudio() {
  _initGlobalListeners()

  const audioStore = useAudioStore()
  const ruqyahStore = useRuqyahStore()

  function playAyah(globalNumber) {
    // When playing a single ayah manually, set it as a single-item queue
    audioStore.queue = [globalNumber]
    audioStore.queueIndex = 0
    _playQueueItem(globalNumber)
  }

  function playAll() {
    const allItems = ruqyahStore.allQueueItems
    if (allItems.length === 0) return
    audioStore.queue = [...allItems]
    audioStore.queueIndex = 0
    _playQueueItem(allItems[0])
  }

  function pause() {
    audioManager.pause()
    audioStore.isPlaying = false
  }

  function resume() {
    audioManager.resume()
    audioStore.isPlaying = true
  }

  function stop() {
    audioManager.stop()
    audioStore.currentAyah = null
    audioStore.currentLabel = ''
    audioStore.isPlaying = false
    audioStore.currentTime = 0
    audioStore.duration = 0
    audioStore.queue = []
    audioStore.queueIndex = -1
  }

  function next() {
    if (!audioStore.hasNext) {
      if (audioStore.repeatMode === 'all' && audioStore.queue.length > 0) {
        audioStore.queueIndex = 0
        _playQueueItem(audioStore.queue[0])
      } else {
        stop()
      }
      return
    }
    audioStore.queueIndex++
    _playQueueItem(audioStore.queue[audioStore.queueIndex])
  }

  function prev() {
    if (!audioStore.hasPrev) return
    audioStore.queueIndex--
    _playQueueItem(audioStore.queue[audioStore.queueIndex])
  }

  function seek(time) {
    audioManager.seek(time)
  }

  /**
   * Play a single Quran ayah via CDN
   */
  function playQuranAyah(surahNumber, ayahInSurah, label) {
    const item = { surah: surahNumber, ayah: ayahInSurah, label }
    audioStore.queue = [item]
    audioStore.queueIndex = 0
    _playQueueItem(item)
  }

  /**
   * Build queue for an entire surah (or from a specific ayah) and play
   */
  function playQuranSurah(surahNumber, surahName, totalVerses, startFrom = 1) {
    const items = []
    for (let a = startFrom; a <= totalVerses; a++) {
      items.push({ surah: surahNumber, ayah: a, label: `${surahName}: ${a}` })
    }
    if (items.length === 0) return
    audioStore.queue = items
    audioStore.queueIndex = 0
    _playQueueItem(items[0])
  }

  return { playAyah, playAll, pause, resume, stop, next, prev, seek, playQuranAyah, playQuranSurah }
}
