<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRuqyahStore } from '@/stores/ruqyah'
import { useSettingsStore } from '@/stores/settings'
import { useAudioStore } from '@/stores/audio'
import { useAudio } from '@/composables/useAudio'
import { RUQYAH_AYAHS, getRequiredSurahs } from '@/data/ruqyahAyahs'
import { fetchRuqyahData } from '@/services/api/alquranCloud'
import { audioManager } from '@/services/audio/audioManager'
import AyahCard from '@/components/ayah/AyahCard.vue'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import SvgIcon from '@/components/common/SvgIcon.vue'
import SurahBanner from '@/components/common/SurahBanner.vue'

const { t } = useI18n()
const ruqyahStore = useRuqyahStore()
const settingsStore = useSettingsStore()
const audioStore = useAudioStore()
const { playAll, pause, resume } = useAudio()

// --- FAB play menu ---
const showFab = ref(false)
const visibleGroupId = ref(null)

function toggleFab() {
  showFab.value = !showFab.value
}

function closeFab() {
  showFab.value = false
}

function handlePlayAll() {
  closeFab()
  playAll()
}

function handlePause() {
  closeFab()
  pause()
}

// Build queue starting from a specific group
function playFromGroup(groupId) {
  closeFab()
  const allGroups = [...ruqyahStore.primaryGroups, ...ruqyahStore.additionalGroups]
  const startIdx = allGroups.findIndex(g => g.id === groupId)
  if (startIdx === -1) { playAll(); return }

  const items = []
  for (let i = startIdx; i < allGroups.length; i++) {
    const group = allGroups[i]
    if (group.surah === 1) items.push('taawudh')
    if (group.ayahStart === 1 && group.surah !== 1 && group.surah !== 9) items.push('bismillah')
    items.push(...group.globalNumbers)
  }
  if (items.length === 0) return

  audioStore.queue = items
  audioStore.queueIndex = 0

  const first = items[0]
  if (first === 'taawudh') {
    audioStore.currentAyah = 'taawudh'
    audioStore.currentLabel = "A'udhu billah"
    audioStore.isPlaying = true
    audioStore.isBuffering = true
    audioManager.play(`/audio/${settingsStore.reciterId}/audhubillah.mp3`)
    audioManager.updateMetadata("A'udhu billahi minash shaytanir rajim", settingsStore.reciterName)
  } else if (first === 'bismillah') {
    audioStore.currentAyah = 'bismillah'
    audioStore.currentLabel = 'Bismillah'
    audioStore.isPlaying = true
    audioStore.isBuffering = true
    audioManager.play(`/audio/${settingsStore.reciterId}/1.mp3`)
    audioManager.updateMetadata('Bismillahir rahmanir rahim', settingsStore.reciterName)
  } else {
    const ayah = ruqyahStore.getAyah(first)
    if (!ayah) return
    audioStore.currentAyah = first
    audioStore.currentLabel = `${ayah.surahName}: ${ayah.ayahInSurah}`
    audioStore.isPlaying = true
    audioStore.isBuffering = true
    audioManager.play(ayah.audioUrl)
    audioManager.updateMetadata(`${ayah.surahName}: ${ayah.ayahInSurah}`, settingsStore.reciterName)
  }
}

// Track which group is currently visible via IntersectionObserver
let groupObserver = null

function setupGroupObserver() {
  nextTick(() => {
    const sheets = document.querySelectorAll('.surah-sheet[data-group-id]')
    if (!sheets.length) return
    groupObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          visibleGroupId.value = entry.target.getAttribute('data-group-id')
        }
      }
    }, { rootMargin: '-30% 0px -60% 0px' })
    sheets.forEach(el => groupObserver.observe(el))
  })
}

onBeforeUnmount(() => {
  if (groupObserver) {
    groupObserver.disconnect()
    groupObserver = null
  }
})

const visibleGroupLabel = computed(() => {
  if (!visibleGroupId.value) return ''
  const allGroups = [...ruqyahStore.primaryGroups, ...ruqyahStore.additionalGroups]
  const g = allGroups.find(g => g.id === visibleGroupId.value)
  return g ? g.label : ''
})

// Show Ta'awudh (seeking refuge) before Al-Fatihah
function showTaawudh(group) {
  return group.surah === 1
}

// Show Bismillah if group starts from ayah 1, except Al-Fatihah (already has it) and At-Tawbah (no bismillah)
function showBismillah(group) {
  return group.ayahStart === 1 && group.surah !== 1 && group.surah !== 9
}

// --- Ta'awudh audio ---
const TAAWUDH_ID = 'taawudh'

function isTaawudhPlaying() {
  return audioStore.currentAyah === TAAWUDH_ID && audioStore.isPlaying
}

function playTaawudh() {
  if (isTaawudhPlaying()) {
    pause()
    return
  }
  const audioUrl = `/audio/${settingsStore.reciterId}/audhubillah.mp3`
  audioStore.queue = [TAAWUDH_ID]
  audioStore.queueIndex = 0
  audioStore.currentAyah = TAAWUDH_ID
  audioStore.currentLabel = "A'udhu billah"
  audioStore.isPlaying = true
  audioStore.isBuffering = true
  audioManager.play(audioUrl)
  audioManager.updateMetadata("A'udhu billahi minash shaytanir rajim", settingsStore.reciterName)
}

// --- Bismillah audio (Al-Fatihah:1, global ayah 1) ---
const BISMILLAH_GLOBAL = 1

function isBismillahPlaying() {
  return audioStore.currentAyah === BISMILLAH_GLOBAL && audioStore.isPlaying
}

function playBismillah() {
  if (isBismillahPlaying()) {
    pause()
    return
  }
  const ayah = ruqyahStore.getAyah(BISMILLAH_GLOBAL)
  if (!ayah) return
  audioStore.queue = [BISMILLAH_GLOBAL]
  audioStore.queueIndex = 0
  audioStore.currentAyah = BISMILLAH_GLOBAL
  audioStore.currentLabel = 'Bismillah'
  audioStore.isPlaying = true
  audioStore.isBuffering = true
  audioManager.play(ayah.audioUrl)
  audioManager.updateMetadata('Bismillah', settingsStore.reciterName)
}

// Auto-scroll to currently playing ayah (skip special items like taawudh/bismillah)
watch(() => audioStore.currentAyah, (val) => {
  if (val === null || typeof val === 'string') return
  nextTick(() => {
    const el = document.querySelector(`[data-ayah="${val}"]`)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  })
})

async function loadData() {
  if (ruqyahStore.isReady) return

  ruqyahStore.isLoading = true
  ruqyahStore.error = null

  try {
    const surahs = getRequiredSurahs()
    const data = await fetchRuqyahData(surahs, settingsStore.reciterId)

    // Build groups for primary ayahs
    ruqyahStore.primaryGroups = RUQYAH_AYAHS.primary.map(ref => {
      const globalNumbers = []
      const surahData = data[ref.surah]
      for (let a = ref.ayahStart; a <= ref.ayahEnd; a++) {
        const ayah = surahData[a]
        if (ayah) {
          ruqyahStore.ayahs[ayah.globalNumber] = ayah
          globalNumbers.push(ayah.globalNumber)
        }
      }
      return { ...ref, globalNumbers }
    })

    // Build groups for additional ayahs
    ruqyahStore.additionalGroups = RUQYAH_AYAHS.additional.map(ref => {
      const globalNumbers = []
      const surahData = data[ref.surah]
      for (let a = ref.ayahStart; a <= ref.ayahEnd; a++) {
        const ayah = surahData[a]
        if (ayah) {
          ruqyahStore.ayahs[ayah.globalNumber] = ayah
          globalNumbers.push(ayah.globalNumber)
        }
      }
      return { ...ref, globalNumbers }
    })

    ruqyahStore.lastFetchedAt = Date.now()
  } catch (e) {
    ruqyahStore.error = e.message
  } finally {
    ruqyahStore.isLoading = false
  }
}

onMounted(async () => {
  await loadData()
  if (ruqyahStore.isReady) {
    setupGroupObserver()
  }
})
</script>

<template>
  <div class="ruqyah-page">
    <!-- Loading -->
    <LoadingSpinner v-if="ruqyahStore.isLoading" :text="t('common.loading')" />

    <!-- Error -->
    <div v-else-if="ruqyahStore.error" class="ruqyah-page__error">
      <p>{{ t('common.error') }}</p>
      <p class="ruqyah-page__error-detail">{{ ruqyahStore.error }}</p>
      <button class="ruqyah-page__retry" @click="loadData">{{ t('common.retry') }}</button>
    </div>

    <!-- Content -->
    <template v-else-if="ruqyahStore.isReady">
      <!-- Primary Section -->
      <section class="ruqyah-page__section">
        <h2 class="ruqyah-page__section-title">
          <SvgIcon name="star-and-crescent" :size="18" />
          {{ t('ruqyah.primary') }}
        </h2>

        <div v-for="group in ruqyahStore.primaryGroups" :key="group.id" class="surah-sheet" :data-group-id="group.id">
          <SurahBanner
            :name-ar="group.labelAr"
            :name="group.label"
            :meta="group.desc"
            :number="group.surah"
          />

          <!-- Ta'awudh (before Al-Fatihah) -->
          <button v-if="showTaawudh(group)" class="surah-sheet__special" :class="{ 'surah-sheet__special--active': isTaawudhPlaying() }" @click="playTaawudh">
            <span class="surah-sheet__special-text arabic-text">أَعُوذُ بِٱللَّهِ مِنَ ٱلشَّيْطَانِ ٱلرَّجِيمِ</span>
            <span class="surah-sheet__special-icon">
              <SvgIcon :name="isTaawudhPlaying() ? 'pause' : 'play'" :size="14" />
            </span>
          </button>

          <!-- Bismillah -->
          <button v-if="showBismillah(group)" class="surah-sheet__special" :class="{ 'surah-sheet__special--active': isBismillahPlaying() }" @click="playBismillah">
            <span class="surah-sheet__special-text arabic-text">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</span>
            <span class="surah-sheet__special-icon">
              <SvgIcon :name="isBismillahPlaying() ? 'pause' : 'play'" :size="14" />
            </span>
          </button>

          <!-- Ayahs -->
          <div class="surah-sheet__body">
            <AyahCard
              v-for="num in group.globalNumbers"
              :key="num"
              :ayah="ruqyahStore.getAyah(num)"
              category="primary"
            />
          </div>
        </div>
      </section>

      <!-- Additional Section -->
      <section class="ruqyah-page__section">
        <h2 class="ruqyah-page__section-title">
          <SvgIcon name="book-open" :size="18" />
          {{ t('ruqyah.additional') }}
        </h2>

        <div v-for="group in ruqyahStore.additionalGroups" :key="group.id" class="surah-sheet" :data-group-id="group.id">
          <SurahBanner
            :name-ar="group.labelAr"
            :name="group.label"
            :meta="group.desc"
            :number="group.surah"
          />

          <!-- Bismillah -->
          <button v-if="showBismillah(group)" class="surah-sheet__special" :class="{ 'surah-sheet__special--active': isBismillahPlaying() }" @click="playBismillah">
            <span class="surah-sheet__special-text arabic-text">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</span>
            <span class="surah-sheet__special-icon">
              <SvgIcon :name="isBismillahPlaying() ? 'pause' : 'play'" :size="14" />
            </span>
          </button>

          <!-- Ayahs -->
          <div class="surah-sheet__body">
            <AyahCard
              v-for="num in group.globalNumbers"
              :key="num"
              :ayah="ruqyahStore.getAyah(num)"
              category="additional"
            />
          </div>
        </div>
      </section>

      <!-- Slide Panel Overlay -->
      <Transition name="fade">
        <div v-if="showFab" class="panel-overlay" @click="closeFab" />
      </Transition>

      <!-- Slide-in Panel from Left -->
      <Transition name="slide-left">
        <div v-if="showFab" class="play-panel">
          <div class="play-panel__header">
            <SvgIcon name="speaker-audio" :size="18" />
            <span>Audio Player</span>
            <button class="play-panel__close" @click="closeFab">
              <SvgIcon name="close" :size="16" />
            </button>
          </div>
          <div class="play-panel__actions">
            <button class="play-panel__btn" @click="handlePlayAll">
              <SvgIcon name="play" :size="16" />
              <span>Putar dari awal</span>
            </button>
            <button v-if="visibleGroupId" class="play-panel__btn" @click="playFromGroup(visibleGroupId)">
              <SvgIcon name="play" :size="16" />
              <span>Dari sini: {{ visibleGroupLabel }}</span>
            </button>
            <button v-if="audioStore.isPlaying" class="play-panel__btn play-panel__btn--stop" @click="handlePause">
              <SvgIcon name="pause" :size="16" />
              <span>Jeda</span>
            </button>
          </div>
        </div>
      </Transition>

      <!-- Left-side Pill Button -->
      <button class="fab-pill" @click="toggleFab">
        <SvgIcon :name="audioStore.isPlaying ? 'pause' : 'play'" :size="18" />
        <span class="fab-pill__label">{{ audioStore.isPlaying ? 'Jeda' : 'Putar' }}</span>
      </button>
    </template>
  </div>
</template>

<style lang="scss" scoped>
.ruqyah-page {
  padding-bottom: 80px; // space for FAB

  &__section {
    padding: $space-4 0;

    &-title {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: $space-2;
      font-size: $font-size-sm;
      font-weight: 600;
      color: $color-text-secondary;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      padding: 0 $space-4;
      margin-bottom: $space-2;
    }
  }

  &__error {
    padding: $space-8 $space-4;
    text-align: center;

    &-detail {
      font-size: $font-size-sm;
      color: $color-error;
      margin-top: $space-2;
    }
  }

  &__retry {
    margin-top: $space-4;
    padding: $space-2 $space-6;
    background: $color-primary-600;
    color: $color-text-on-primary;
    border-radius: $radius-md;
    font-weight: 500;
  }
}

// Surah sheet
.surah-sheet {
  margin-bottom: $space-2;

  &__special {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: $space-3;
    width: 100%;
    padding: $space-4 $space-4;
    transition: background $transition-fast;
    cursor: pointer;

    &:active {
      background: $color-primary-100;
    }

    &--active {
      background: $color-primary-100;
    }

    &-text {
      font-size: $font-size-arabic-lg;
      color: $color-text-arabic;
      line-height: 2.2;
    }

    &-icon {
      @include flex-center;
      width: 28px;
      height: 28px;
      border-radius: $radius-full;
      background: $color-neutral-100;
      color: $color-neutral-500;
      flex-shrink: 0;
      transition: all $transition-fast;
    }

    &--active &-icon {
      background: $color-primary-600;
      color: $color-text-on-primary;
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

// Slide-in panel from left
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

// Overlay fade transition
.fade-enter-active,
.fade-leave-active {
  transition: opacity 200ms ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
