<script setup>
defineProps({
  nameAr: { type: String, required: true },
  name: { type: String, required: true },
  meta: { type: String, default: '' },
  number: { type: [Number, String], default: null }
})
</script>

<template>
  <div class="surah-banner">
    <div class="surah-banner__inner">
      <!-- Decorative corner ornaments -->
      <span class="surah-banner__corner surah-banner__corner--tl" />
      <span class="surah-banner__corner surah-banner__corner--tr" />
      <span class="surah-banner__corner surah-banner__corner--bl" />
      <span class="surah-banner__corner surah-banner__corner--br" />

      <!-- Number badge -->
      <span v-if="number" class="surah-banner__number">
        <span class="surah-banner__number-inner">{{ number }}</span>
      </span>

      <!-- Arabic name -->
      <span class="surah-banner__name-ar">{{ nameAr }}</span>

      <!-- Ornamental divider -->
      <span class="surah-banner__divider">
        <span class="surah-banner__divider-dot" />
        <span class="surah-banner__divider-line" />
        <span class="surah-banner__divider-diamond" />
        <span class="surah-banner__divider-line" />
        <span class="surah-banner__divider-dot" />
      </span>

      <!-- Latin name -->
      <span class="surah-banner__name">{{ name }}</span>

      <!-- Meta -->
      <span v-if="meta" class="surah-banner__meta">{{ meta }}</span>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.surah-banner {
  padding: $space-3 $space-4;

  &__inner {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: $space-6 $space-5 $space-5;
    background: linear-gradient(135deg, #1B5E20 0%, #2E7D32 40%, #388E3C 100%);
    border-radius: $radius-xl;
    overflow: hidden;

    // Subtle pattern overlay
    &::before {
      content: '';
      position: absolute;
      inset: 0;
      background:
        radial-gradient(circle at 20% 50%, rgba(255,255,255,0.06) 0%, transparent 50%),
        radial-gradient(circle at 80% 50%, rgba(255,255,255,0.04) 0%, transparent 50%);
      pointer-events: none;
    }
  }

  // Corner ornaments
  &__corner {
    position: absolute;
    width: 20px;
    height: 20px;

    &::before,
    &::after {
      content: '';
      position: absolute;
      background: rgba(255, 255, 255, 0.2);
    }

    &::before {
      width: 20px;
      height: 1.5px;
    }

    &::after {
      width: 1.5px;
      height: 20px;
    }

    &--tl { top: 10px; left: 10px; }
    &--tl::before { top: 0; left: 0; }
    &--tl::after { top: 0; left: 0; }

    &--tr { top: 10px; right: 10px; }
    &--tr::before { top: 0; right: 0; }
    &--tr::after { top: 0; right: 0; }

    &--bl { bottom: 10px; left: 10px; }
    &--bl::before { bottom: 0; left: 0; }
    &--bl::after { bottom: 0; left: 0; }

    &--br { bottom: 10px; right: 10px; }
    &--br::before { bottom: 0; right: 0; }
    &--br::after { bottom: 0; right: 0; }
  }

  // Number badge
  &__number {
    position: relative;
    width: 34px;
    height: 34px;
    margin-bottom: $space-3;

    // Diamond shape
    &::before {
      content: '';
      position: absolute;
      inset: 0;
      background: rgba(255, 255, 255, 0.12);
      border: 1.5px solid rgba(255, 255, 255, 0.3);
      border-radius: 4px;
      transform: rotate(45deg);
    }

    &-inner {
      position: relative;
      z-index: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
      font-size: $font-size-xs;
      font-weight: 700;
      color: rgba(255, 255, 255, 0.9);
    }
  }

  // Arabic name
  &__name-ar {
    font-family: $font-family-arabic;
    font-size: 2rem;
    font-weight: 700;
    color: #FFFFFF;
    line-height: 1.6;
    text-shadow: 0 1px 4px rgba(0, 0, 0, 0.15);
  }

  // Ornamental divider
  &__divider {
    display: flex;
    align-items: center;
    gap: 6px;
    margin: $space-2 0;
  }

  &__divider-line {
    width: 28px;
    height: 1px;
    background: rgba(255, 255, 255, 0.3);
  }

  &__divider-dot {
    width: 4px;
    height: 4px;
    border-radius: $radius-full;
    background: rgba(255, 255, 255, 0.35);
  }

  &__divider-diamond {
    width: 6px;
    height: 6px;
    background: rgba(255, 255, 255, 0.5);
    transform: rotate(45deg);
    border-radius: 1px;
  }

  // Latin name
  &__name {
    font-size: $font-size-sm;
    font-weight: 600;
    color: rgba(255, 255, 255, 0.9);
    letter-spacing: 0.02em;
  }

  // Meta
  &__meta {
    font-size: $font-size-xs;
    color: rgba(255, 255, 255, 0.6);
    margin-top: 2px;
  }
}

// Dark theme adjustments
[data-theme="dark"] .surah-banner__inner {
  background: linear-gradient(135deg, #0D3B0D 0%, #1B5E20 40%, #1A3A25 100%);
}
</style>
