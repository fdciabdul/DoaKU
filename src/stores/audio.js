import { defineStore } from 'pinia'

export const useAudioStore = defineStore('audio', {
  state: () => ({
    currentAyah: null,
    currentLabel: '',
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    isBuffering: false,
    queue: [],
    queueIndex: -1,
    repeatMode: 'none'  // 'none' | 'one' | 'all'
  }),
  getters: {
    progress: (state) => state.duration > 0 ? state.currentTime / state.duration : 0,
    hasNext: (state) => state.queueIndex < state.queue.length - 1,
    hasPrev: (state) => state.queueIndex > 0,
    isActive: (state) => state.currentAyah !== null
  }
})
