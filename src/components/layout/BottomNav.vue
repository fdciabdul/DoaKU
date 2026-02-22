<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import SvgIcon from '@/components/common/SvgIcon.vue'

const route = useRoute()
const router = useRouter()
const { t } = useI18n()

const tabs = computed(() => [
  { name: 'Home', path: '/', icon: 'home', label: t('nav.home') },
  { name: 'Ruqyah', path: '/ruqyah', icon: 'star-and-crescent', label: t('nav.ruqyah') },
  { name: 'Quran', path: '/quran', icon: 'open-quran', label: "Al-Qur'an" },
  { name: 'Settings', path: '/settings', icon: 'settings', label: t('nav.settings') }
])

function navigate(tab) {
  if (route.path !== tab.path) {
    router.push(tab.path)
  }
}
</script>

<template>
  <nav class="bottom-nav">
    <button
      v-for="tab in tabs"
      :key="tab.name"
      class="bottom-nav__item"
      :class="{ 'bottom-nav__item--active': route.path === tab.path }"
      @click="navigate(tab)"
    >
      <SvgIcon :name="tab.icon" :size="22" class="bottom-nav__icon" />
      <span class="bottom-nav__label">{{ tab.label }}</span>
    </button>
  </nav>
</template>

<style lang="scss" scoped>
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: $z-bottom-nav;
  display: flex;
  align-items: center;
  justify-content: space-around;
  height: $bottom-nav-height;
  @include safe-area-bottom;
  background: $color-bg-card;
  border-top: 1px solid $color-neutral-200;
  max-width: $max-content-width;
  margin: 0 auto;

  &__item {
    @include flex-column;
    align-items: center;
    justify-content: center;
    gap: 2px;
    flex: 1;
    height: 100%;
    color: $color-neutral-500;
    transition: color $transition-fast;
    @include touch-target;

    &--active {
      color: $color-primary-700;
    }

    &--active .bottom-nav__label {
      font-weight: 600;
    }
  }

  &__icon {
    transition: transform $transition-fast;
  }

  &__item--active &__icon {
    transform: scale(1.1);
  }

  &__label {
    font-size: 0.65rem;
    line-height: 1;
    letter-spacing: 0.01em;
  }
}
</style>
