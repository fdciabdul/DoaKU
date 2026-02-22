<script setup>
import { useI18n } from 'vue-i18n'
import SvgIcon from '@/components/common/SvgIcon.vue'

const { t } = useI18n()

defineProps({
  title: { type: String, default: '' }
})
</script>

<template>
  <header class="app-header">
    <div class="app-header__left">
      <SvgIcon name="open-quran-islam" :size="28" class="app-header__logo" />
      <h1 class="app-header__title">{{ title || t('app.name') }}</h1>
    </div>
  </header>
</template>

<style lang="scss" scoped>
.app-header {
  position: sticky;
  top: 0;
  z-index: $z-header;
  @include flex-between;
  height: $header-height;
  padding: 0 $space-4;
  background: $color-primary-800;
  color: $color-text-on-primary;

  &__left {
    display: flex;
    align-items: center;
    gap: $space-3;
  }

  &__logo {
    color: rgba(255, 255, 255, 0.85);
  }

  &__title {
    font-size: $font-size-md;
    font-weight: 600;
    color: #FFFFFF;
    letter-spacing: -0.01em;
  }
}
</style>
