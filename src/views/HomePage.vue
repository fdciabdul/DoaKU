<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useProgressStore } from '@/stores/progress'
import { useAuthStore } from '@/stores/auth'
import { usePrayerTimes } from '@/composables/usePrayerTimes'
import { useHijriDate } from '@/composables/useHijriDate'
import { useQiblaCompass } from '@/composables/useQiblaCompass'
import SvgIcon from '@/components/common/SvgIcon.vue'

const router = useRouter()
const { t } = useI18n()
const progressStore = useProgressStore()
const authStore = useAuthStore()
const { times, nextPrayer, location, PRAYER_NAMES } = usePrayerTimes()
const { hijriFull } = useHijriDate()
const { qiblaDegree, compassHeading, direction, supported, permissionNeeded, requestPermission, loading: qiblaLoading } = useQiblaCompass()

const greeting = computed(() => {
  const h = new Date().getHours()
  if (h < 5) return t('home.greeting.night')
  if (h < 12) return t('home.greeting.morning')
  if (h < 15) return t('home.greeting.afternoon')
  if (h < 18) return t('home.greeting.evening')
  return t('home.greeting.night')
})

const readCount = computed(() => progressStore.todayReadCount)
const totalRepeats = computed(() => progressStore.todayTotalRepeats)
const streak = computed(() => progressStore.streakDays)

const gregorianDate = computed(() => {
  return new Date().toLocaleDateString('id-ID', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  })
})

// Compass needle rotation: Qibla bearing minus device heading
const compassRotation = computed(() => {
  if (qiblaDegree.value == null || compassHeading.value == null) return null
  return (qiblaDegree.value - compassHeading.value + 360) % 360
})
</script>

<template>
  <div class="home">
    <!-- Compact Hero -->
    <section class="home__hero">
      <div class="home__hero-bg">
        <SvgIcon name="mosque" :size="100" class="home__hero-decoration" />
      </div>
      <div class="home__hero-content">
        <div class="home__hero-top">
          <div>
            <p class="home__greeting">{{ greeting }}<span v-if="authStore.isLoggedIn">, {{ authStore.displayName }}</span></p>
            <h2 class="home__title">DoaKu</h2>
          </div>
          <button v-if="!authStore.isLoggedIn" class="home__auth-btn" @click="router.push('/auth')">
            <SvgIcon name="user" :size="14" />
            <span>Masuk</span>
          </button>
        </div>
        <div class="home__dates">
          <span v-if="hijriFull" class="home__date-hijri">{{ hijriFull }}</span>
          <span class="home__date-greg">{{ gregorianDate }}</span>
        </div>
      </div>
    </section>

    <!-- Next Prayer Banner -->
    <section v-if="nextPrayer" class="home__next-prayer">
      <div class="home__next-prayer-info">
        <span class="home__next-prayer-label">Shalat berikutnya</span>
        <span class="home__next-prayer-name">{{ nextPrayer.name }}</span>
      </div>
      <span class="home__next-prayer-time">{{ nextPrayer.time }}</span>
    </section>

    <!-- Quick Actions (3 columns) -->
    <section class="home__actions">
      <button class="home__action" @click="router.push('/ruqyah')">
        <div class="home__action-icon home__action-icon--primary">
          <SvgIcon name="open-quran" :size="22" />
        </div>
        <span class="home__action-label">Ruqyah</span>
      </button>
      <button class="home__action" @click="router.push('/doa')">
        <div class="home__action-icon home__action-icon--accent">
          <SvgIcon name="praying-hands" :size="22" />
        </div>
        <span class="home__action-label">Doa</span>
      </button>
      <button class="home__action" @click="router.push('/quran')">
        <div class="home__action-icon home__action-icon--teal">
          <SvgIcon name="quran-book" :size="22" />
        </div>
        <span class="home__action-label">Al-Quran</span>
      </button>
    </section>

    <!-- Qibla Compass Widget -->
    <section class="home__section">
      <div class="home__qibla">
        <div class="home__qibla-compass">
          <div class="home__qibla-ring">
            <div
              class="home__qibla-needle"
              :style="compassRotation != null ? { transform: `rotate(${compassRotation}deg)` } : {}"
            >
              <div class="home__qibla-needle-tip"></div>
              <div class="home__qibla-needle-tail"></div>
            </div>
            <span class="home__qibla-n">N</span>
          </div>
        </div>
        <div class="home__qibla-info">
          <span class="home__qibla-title">Arah Kiblat</span>
          <span v-if="qiblaDegree != null" class="home__qibla-degree">{{ qiblaDegree }}°</span>
          <span v-if="direction" class="home__qibla-dir">{{ direction }}</span>
          <button v-if="permissionNeeded" class="home__qibla-perm" @click="requestPermission">
            Aktifkan Kompas
          </button>
          <span v-else-if="!supported && !qiblaLoading" class="home__qibla-note">Kompas tidak tersedia</span>
        </div>
      </div>
    </section>

    <!-- Prayer Times Grid -->
    <section v-if="times" class="home__section">
      <h3 class="home__section-title">
        <SvgIcon name="clock" :size="14" />
        Jadwal Shalat
        <span v-if="location" class="home__section-sub">{{ location }}</span>
      </h3>
      <div class="home__prayer-grid">
        <div
          v-for="(label, key) in PRAYER_NAMES"
          :key="key"
          class="home__prayer-item"
          :class="{ 'home__prayer-item--next': nextPrayer && label === nextPrayer.name }"
        >
          <span class="home__prayer-name">{{ label }}</span>
          <span class="home__prayer-time">{{ times[key] }}</span>
        </div>
      </div>
    </section>

    <!-- Today's Progress (compact) -->
    <section class="home__section">
      <h3 class="home__section-title">{{ t('home.todayProgress') }}</h3>
      <div class="home__progress">
        <div class="home__progress-item">
          <SvgIcon name="book-open" :size="16" class="home__progress-icon" />
          <span class="home__progress-value">{{ readCount }}</span>
          <span class="home__progress-label">Ayat</span>
        </div>
        <div class="home__progress-divider"></div>
        <div class="home__progress-item">
          <SvgIcon name="repeat" :size="16" class="home__progress-icon" />
          <span class="home__progress-value">{{ totalRepeats }}</span>
          <span class="home__progress-label">Ulangan</span>
        </div>
        <div v-if="streak > 0" class="home__progress-divider"></div>
        <div v-if="streak > 0" class="home__progress-item">
          <SvgIcon name="star" :size="16" class="home__progress-icon home__progress-icon--streak" />
          <span class="home__progress-value">{{ streak }}</span>
          <span class="home__progress-label">Hari</span>
        </div>
      </div>
    </section>

    <!-- Quick Links -->
    <section class="home__section">
      <div class="home__links">
        <button class="home__link" @click="router.push('/procedure')">
          <SvgIcon name="list" :size="20" />
          <span>{{ t('nav.procedure') }}</span>
        </button>
        <button class="home__link" @click="router.push('/bookmarks')">
          <SvgIcon name="bookmark" :size="20" />
          <span>{{ t('nav.bookmarks') }}</span>
        </button>
        <button class="home__link" @click="authStore.isLoggedIn ? router.push('/notes') : router.push('/auth')">
          <SvgIcon name="book" :size="20" />
          <span>Catatan</span>
        </button>
        <button class="home__link" @click="router.push('/settings')">
          <SvgIcon name="settings" :size="20" />
          <span>{{ t('nav.settings') }}</span>
        </button>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped>
.home {
  // ---- Hero ----
  &__hero {
    position: relative;
    background: linear-gradient(135deg, $color-primary-800, $color-primary-700);
    color: $color-text-on-primary;
    padding: $space-5 $space-4 $space-4;
    overflow: hidden;
  }

  &__hero-bg {
    position: absolute;
    right: -16px;
    bottom: -8px;
    opacity: 0.07;
  }

  &__hero-content {
    position: relative;
  }

  &__hero-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
  }

  &__greeting {
    font-size: $font-size-xs;
    color: rgba(255, 255, 255, 0.7);
    margin-bottom: 2px;
  }

  &__title {
    font-size: $font-size-xl;
    font-weight: 700;
    color: #FFFFFF;
  }

  &__dates {
    display: flex;
    flex-wrap: wrap;
    gap: $space-1;
    margin-top: $space-2;
  }

  &__date-hijri {
    font-size: $font-size-xs;
    color: rgba(255, 255, 255, 0.85);
    font-weight: 500;
  }

  &__date-greg {
    font-size: $font-size-xs;
    color: rgba(255, 255, 255, 0.55);

    &::before {
      content: '·';
      margin-right: $space-1;
    }
  }

  &__auth-btn {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: $space-1 $space-3;
    border-radius: $radius-full;
    background: rgba(255, 255, 255, 0.15);
    color: rgba(255, 255, 255, 0.9);
    font-size: $font-size-xs;
    font-weight: 500;
    backdrop-filter: blur(4px);
    flex-shrink: 0;
  }

  // ---- Next Prayer ----
  &__next-prayer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: $space-2 $space-4;
    background: $color-primary-600;
    color: #FFFFFF;

    &-label {
      font-size: 0.625rem;
      color: rgba(255, 255, 255, 0.65);
      display: block;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }

    &-name {
      font-size: $font-size-sm;
      font-weight: 700;
    }

    &-time {
      font-size: $font-size-lg;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
    }
  }

  // ---- Quick Actions ----
  &__actions {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: $space-3;
    padding: $space-4;
  }

  &__action {
    @include flex-column;
    align-items: center;
    gap: $space-2;
    padding: $space-4 $space-2;
    @include card;
    transition: transform $transition-fast;

    &:active {
      transform: scale(0.96);
    }

    &-icon {
      @include flex-center;
      width: 44px;
      height: 44px;
      border-radius: $radius-lg;

      &--primary {
        background: $color-primary-100;
        color: $color-primary-700;
      }

      &--accent {
        background: $color-accent-100;
        color: $color-accent-700;
      }

      &--teal {
        background: $color-primary-100;
        color: $color-primary-600;
      }
    }

    &-label {
      font-size: $font-size-xs;
      font-weight: 600;
      color: $color-text-primary;
    }
  }

  // ---- Qibla Compass ----
  &__qibla {
    @include card;
    display: flex;
    align-items: center;
    gap: $space-4;
    padding: $space-4;
  }

  &__qibla-compass {
    flex-shrink: 0;
  }

  &__qibla-ring {
    position: relative;
    width: 72px;
    height: 72px;
    border-radius: 50%;
    border: 2px solid $color-primary-300;
    background: $color-primary-100;
    @include flex-center;
  }

  &__qibla-needle {
    position: absolute;
    width: 4px;
    height: 48px;
    transition: transform 0.3s ease;
  }

  &__qibla-needle-tip {
    width: 0;
    height: 0;
    border-left: 6px solid transparent;
    border-right: 6px solid transparent;
    border-bottom: 24px solid $color-primary-700;
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
  }

  &__qibla-needle-tail {
    width: 0;
    height: 0;
    border-left: 4px solid transparent;
    border-right: 4px solid transparent;
    border-top: 20px solid $color-neutral-300;
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
  }

  &__qibla-n {
    position: absolute;
    top: 2px;
    left: 50%;
    transform: translateX(-50%);
    font-size: 0.5rem;
    font-weight: 700;
    color: $color-primary-700;
    line-height: 1;
  }

  &__qibla-info {
    @include flex-column;
    gap: 2px;
  }

  &__qibla-title {
    font-size: $font-size-xs;
    font-weight: 600;
    color: $color-text-secondary;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  &__qibla-degree {
    font-size: $font-size-xl;
    font-weight: 700;
    color: $color-text-primary;
    line-height: 1.2;
  }

  &__qibla-dir {
    font-size: $font-size-sm;
    color: $color-primary-600;
    font-weight: 500;
  }

  &__qibla-perm {
    margin-top: $space-1;
    padding: $space-1 $space-3;
    border-radius: $radius-full;
    background: $color-primary-600;
    color: #FFFFFF;
    font-size: $font-size-xs;
    font-weight: 500;
    width: fit-content;
  }

  &__qibla-note {
    font-size: $font-size-xs;
    color: $color-neutral-400;
  }

  // ---- Sections ----
  &__section {
    padding: 0 $space-4 $space-4;

    &-title {
      display: flex;
      align-items: center;
      gap: $space-2;
      font-size: $font-size-xs;
      font-weight: 600;
      color: $color-text-secondary;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin-bottom: $space-3;
    }

    &-sub {
      font-weight: 400;
      text-transform: none;
      letter-spacing: normal;
      color: $color-neutral-400;
      margin-left: auto;
      font-size: $font-size-xs;
    }
  }

  // ---- Prayer Grid ----
  &__prayer-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: $space-2;
  }

  &__prayer-item {
    text-align: center;
    padding: $space-2;
    border-radius: $radius-md;
    background: $color-bg-card;
    border: 1px solid $color-neutral-200;

    &--next {
      background: $color-primary-100;
      border-color: $color-primary-300;
    }
  }

  &__prayer-name {
    display: block;
    font-size: 0.625rem;
    color: $color-text-secondary;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.03em;
  }

  &__prayer-time {
    display: block;
    font-size: $font-size-sm;
    font-weight: 700;
    color: $color-text-primary;
    font-variant-numeric: tabular-nums;
    margin-top: 1px;
  }

  // ---- Progress (compact inline) ----
  &__progress {
    @include card;
    display: flex;
    align-items: center;
    padding: $space-3 $space-4;
  }

  &__progress-item {
    @include flex-column;
    align-items: center;
    flex: 1;
    gap: 2px;
  }

  &__progress-icon {
    color: $color-primary-500;

    &--streak {
      color: $color-accent-500;
    }
  }

  &__progress-value {
    font-size: $font-size-lg;
    font-weight: 700;
    color: $color-text-primary;
    line-height: 1;
  }

  &__progress-label {
    font-size: 0.625rem;
    color: $color-text-secondary;
    text-transform: uppercase;
    letter-spacing: 0.03em;
  }

  &__progress-divider {
    width: 1px;
    height: 32px;
    background: $color-neutral-200;
    flex-shrink: 0;
  }

  // ---- Quick Links ----
  &__links {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: $space-2;
  }

  &__link {
    @include flex-column;
    align-items: center;
    gap: $space-1;
    padding: $space-3 $space-1;
    @include card;
    color: $color-neutral-600;
    font-size: 0.625rem;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.02em;
    transition: transform $transition-fast;

    &:active {
      transform: scale(0.95);
    }
  }
}
</style>
