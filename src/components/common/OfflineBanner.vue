<script setup>
import { useOnline } from '@/composables/useOnline'
import SvgIcon from './SvgIcon.vue'

const { isOnline } = useOnline()
</script>

<template>
  <Transition name="slide-down">
    <div v-if="!isOnline" class="offline-banner">
      <SvgIcon name="download" :size="16" />
      <span>{{ $t('common.offline') }}</span>
    </div>
  </Transition>
</template>

<style lang="scss" scoped>
.offline-banner {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: $space-2;
  padding: $space-2 $space-4;
  background: $color-warning;
  color: $color-neutral-900;
  font-size: $font-size-sm;
  font-weight: 500;
  text-align: center;
}

.slide-down-enter-active,
.slide-down-leave-active {
  transition: transform $transition-normal, opacity $transition-normal;
}
.slide-down-enter-from,
.slide-down-leave-to {
  transform: translateY(-100%);
  opacity: 0;
}
</style>
