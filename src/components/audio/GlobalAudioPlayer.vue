<script setup>
import { computed } from 'vue'
import { useAudioStore } from '@/stores/audio'
import { useAudio } from '@/composables/useAudio'
import SvgIcon from '@/components/common/SvgIcon.vue'

const audioStore = useAudioStore()
const { pause, resume, stop, next, prev } = useAudio()

const progressPercent = computed(() => (audioStore.progress * 100).toFixed(1) + '%')

function formatTime(seconds) {
  if (!seconds || isNaN(seconds)) return '0:00'
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

function toggleRepeat() {
  const modes = ['none', 'one', 'all']
  const idx = modes.indexOf(audioStore.repeatMode)
  audioStore.repeatMode = modes[(idx + 1) % modes.length]
}
</script>

<template>
  <div class="global-player">
    <div class="global-player__progress" :style="{ width: progressPercent }" />

    <div class="global-player__content">
      <div class="global-player__info">
        <SvgIcon name="music" :size="16" />
        <span class="global-player__label">{{ audioStore.currentLabel }}</span>
        <span class="global-player__time">{{ formatTime(audioStore.currentTime) }}</span>
      </div>

      <div class="global-player__controls">
        <button @click="prev" :disabled="!audioStore.hasPrev" class="global-player__btn">
          <SvgIcon name="skip-back" :size="18" />
        </button>

        <button @click="audioStore.isPlaying ? pause() : resume()" class="global-player__btn global-player__btn--main">
          <SvgIcon :name="audioStore.isPlaying ? 'pause' : 'play'" :size="20" />
        </button>

        <button @click="next" :disabled="!audioStore.hasNext" class="global-player__btn">
          <SvgIcon name="skip-forward" :size="18" />
        </button>

        <button @click="toggleRepeat" class="global-player__btn" :class="{ 'global-player__btn--active': audioStore.repeatMode !== 'none' }">
          <SvgIcon name="repeat" :size="16" />
        </button>

        <button @click="stop" class="global-player__btn">
          <SvgIcon name="check-circle" :size="16" />
        </button>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.global-player {
  position: fixed;
  bottom: $bottom-nav-height;
  left: 0;
  right: 0;
  z-index: $z-mini-player;
  background: var(--c-bg-player);
  color: #FFFFFF;
  max-width: $max-content-width;
  margin: 0 auto;
  border-top: 1px solid var(--c-border-player);
  @include safe-area-bottom;

  &__progress {
    position: absolute;
    top: 0;
    left: 0;
    height: 2px;
    background: $color-accent-400;
    transition: width 250ms linear;
  }

  &__content {
    @include flex-between;
    padding: $space-2 $space-3;
    gap: $space-2;
  }

  &__info {
    display: flex;
    align-items: center;
    gap: $space-2;
    flex: 1;
    min-width: 0;
    color: rgba(255, 255, 255, 0.65);
    font-size: $font-size-xs;
  }

  &__label {
    @include text-ellipsis;
    flex: 1;
    font-weight: 500;
    color: #FFFFFF;
    font-size: $font-size-sm;
  }

  &__time {
    font-variant-numeric: tabular-nums;
  }

  &__controls {
    display: flex;
    align-items: center;
    gap: $space-1;
  }

  &__btn {
    @include flex-center;
    @include touch-target;
    color: rgba(255, 255, 255, 0.65);
    border-radius: $radius-full;
    transition: color $transition-fast, background $transition-fast;

    &:active {
      background: rgba(255, 255, 255, 0.1);
    }

    &--main {
      color: #FFFFFF;
    }

    &--active {
      color: $color-accent-400;
    }

    &:disabled {
      opacity: 0.3;
    }
  }
}
</style>
