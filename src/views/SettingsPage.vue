<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useSettingsStore } from '@/stores/settings'
import { useRuqyahStore } from '@/stores/ruqyah'
import { useBookmarksStore } from '@/stores/bookmarks'
import { useProgressStore } from '@/stores/progress'
import { useAudioStore } from '@/stores/audio'
import { loadLocale } from '@/i18n'
import { RECITERS } from '@/data/reciters'
import { audioManager } from '@/services/audio/audioManager'
import SvgIcon from '@/components/common/SvgIcon.vue'

const { t } = useI18n()
const settingsStore = useSettingsStore()
const ruqyahStore = useRuqyahStore()
const bookmarksStore = useBookmarksStore()
const progressStore = useProgressStore()
const audioStore = useAudioStore()

const toastMessage = ref('')

function showToast(msg) {
  toastMessage.value = msg
  setTimeout(() => { toastMessage.value = '' }, 2500)
}

const languages = [
  { code: 'id', label: 'Bahasa Indonesia' },
  { code: 'en', label: 'English' },
  { code: 'ar', label: 'العربية' }
]

const fontSizes = ['small', 'medium', 'large']
const themes = ['auto', 'light', 'dark']

async function changeLanguage(code) {
  await loadLocale(code)
  settingsStore.locale = code
  document.documentElement.lang = code
  document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr'
}

function changeReciter(reciter) {
  settingsStore.reciterId = reciter.id
  settingsStore.reciterName = reciter.name
  ruqyahStore.primaryGroups = []
  ruqyahStore.additionalGroups = []
  ruqyahStore.ayahs = {}
}

function resetProgress() {
  if (!confirm(t('settings.resetProgressConfirm'))) return
  progressStore.dailyRecords = {}
  showToast(t('settings.progressReset'))
}

function clearAllData() {
  if (!confirm(t('settings.clearAllDataConfirm'))) return
  // Stop audio
  audioManager.stop()
  audioStore.$reset()
  // Clear all stores
  bookmarksStore.bookmarkedAyahs = []
  progressStore.dailyRecords = {}
  ruqyahStore.primaryGroups = []
  ruqyahStore.additionalGroups = []
  ruqyahStore.ayahs = {}
  // Wipe localStorage
  localStorage.clear()
  // Wipe service worker caches
  if ('caches' in window) {
    caches.keys().then(names => names.forEach(name => caches.delete(name)))
  }
  showToast(t('settings.dataCleared'))
  setTimeout(() => location.reload(), 1500)
}
</script>

<template>
  <div class="settings-page">
    <!-- Toast -->
    <Transition name="fade">
      <div v-if="toastMessage" class="settings-toast">{{ toastMessage }}</div>
    </Transition>

    <!-- Language -->
    <section class="settings-section">
      <h3 class="settings-section__title">
        <SvgIcon name="search" :size="18" />
        {{ t('settings.language') }}
      </h3>
      <div class="settings-section__options">
        <button
          v-for="lang in languages"
          :key="lang.code"
          class="settings-option"
          :class="{ 'settings-option--active': settingsStore.locale === lang.code }"
          @click="changeLanguage(lang.code)"
        >
          {{ lang.label }}
        </button>
      </div>
    </section>

    <!-- Reciter -->
    <section class="settings-section">
      <h3 class="settings-section__title">
        <SvgIcon name="headphones" :size="18" />
        {{ t('settings.reciter') }}
      </h3>
      <div class="settings-section__list">
        <button
          v-for="reciter in RECITERS"
          :key="reciter.id"
          class="settings-reciter"
          :class="{ 'settings-reciter--active': settingsStore.reciterId === reciter.id }"
          @click="changeReciter(reciter)"
        >
          <div>
            <p class="settings-reciter__name">{{ reciter.name }}</p>
            <p class="settings-reciter__name-ar">{{ reciter.nameAr }}</p>
          </div>
          <SvgIcon v-if="settingsStore.reciterId === reciter.id" name="check-circle" :size="20" class="settings-reciter__check" />
        </button>
      </div>
    </section>

    <!-- Font Size -->
    <section class="settings-section">
      <h3 class="settings-section__title">{{ t('settings.fontSize') }}</h3>
      <div class="settings-section__options">
        <button
          v-for="size in fontSizes"
          :key="size"
          class="settings-option"
          :class="{ 'settings-option--active': settingsStore.fontSize === size }"
          @click="settingsStore.fontSize = size"
        >
          {{ t(`settings.fontSizes.${size}`) }}
        </button>
      </div>
    </section>

    <!-- Theme -->
    <section class="settings-section">
      <h3 class="settings-section__title">{{ t('settings.theme') }}</h3>
      <div class="settings-section__options">
        <button
          v-for="th in themes"
          :key="th"
          class="settings-option"
          :class="{ 'settings-option--active': settingsStore.theme === th }"
          @click="settingsStore.theme = th"
        >
          {{ t(`settings.themes.${th}`) }}
        </button>
      </div>
    </section>

    <!-- Toggle Translation -->
    <section class="settings-section">
      <label class="settings-toggle">
        <span>{{ t('settings.showTranslation') }}</span>
        <input type="checkbox" v-model="settingsStore.showTranslation" class="settings-toggle__input" />
        <span class="settings-toggle__switch" />
      </label>
    </section>

    <!-- Toggle Tajweed -->
    <section class="settings-section">
      <label class="settings-toggle">
        <span>Tajweed Berwarna</span>
        <input type="checkbox" v-model="settingsStore.showTajweed" class="settings-toggle__input" />
        <span class="settings-toggle__switch" />
      </label>
    </section>

    <!-- Data Management -->
    <section class="settings-section">
      <h3 class="settings-section__title">
        <SvgIcon name="download" :size="18" />
        Data
      </h3>

      <button class="settings-danger-btn" @click="resetProgress">
        <div class="settings-danger-btn__content">
          <SvgIcon name="clock" :size="20" />
          <div>
            <p class="settings-danger-btn__label">{{ t('settings.resetProgress') }}</p>
            <p class="settings-danger-btn__desc">{{ t('settings.resetProgressDesc') }}</p>
          </div>
        </div>
        <SvgIcon name="chevron-right" :size="18" />
      </button>

      <button class="settings-danger-btn settings-danger-btn--destructive" @click="clearAllData">
        <div class="settings-danger-btn__content">
          <SvgIcon name="download" :size="20" />
          <div>
            <p class="settings-danger-btn__label">{{ t('settings.clearAllData') }}</p>
            <p class="settings-danger-btn__desc">{{ t('settings.clearAllDataDesc') }}</p>
          </div>
        </div>
        <SvgIcon name="chevron-right" :size="18" />
      </button>
    </section>

    <!-- About -->
    <section class="settings-section settings-section--about">
      <SvgIcon name="open-quran-islam" :size="32" class="settings-about__icon" />
      <p class="settings-about__name">DoaKu</p>
      <p class="settings-about__version">{{ t('settings.version') }} 1.0.0</p>
    </section>
  </div>
</template>

<style lang="scss" scoped>
.settings-page {
  padding: $space-4;
  position: relative;
}

.settings-toast {
  position: fixed;
  top: calc(#{$header-height} + #{$space-3});
  left: 50%;
  transform: translateX(-50%);
  z-index: $z-toast;
  padding: $space-3 $space-5;
  background: $color-primary-800;
  color: $color-text-on-primary;
  border-radius: $radius-lg;
  font-size: $font-size-sm;
  font-weight: 500;
  box-shadow: $shadow-lg;
  max-width: calc(#{$max-content-width} - #{$space-8});
  text-align: center;
}

.settings-section {
  margin-bottom: $space-6;

  &__title {
    display: flex;
    align-items: center;
    gap: $space-2;
    font-size: $font-size-sm;
    font-weight: 600;
    color: $color-neutral-600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: $space-3;
  }

  &__options {
    display: flex;
    gap: $space-2;
  }

  &__list {
    @include flex-column;
    gap: $space-2;
  }

  &--about {
    text-align: center;
    padding: $space-6 0;
  }
}

.settings-option {
  flex: 1;
  padding: $space-2 $space-3;
  border-radius: $radius-md;
  font-size: $font-size-sm;
  font-weight: 500;
  background: $color-neutral-100;
  color: $color-text-secondary;
  transition: all $transition-fast;

  &--active {
    background: $color-primary-700;
    color: $color-text-on-primary;
  }
}

.settings-reciter {
  @include flex-between;
  padding: $space-3 $space-4;
  @include card;
  border: 2px solid transparent;
  transition: border-color $transition-fast;

  &--active {
    border-color: $color-primary-600;
  }

  &__name {
    font-size: $font-size-sm;
    font-weight: 500;
    color: $color-text-primary;
  }

  &__name-ar {
    font-family: $font-family-arabic;
    font-size: $font-size-sm;
    color: $color-text-secondary;
    margin-top: 2px;
  }

  &__check {
    color: $color-primary-600;
  }
}

.settings-toggle {
  @include flex-between;
  padding: $space-3 $space-4;
  @include card;
  cursor: pointer;
  font-size: $font-size-base;
  font-weight: 500;

  &__input {
    display: none;
  }

  &__switch {
    position: relative;
    width: 48px;
    height: 28px;
    background: $color-neutral-300;
    border-radius: 14px;
    transition: background $transition-fast;

    &::after {
      content: '';
      position: absolute;
      top: 3px;
      left: 3px;
      width: 22px;
      height: 22px;
      background: $color-bg-card;
      border-radius: 50%;
      transition: transform $transition-fast;
      box-shadow: $shadow-sm;
    }
  }

  &__input:checked + &__switch {
    background: $color-primary-600;

    &::after {
      transform: translateX(20px);
    }
  }
}

.settings-danger-btn {
  @include flex-between;
  width: 100%;
  padding: $space-3 $space-4;
  @include card;
  margin-bottom: $space-2;
  transition: background $transition-fast;

  &:active {
    background: $color-neutral-100;
  }

  &__content {
    display: flex;
    align-items: center;
    gap: $space-3;
    color: $color-text-secondary;
  }

  &__label {
    font-size: $font-size-sm;
    font-weight: 500;
    color: $color-text-primary;
  }

  &__desc {
    font-size: $font-size-xs;
    color: $color-text-secondary;
    margin-top: 2px;
  }

  &--destructive &__content {
    color: $color-error;
  }

  &--destructive &__label {
    color: $color-error;
  }
}

.settings-about {
  &__icon {
    color: $color-primary-700;
    margin: 0 auto $space-2;
  }

  &__name {
    font-weight: 600;
    font-size: $font-size-md;
    color: $color-text-primary;
  }

  &__version {
    font-size: $font-size-sm;
    color: $color-text-secondary;
    margin-top: $space-1;
  }
}
</style>
