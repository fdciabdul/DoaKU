<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from '@/components/layout/AppHeader.vue'
import BottomNav from '@/components/layout/BottomNav.vue'
import OfflineBanner from '@/components/common/OfflineBanner.vue'
import GlobalAudioPlayer from '@/components/audio/GlobalAudioPlayer.vue'
import { useAudioStore } from '@/stores/audio'
import { useAuthStore } from '@/stores/auth'
import { useTheme } from '@/composables/useTheme'

const route = useRoute()
const audioStore = useAudioStore()
const authStore = useAuthStore()

// Initialize auto theme (light/dark based on time)
useTheme()

// Initialize auth
authStore.init()

const prevTabIndex = { value: 0 }
const transitionName = computed(() => {
  const current = route.meta.tabIndex ?? 0
  const prev = prevTabIndex.value
  prevTabIndex.value = current
  return current > prev ? 'slide-left' : 'slide-right'
})
</script>

<template>
  <OfflineBanner />
  <AppHeader />

  <main class="app-content">
    <router-view v-slot="{ Component }">
      <Transition :name="transitionName" mode="out-in">
        <component :is="Component" />
      </Transition>
    </router-view>
  </main>

  <GlobalAudioPlayer v-if="audioStore.isActive" />
  <BottomNav />
</template>

<style lang="scss" scoped>
.app-content {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding-bottom: calc(#{$bottom-nav-height} + #{$safe-area-bottom} + #{$space-2});
  -webkit-overflow-scrolling: touch;
}
</style>
