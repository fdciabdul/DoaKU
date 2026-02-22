<script setup>
import { computed } from 'vue'
import { useSettingsStore } from '@/stores/settings'
import { useBookmarksStore } from '@/stores/bookmarks'
import { useProgressStore } from '@/stores/progress'
import { useAudioStore } from '@/stores/audio'
import { useAudio } from '@/composables/useAudio'
import { parseTajweed } from '@/utils/tajweedParser'
import SvgIcon from '@/components/common/SvgIcon.vue'

const props = defineProps({
  ayah: { type: Object, required: true },
  category: { type: String, default: 'primary' }
})

const settingsStore = useSettingsStore()
const bookmarksStore = useBookmarksStore()
const progressStore = useProgressStore()
const audioStore = useAudioStore()
const { playAyah, pause, resume } = useAudio()

const isBookmarked = computed(() => bookmarksStore.isBookmarked(props.ayah.globalNumber))
const repeatCount = computed(() => progressStore.getRepeatCount(props.ayah.globalNumber))
const isCurrentlyPlaying = computed(() =>
  audioStore.currentAyah === props.ayah.globalNumber && audioStore.isPlaying
)
const isCurrentTrack = computed(() => audioStore.currentAyah === props.ayah.globalNumber)

const arabicFontClass = computed(() => {
  const map = { small: 'arabic-text--sm', medium: '', large: 'arabic-text--lg' }
  return map[settingsStore.fontSize] || ''
})

const tajweedHtml = computed(() => {
  if (!settingsStore.showTajweed || !props.ayah.tajweed) return null
  return parseTajweed(props.ayah.tajweed)
})

function togglePlay() {
  if (isCurrentlyPlaying.value) {
    pause()
  } else if (isCurrentTrack.value) {
    resume()
  } else {
    playAyah(props.ayah.globalNumber)
  }
}

function toggleBookmark() {
  bookmarksStore.toggle(props.ayah.globalNumber)
}

function incrementCount() {
  progressStore.incrementRepeat(props.ayah.globalNumber)
}
</script>

<template>
  <div class="ayah-item" :data-ayah="ayah.globalNumber" :class="{ 'ayah-item--active': isCurrentTrack }">
    <!-- Arabic Text (Tajweed or Plain) -->
    <div v-if="tajweedHtml" class="ayah-item__arabic arabic-text tajweed-text" :class="arabicFontClass">
      <span v-html="tajweedHtml" />
      <span class="ayah-item__number">&#xFD3F;{{ ayah.ayahInSurah }}&#xFD3E;</span>
    </div>
    <div v-else class="ayah-item__arabic arabic-text" :class="arabicFontClass">
      {{ ayah.arabic }}
      <span class="ayah-item__number">&#xFD3F;{{ ayah.ayahInSurah }}&#xFD3E;</span>
    </div>

    <!-- Translation -->
    <div v-if="settingsStore.showTranslation" class="ayah-item__translation">
      {{ ayah.translation }}
    </div>

    <!-- Controls -->
    <div class="ayah-item__controls">
      <button class="ayah-item__btn" @click="togglePlay" :class="{ 'ayah-item__btn--playing': isCurrentlyPlaying }">
        <SvgIcon :name="isCurrentlyPlaying ? 'pause' : 'play'" :size="16" />
      </button>

      <button class="ayah-item__counter" @click="incrementCount">
        <SvgIcon name="repeat" :size="12" />
        <span>{{ repeatCount }}x</span>
      </button>

      <div class="ayah-item__spacer" />

      <button class="ayah-item__btn ayah-item__btn--ghost" @click="toggleBookmark" :class="{ 'ayah-item__btn--bookmarked': isBookmarked }">
        <SvgIcon name="bookmark" :size="16" />
      </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.ayah-item {
  padding: $space-5 $space-4 $space-4;
  transition: background $transition-fast;

  &:not(:last-child) {
    border-bottom: 1px solid $color-neutral-200;
  }

  &--active {
    background: $color-primary-100;
  }

  &__arabic {
    padding: $space-2 0;
    line-height: 2.4;
  }

  &__number {
    font-family: $font-family-arabic;
    font-size: 0.65em;
    color: $color-primary-600;
    margin: 0 $space-1;
    vertical-align: middle;
  }

  &__translation {
    font-size: $font-size-base;
    color: $color-text-secondary;
    line-height: $line-height-relaxed;
    margin-top: $space-3;
    text-align: left;
    direction: ltr;
  }

  &__controls {
    display: flex;
    align-items: center;
    gap: $space-2;
    margin-top: $space-3;
    padding-top: $space-3;
    border-top: 1px dashed $color-neutral-200;
  }

  &__btn {
    @include flex-center;
    width: 32px;
    height: 32px;
    border-radius: $radius-full;
    color: $color-neutral-500;
    background: transparent;
    transition: all $transition-fast;

    &:active {
      transform: scale(0.92);
    }

    &--playing {
      color: $color-text-on-primary;
      background: $color-primary-600;
    }

    &--ghost {
      background: transparent;
    }

    &--bookmarked {
      color: $color-accent-600;
    }
  }

  &__counter {
    display: flex;
    align-items: center;
    gap: $space-1;
    padding: $space-1 $space-2;
    border-radius: $radius-full;
    font-size: $font-size-xs;
    font-weight: 600;
    color: $color-neutral-500;
    transition: transform 100ms ease;

    &:active {
      transform: scale(0.95);
    }
  }

  &__spacer {
    flex: 1;
  }
}
</style>
