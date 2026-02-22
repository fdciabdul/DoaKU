class AudioManager {
  constructor() {
    this.audio = new Audio()
    this.audio.preload = 'auto'
    this._listeners = {}
    this._playId = 0
    this._setupEvents()
    this._setupMediaSession()
  }

  _setupEvents() {
    this.audio.addEventListener('timeupdate', () => {
      this._emit('timeupdate', {
        currentTime: this.audio.currentTime,
        duration: this.audio.duration || 0
      })
    })
    this.audio.addEventListener('ended', () => this._emit('ended'))
    this.audio.addEventListener('play', () => this._emit('play'))
    this.audio.addEventListener('pause', () => this._emit('pause'))
    this.audio.addEventListener('waiting', () => this._emit('buffering', true))
    this.audio.addEventListener('canplay', () => this._emit('buffering', false))
    this.audio.addEventListener('error', () => this._emit('error'))
  }

  _setupMediaSession() {
    if (!('mediaSession' in navigator)) return
    navigator.mediaSession.setActionHandler('play', () => this.resume())
    navigator.mediaSession.setActionHandler('pause', () => this.pause())
    navigator.mediaSession.setActionHandler('previoustrack', () => this._emit('prev'))
    navigator.mediaSession.setActionHandler('nexttrack', () => this._emit('next'))
  }

  updateMetadata(title, artist) {
    if (!('mediaSession' in navigator)) return
    navigator.mediaSession.metadata = new MediaMetadata({
      title,
      artist,
      album: 'DoaKu'
    })
  }

  async play(url) {
    if (!url) return
    const id = ++this._playId

    this.audio.pause()

    // Always force a fresh load - fixes replay after ended,
    // service worker 206 partial content issues, and same-URL replay
    this.audio.removeAttribute('src')
    this.audio.src = url

    if (id !== this._playId) return

    try {
      await this.audio.play()
    } catch {
      // Silently ignore - either autoplay blocked or superseded by newer play()
    }
  }

  pause() {
    this.audio.pause()
  }

  resume() {
    this.audio.play().catch(() => {})
  }

  stop() {
    this._playId++
    this.audio.pause()
    this.audio.removeAttribute('src')
    this.audio.load()
  }

  seek(time) {
    this.audio.currentTime = time
  }

  on(event, fn) {
    if (!this._listeners[event]) this._listeners[event] = []
    this._listeners[event].push(fn)
  }

  off(event, fn) {
    if (!this._listeners[event]) return
    this._listeners[event] = this._listeners[event].filter(f => f !== fn)
  }

  _emit(event, data) {
    if (!this._listeners[event]) return
    this._listeners[event].forEach(fn => fn(data))
  }
}

export const audioManager = new AudioManager()
