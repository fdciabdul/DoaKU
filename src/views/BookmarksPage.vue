<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useBookmarksStore } from '@/stores/bookmarks'
import { useRuqyahStore } from '@/stores/ruqyah'
import AyahCard from '@/components/ayah/AyahCard.vue'
import SvgIcon from '@/components/common/SvgIcon.vue'

const { t } = useI18n()
const bookmarksStore = useBookmarksStore()
const ruqyahStore = useRuqyahStore()

const bookmarkedAyahs = computed(() =>
  bookmarksStore.bookmarkedAyahs
    .map(num => ruqyahStore.getAyah(num))
    .filter(Boolean)
)
</script>

<template>
  <div class="bookmarks-page">
    <template v-if="bookmarkedAyahs.length > 0">
      <div class="bookmarks-page__list">
        <AyahCard
          v-for="ayah in bookmarkedAyahs"
          :key="ayah.globalNumber"
          :ayah="ayah"
        />
      </div>
    </template>

    <div v-else class="bookmarks-page__empty">
      <SvgIcon name="bookmark" :size="48" class="bookmarks-page__empty-icon" />
      <h3>{{ t('bookmarks.empty') }}</h3>
      <p>{{ t('bookmarks.emptyDesc') }}</p>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.bookmarks-page {
  &__list {
    padding: $space-4;
  }

  &__empty {
    @include flex-column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: $space-16 $space-4;

    &-icon {
      color: $color-neutral-300;
      margin-bottom: $space-4;
    }

    h3 {
      font-size: $font-size-md;
      margin-bottom: $space-2;
    }

    p {
      font-size: $font-size-sm;
      color: $color-text-secondary;
    }
  }
}
</style>
