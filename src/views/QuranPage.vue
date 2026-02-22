<script setup>
import { ref, computed, onMounted, watch, nextTick } from 'vue'
import { useSettingsStore } from '@/stores/settings'
import { useAudioStore } from '@/stores/audio'
import { useAudio } from '@/composables/useAudio'
import { parseTajweed } from '@/utils/tajweedParser'
import SvgIcon from '@/components/common/SvgIcon.vue'
import SurahBanner from '@/components/common/SurahBanner.vue'

const settingsStore = useSettingsStore()
const audioStore = useAudioStore()
const { playQuranAyah, playQuranSurah, pause, resume } = useAudio()

const chapters = ref([])
const selectedSurah = ref(null)
const surahData = ref(null)
const loading = ref(false)
const searchQuery = ref('')
const showPanel = ref(false)

onMounted(async () => {
  const res = await fetch('/data/quran-chapters.json')
  chapters.value = await res.json()
})

const filteredChapters = computed(() => {
  if (!searchQuery.value) return chapters.value
  const q = searchQuery.value.toLowerCase()
  return chapters.value.filter(c =>
    c.transliteration.toLowerCase().includes(q) ||
    c.translation.toLowerCase().includes(q) ||
    c.name.includes(q) ||
    String(c.id).includes(q)
  )
})

const tajweedData = ref({})

async function openSurah(ch) {
  loading.value = true
  selectedSurah.value = ch
  tajweedData.value = {}
  try {
    const [surahRes, tajRes] = await Promise.all([
      fetch(`https://cdn.jsdelivr.net/npm/quran-json@3.1.2/dist/chapters/id/${ch.id}.json`),
      fetch(`https://api.alquran.cloud/v1/surah/${ch.id}/quran-tajweed`).catch(() => null)
    ])
    surahData.value = await surahRes.json()

    if (tajRes && tajRes.ok) {
      const tj = await tajRes.json()
      if (tj.data && tj.data.ayahs) {
        const map = {}
        for (const a of tj.data.ayahs) {
          map[a.numberInSurah] = a.text
        }
        tajweedData.value = map
      }
    }
  } catch {
    surahData.value = null
  }
  loading.value = false
}

function getTajweedHtml(verseId) {
  if (!settingsStore.showTajweed) return null
  const raw = tajweedData.value[verseId]
  return raw ? parseTajweed(raw) : null
}

function closeSurah() {
  selectedSurah.value = null
  surahData.value = null
  showPanel.value = false
}

// --- Audio ---
function isAyahPlaying(verseId) {
  if (!selectedSurah.value) return false
  return audioStore.currentAyah === `q-${selectedSurah.value.id}-${verseId}` && audioStore.isPlaying
}

function toggleAyahPlay(verseId) {
  if (isAyahPlaying(verseId)) {
    pause()
  } else {
    playQuranAyah(selectedSurah.value.id, verseId, `${selectedSurah.value.transliteration}: ${verseId}`)
  }
}

function handlePlayAll() {
  showPanel.value = false
  if (!selectedSurah.value) return
  playQuranSurah(selectedSurah.value.id, selectedSurah.value.transliteration, selectedSurah.value.total_verses)
}

function handlePlayFrom(verseId) {
  showPanel.value = false
  if (!selectedSurah.value) return
  playQuranSurah(selectedSurah.value.id, selectedSurah.value.transliteration, selectedSurah.value.total_verses, verseId)
}

function handlePause() {
  showPanel.value = false
  pause()
}

function togglePanel() {
  showPanel.value = !showPanel.value
}

function closePanel() {
  showPanel.value = false
}

// Auto-scroll to currently playing ayah
watch(() => audioStore.currentAyah, (val) => {
  if (!val || typeof val !== 'string' || !val.startsWith('q-')) return
  nextTick(() => {
    const el = document.querySelector(`[data-qayah="${val}"]`)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
  })
})
</script>

<template>
  <div class="quran-page">
    <!-- Surah Reader -->
    <template v-if="selectedSurah">
      <div class="quran-reader">
        <button class="quran-reader__back" @click="closeSurah">
          <SvgIcon name="arrow-left" :size="20" />
          <span>Kembali</span>
        </button>

        <SurahBanner
          :name-ar="selectedSurah.name"
          :name="selectedSurah.transliteration"
          :meta="`${selectedSurah.translation} · ${selectedSurah.total_verses} ayat · ${selectedSurah.type === 'meccan' ? 'Makkiyah' : 'Madaniyah'}`"
          :number="selectedSurah.id"
        />

        <!-- Bismillah -->
        <div v-if="selectedSurah.id !== 1 && selectedSurah.id !== 9" class="quran-reader__bismillah arabic-text">
          بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
        </div>

        <div v-if="loading" class="quran-reader__loading">Memuat...</div>

        <div v-else-if="surahData" class="quran-reader__ayahs">
          <div
            v-for="verse in surahData.verses"
            :key="verse.id"
            class="quran-reader__ayah"
            :class="{ 'quran-reader__ayah--active': isAyahPlaying(verse.id) }"
            :data-qayah="`q-${selectedSurah.id}-${verse.id}`"
          >
            <div v-if="getTajweedHtml(verse.id)" class="quran-reader__ayah-arabic arabic-text tajweed-text">
              <span v-html="getTajweedHtml(verse.id)" />
              <span class="quran-reader__ayah-num">﴿{{ verse.id }}﴾</span>
            </div>
            <div v-else class="quran-reader__ayah-arabic arabic-text">
              {{ verse.text }}
              <span class="quran-reader__ayah-num">﴿{{ verse.id }}﴾</span>
            </div>
            <div v-if="settingsStore.showTranslation" class="quran-reader__ayah-trans">
              {{ verse.translation }}
            </div>
            <!-- Per-ayah controls -->
            <div class="quran-reader__ayah-controls">
              <button
                class="quran-reader__ayah-play"
                :class="{ 'quran-reader__ayah-play--active': isAyahPlaying(verse.id) }"
                @click="toggleAyahPlay(verse.id)"
              >
                <SvgIcon :name="isAyahPlaying(verse.id) ? 'pause' : 'play'" :size="14" />
              </button>
              <button class="quran-reader__ayah-playfrom" @click="handlePlayFrom(verse.id)">
                <SvgIcon name="play" :size="12" />
                <span>Auto</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Panel Overlay -->
      <Transition name="fade">
        <div v-if="showPanel" class="panel-overlay" @click="closePanel" />
      </Transition>

      <!-- Slide-in Panel -->
      <Transition name="slide-left">
        <div v-if="showPanel" class="play-panel">
          <div class="play-panel__header">
            <SvgIcon name="speaker-audio" :size="18" />
            <span>Audio Player</span>
            <button class="play-panel__close" @click="closePanel">
              <SvgIcon name="close" :size="16" />
            </button>
          </div>
          <div class="play-panel__actions">
            <button class="play-panel__btn" @click="handlePlayAll">
              <SvgIcon name="play" :size="16" />
              <span>Putar dari awal</span>
            </button>
            <button v-if="audioStore.isPlaying" class="play-panel__btn play-panel__btn--stop" @click="handlePause">
              <SvgIcon name="pause" :size="16" />
              <span>Jeda</span>
            </button>
          </div>
        </div>
      </Transition>

      <!-- Pill Button -->
      <button class="fab-pill" @click="togglePanel">
        <SvgIcon :name="audioStore.isPlaying ? 'pause' : 'play'" :size="18" />
        <span class="fab-pill__label">{{ audioStore.isPlaying ? 'Jeda' : 'Putar' }}</span>
      </button>
    </template>

    <!-- Surah List -->
    <template v-else>
      <div class="quran-list">
        <div class="quran-list__search">
          <SvgIcon name="search" :size="18" class="quran-list__search-icon" />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Cari surah..."
            class="quran-list__search-input"
          />
        </div>

        <div class="quran-list__items">
          <button
            v-for="ch in filteredChapters"
            :key="ch.id"
            class="quran-list__item"
            @click="openSurah(ch)"
          >
            <span class="quran-list__item-num">{{ ch.id }}</span>
            <div class="quran-list__item-info">
              <span class="quran-list__item-name">{{ ch.transliteration }}</span>
              <span class="quran-list__item-trans">{{ ch.translation }} · {{ ch.total_verses }} ayat</span>
            </div>
            <span class="quran-list__item-ar">{{ ch.name }}</span>
          </button>
        </div>
      </div>
    </template>
  </div>
</template>

<style lang="scss" scoped>
.quran-page {
  min-height: 60vh;
  padding-bottom: 80px;
}

.quran-list {
  &__search {
    position: sticky;
    top: 0;
    z-index: 10;
    display: flex;
    align-items: center;
    gap: $space-2;
    padding: $space-3 $space-4;
    background: $color-bg-primary;
    border-bottom: 1px solid $color-neutral-200;

    &-icon { color: $color-neutral-400; }

    &-input {
      flex: 1;
      border: none;
      background: none;
      font-size: $font-size-base;
      color: $color-text-primary;
      outline: none;

      &::placeholder { color: $color-neutral-400; }
    }
  }

  &__items {
    display: flex;
    flex-direction: column;
  }

  &__item {
    display: flex;
    align-items: center;
    gap: $space-3;
    padding: $space-3 $space-4;
    border-bottom: 1px solid $color-neutral-200;
    text-align: left;
    transition: background $transition-fast;

    &:active { background: $color-primary-100; }

    &-num {
      @include flex-center;
      width: 32px;
      height: 32px;
      font-size: $font-size-xs;
      font-weight: 700;
      color: $color-primary-700;
      background: $color-primary-100;
      border-radius: $radius-md;
      flex-shrink: 0;
    }

    &-info {
      flex: 1;
      min-width: 0;
    }

    &-name {
      display: block;
      font-size: $font-size-base;
      font-weight: 600;
      color: $color-text-primary;
    }

    &-trans {
      display: block;
      font-size: $font-size-xs;
      color: $color-text-secondary;
      margin-top: 2px;
    }

    &-ar {
      font-family: $font-family-arabic;
      font-size: $font-size-lg;
      color: $color-text-arabic;
      flex-shrink: 0;
    }
  }
}

.quran-reader {
  &__back {
    display: flex;
    align-items: center;
    gap: $space-2;
    padding: $space-3 $space-4;
    font-size: $font-size-sm;
    font-weight: 500;
    color: $color-primary-700;
    border-bottom: 1px solid $color-neutral-200;
  }

  &__bismillah {
    text-align: center;
    font-size: $font-size-arabic-lg;
    padding: $space-4;
    color: $color-text-arabic;
    line-height: 2.2;
  }

  &__loading {
    text-align: center;
    padding: $space-8;
    color: $color-neutral-500;
  }

  &__ayah {
    padding: $space-5 $space-4 $space-3;
    transition: background $transition-fast;

    &:not(:last-child) {
      border-bottom: 1px solid $color-neutral-200;
    }

    &--active {
      background: $color-primary-100;
    }

    &-arabic {
      padding: $space-2 0;
      line-height: 2.4;
    }

    &-num {
      font-family: $font-family-arabic;
      font-size: 0.65em;
      color: $color-primary-600;
      margin: 0 $space-1;
      vertical-align: middle;
    }

    &-trans {
      font-size: $font-size-base;
      color: $color-text-secondary;
      line-height: $line-height-relaxed;
      margin-top: $space-3;
      text-align: left;
      direction: ltr;
    }

    &-controls {
      display: flex;
      align-items: center;
      gap: $space-2;
      margin-top: $space-3;
    }

    &-play {
      @include flex-center;
      width: 32px;
      height: 32px;
      border-radius: $radius-full;
      background: $color-neutral-100;
      color: $color-neutral-600;
      transition: all $transition-fast;

      &:active { transform: scale(0.9); }

      &--active {
        background: $color-primary-600;
        color: $color-text-on-primary;
      }
    }

    &-playfrom {
      display: flex;
      align-items: center;
      gap: $space-1;
      padding: $space-1 $space-3 $space-1 $space-2;
      border-radius: $radius-full;
      background: $color-neutral-100;
      color: $color-neutral-600;
      font-size: $font-size-xs;
      font-weight: 500;
      transition: all $transition-fast;

      &:active { transform: scale(0.95); }
    }
  }
}

// Panel overlay
.panel-overlay {
  position: fixed;
  inset: 0;
  z-index: $z-bottom-nav + 10;
  background: rgba(0, 0, 0, 0.3);
}

// Left-side pill button
.fab-pill {
  position: fixed;
  bottom: calc(#{$bottom-nav-height} + 16px);
  left: 12px;
  z-index: $z-bottom-nav + 11;
  display: flex;
  align-items: center;
  gap: $space-2;
  padding: $space-2 $space-4 $space-2 $space-3;
  background: $color-primary-700;
  color: $color-text-on-primary;
  border-radius: $radius-xl;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
  font-size: $font-size-sm;
  font-weight: 600;
  transition: all $transition-fast;

  &:active {
    transform: scale(0.95);
  }

  &__label {
    white-space: nowrap;
  }
}

// Slide-in panel
.play-panel {
  position: fixed;
  bottom: calc(#{$bottom-nav-height} + 60px);
  left: 12px;
  z-index: $z-bottom-nav + 12;
  width: 240px;
  background: $color-bg-card;
  border-radius: $radius-xl;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  overflow: hidden;

  &__header {
    display: flex;
    align-items: center;
    gap: $space-2;
    padding: $space-3 $space-4;
    background: $color-primary-700;
    color: $color-text-on-primary;
    font-size: $font-size-sm;
    font-weight: 600;
  }

  &__close {
    margin-left: auto;
    @include flex-center;
    width: 24px;
    height: 24px;
    border-radius: $radius-full;
    color: rgba(255, 255, 255, 0.7);
    transition: color $transition-fast;

    &:active { color: #fff; }
  }

  &__actions {
    padding: $space-2;
    display: flex;
    flex-direction: column;
    gap: $space-1;
  }

  &__btn {
    display: flex;
    align-items: center;
    gap: $space-2;
    width: 100%;
    padding: $space-3 $space-3;
    border-radius: $radius-lg;
    font-size: $font-size-sm;
    font-weight: 500;
    color: $color-text-primary;
    transition: background $transition-fast;

    &:active {
      background: $color-primary-100;
    }

    &--stop {
      color: $color-error;
    }
  }
}

// Slide-left transition
.slide-left-enter-active,
.slide-left-leave-active {
  transition: all 250ms cubic-bezier(0.4, 0, 0.2, 1);
}
.slide-left-enter-from,
.slide-left-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}

// Overlay fade
.fade-enter-active,
.fade-leave-active {
  transition: opacity 200ms ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
