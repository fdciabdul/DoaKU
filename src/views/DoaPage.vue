<script setup>
import { ref } from 'vue'
import SvgIcon from '@/components/common/SvgIcon.vue'
import { DOA_RUQYAH, DOA_HARIAN } from '@/data/doaCollection'

const expanded = ref({})

function toggle(id) {
  expanded.value[id] = !expanded.value[id]
}
</script>

<template>
  <div class="doa-page">
    <!-- Page Header -->
    <div class="doa-page__header">
      <SvgIcon name="praying-hands" :size="48" class="doa-page__header-icon" />
      <h1 class="doa-page__header-title">Kumpulan Doa</h1>
      <p class="doa-page__header-subtitle">Ruqyah & Sehari-hari</p>
      <p class="doa-page__header-desc">Lengkap dengan Teks Arab, Latin, dan Artinya</p>
    </div>

    <div class="doa-page__intro">
      <p>Berdasarkan Al-Qur'an dan Hadits Shahih. Disusun untuk keperluan ruqyah mandiri dan amalan harian.</p>
    </div>

    <!-- Bagian 1: Doa Ruqyah -->
    <section class="doa-page__section">
      <div class="doa-page__section-header">
        <SvgIcon name="heart-healing" :size="20" class="doa-page__section-icon" />
        <div>
          <h2 class="doa-page__section-title">Doa-Doa Ruqyah</h2>
          <p class="doa-page__section-desc">Doa-doa dari hadits shahih yang diajarkan Rasulullah SAW untuk ruqyah. Baca dengan yakin bahwa kesembuhan datangnya dari Allah semata.</p>
        </div>
      </div>

      <div
        v-for="(doa, idx) in DOA_RUQYAH"
        :key="doa.id"
        class="doa-card"
        :class="{ 'doa-card--expanded': expanded[doa.id] }"
        @click="toggle(doa.id)"
      >
        <div class="doa-card__top">
          <span class="doa-card__number">{{ idx + 1 }}</span>
          <div class="doa-card__info">
            <h3 class="doa-card__title">{{ doa.title }}</h3>
            <span v-if="doa.instruction" class="doa-card__instruction">{{ doa.instruction }}</span>
          </div>
          <SvgIcon name="chevron-down" :size="16" class="doa-card__chevron" />
        </div>

        <p class="doa-card__arabic">{{ doa.arabic }}</p>

        <Transition name="slide-down">
          <div v-if="expanded[doa.id]" class="doa-card__detail">
            <p class="doa-card__latin">{{ doa.latin }}</p>
            <p class="doa-card__translation">{{ doa.translation }}</p>
            <span class="doa-card__source">{{ doa.source }}</span>
          </div>
        </Transition>
      </div>
    </section>

    <!-- Bagian 2: Doa Sehari-hari -->
    <section class="doa-page__section">
      <div class="doa-page__section-header">
        <SvgIcon name="moon" :size="20" class="doa-page__section-icon" />
        <div>
          <h2 class="doa-page__section-title">Doa Sehari-hari</h2>
          <p class="doa-page__section-desc">Doa-doa harian yang diajarkan Rasulullah SAW untuk dibaca di berbagai aktivitas sehari-hari.</p>
        </div>
      </div>

      <div
        v-for="(doa, idx) in DOA_HARIAN"
        :key="doa.id"
        class="doa-card"
        :class="{ 'doa-card--expanded': expanded[doa.id] }"
        @click="toggle(doa.id)"
      >
        <div class="doa-card__top">
          <span class="doa-card__number">{{ idx + 1 }}</span>
          <div class="doa-card__info">
            <h3 class="doa-card__title">{{ doa.title }}</h3>
            <span v-if="doa.instruction" class="doa-card__instruction">{{ doa.instruction }}</span>
          </div>
          <SvgIcon name="chevron-down" :size="16" class="doa-card__chevron" />
        </div>

        <p class="doa-card__arabic">{{ doa.arabic }}</p>

        <Transition name="slide-down">
          <div v-if="expanded[doa.id]" class="doa-card__detail">
            <p class="doa-card__latin">{{ doa.latin }}</p>
            <p class="doa-card__translation">{{ doa.translation }}</p>
            <span class="doa-card__source">{{ doa.source }}</span>
          </div>
        </Transition>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped>
.doa-page {
  padding-bottom: calc(#{$bottom-nav-height} + #{$space-8});

  &__header {
    background: linear-gradient(135deg, $color-primary-800, $color-primary-600);
    color: #FFFFFF;
    text-align: center;
    padding: $space-8 $space-4 $space-6;

    &-icon {
      color: rgba(255, 255, 255, 0.7);
      margin-bottom: $space-3;
    }

    &-title {
      font-size: $font-size-2xl;
      font-weight: 700;
      margin-bottom: $space-1;
    }

    &-subtitle {
      font-size: $font-size-base;
      font-weight: 500;
      color: rgba(255, 255, 255, 0.85);
      margin-bottom: $space-2;
    }

    &-desc {
      font-size: $font-size-xs;
      color: rgba(255, 255, 255, 0.6);
    }
  }

  &__intro {
    padding: $space-4;
    text-align: center;
    font-size: $font-size-sm;
    color: $color-text-secondary;
    line-height: 1.6;
  }

  &__section {
    padding: 0 $space-4 $space-4;

    &-header {
      display: flex;
      align-items: flex-start;
      gap: $space-3;
      margin-bottom: $space-4;
      padding: $space-4;
      background: $color-primary-100;
      border-radius: $radius-lg;
      border-left: 3px solid $color-primary-600;
    }

    &-icon {
      color: $color-primary-600;
      margin-top: 2px;
      flex-shrink: 0;
    }

    &-title {
      font-size: $font-size-md;
      font-weight: 700;
      color: $color-primary-800;
      margin-bottom: $space-1;
    }

    &-desc {
      font-size: $font-size-xs;
      color: $color-text-secondary;
      line-height: 1.5;
    }
  }
}

.doa-card {
  @include card;
  padding: $space-4;
  margin-bottom: $space-3;
  border-radius: $radius-lg;
  cursor: pointer;
  transition: box-shadow $transition-fast;

  &:active {
    box-shadow: none;
  }

  &__top {
    display: flex;
    align-items: flex-start;
    gap: $space-3;
    margin-bottom: $space-3;
  }

  &__number {
    @include flex-center;
    width: 28px;
    height: 28px;
    border-radius: $radius-full;
    background: $color-primary-100;
    color: $color-primary-700;
    font-size: $font-size-xs;
    font-weight: 700;
    flex-shrink: 0;
  }

  &__info {
    flex: 1;
    min-width: 0;
  }

  &__title {
    font-size: $font-size-sm;
    font-weight: 600;
    color: $color-text-primary;
    line-height: 1.4;
  }

  &__instruction {
    display: block;
    font-size: $font-size-xs;
    color: $color-primary-600;
    margin-top: $space-1;
    font-style: italic;
  }

  &__chevron {
    color: $color-neutral-400;
    flex-shrink: 0;
    margin-top: 4px;
    transition: transform $transition-fast;
  }

  &--expanded &__chevron {
    transform: rotate(180deg);
  }

  &__arabic {
    @include arabic-text;
    font-size: $font-size-arabic-lg;
    line-height: 2;
    color: $color-text-primary;
    text-align: right;
    padding: $space-3;
    background: $color-primary-100;
    border-radius: $radius-md;
  }

  &__detail {
    margin-top: $space-3;
    overflow: hidden;
  }

  &__latin {
    font-size: $font-size-sm;
    color: $color-primary-700;
    line-height: 1.6;
    font-style: italic;
    margin-bottom: $space-2;
  }

  &__translation {
    font-size: $font-size-sm;
    color: $color-text-secondary;
    line-height: 1.6;
    margin-bottom: $space-3;
  }

  &__source {
    display: inline-block;
    font-size: $font-size-xs;
    color: $color-primary-600;
    background: $color-primary-100;
    padding: $space-1 $space-2;
    border-radius: $radius-sm;
    font-weight: 500;
  }
}

// Slide-down transition
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.25s ease;
  max-height: 500px;
}

.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  max-height: 0;
  margin-top: 0;
}

// Dark theme
[data-theme="dark"] {
  .doa-page {
    &__header {
      background: linear-gradient(135deg, $color-primary-900, $color-primary-800);
    }

    &__section-header {
      background: $color-primary-900;
      border-left-color: $color-primary-500;
    }

    &__section-title {
      color: $color-primary-300;
    }
  }

  .doa-card {
    &__number {
      background: $color-primary-800;
      color: $color-primary-300;
    }

    &__arabic {
      background: $color-primary-900;
    }

    &__instruction {
      color: $color-primary-400;
    }

    &__latin {
      color: $color-primary-400;
    }

    &__source {
      background: $color-primary-800;
      color: $color-primary-400;
    }
  }
}
</style>
