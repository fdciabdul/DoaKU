<script setup>
import { useI18n } from 'vue-i18n'
import { PROCEDURE_STEPS } from '@/data/procedures'
import SvgIcon from '@/components/common/SvgIcon.vue'

const { t } = useI18n()
</script>

<template>
  <div class="procedure-page">
    <section class="procedure-page__intro">
      <SvgIcon name="praying" :size="48" class="procedure-page__intro-icon" />
      <h2>{{ t('procedure.title') }}</h2>
      <p>{{ t('procedure.subtitle') }}</p>
    </section>

    <!-- Timeline -->
    <div class="procedure-page__timeline">
      <div
        v-for="step in PROCEDURE_STEPS"
        :key="step.key"
        class="procedure-step"
      >
        <div class="procedure-step__marker">
          <span class="procedure-step__number">{{ step.number }}</span>
          <div class="procedure-step__line" />
        </div>

        <div class="procedure-step__content">
          <div class="procedure-step__icon-wrap">
            <SvgIcon :name="step.icon" :size="24" />
          </div>
          <div>
            <h3 class="procedure-step__title">{{ t(`procedure.steps.${step.key}.title`) }}</h3>
            <p class="procedure-step__desc">{{ t(`procedure.steps.${step.key}.desc`) }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Pain Note -->
    <section class="procedure-page__note">
      <SvgIcon name="heart-healing" :size="24" class="procedure-page__note-icon" />
      <div>
        <h3>{{ t('procedure.painNote') }}</h3>
        <p>{{ t('procedure.painDua') }}</p>
        <p class="procedure-page__note-arabic arabic-text arabic-text--sm">{{ t('procedure.bismillah3x') }}</p>
        <p class="procedure-page__note-arabic arabic-text arabic-text--sm">{{ t('procedure.painDuaText') }}</p>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped>
.procedure-page {
  &__intro {
    text-align: center;
    padding: $space-6 $space-4;
    background: linear-gradient(135deg, $color-primary-100, $color-accent-100);

    &-icon {
      color: $color-primary-700;
      margin-bottom: $space-3;
    }

    h2 {
      font-size: $font-size-lg;
      margin-bottom: $space-2;
    }

    p {
      font-size: $font-size-sm;
    }
  }

  &__timeline {
    padding: $space-4;
  }

  &__note {
    margin: $space-2 $space-4 $space-4;
    padding: $space-4;
    @include card;
    border-left: 3px solid $color-accent-500;
    display: flex;
    gap: $space-3;

    &-icon {
      color: $color-accent-600;
      flex-shrink: 0;
      margin-top: 2px;
    }

    h3 {
      font-size: $font-size-sm;
      font-weight: 600;
      margin-bottom: $space-2;
    }

    p {
      font-size: $font-size-sm;
      margin-bottom: $space-2;
    }

    &-arabic {
      display: block;
      padding: $space-1 0;
      color: $color-text-arabic;
      font-weight: 500;
    }
  }
}

.procedure-step {
  display: flex;
  gap: $space-3;
  min-height: 80px;

  &__marker {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 32px;
    flex-shrink: 0;
  }

  &__number {
    @include flex-center;
    width: 32px;
    height: 32px;
    border-radius: $radius-full;
    background: $color-primary-700;
    color: $color-text-on-primary;
    font-size: $font-size-sm;
    font-weight: 700;
    flex-shrink: 0;
  }

  &__line {
    flex: 1;
    width: 2px;
    background: $color-primary-200;
    margin: $space-1 0;
  }

  &:last-child &__line {
    display: none;
  }

  &__content {
    flex: 1;
    display: flex;
    gap: $space-3;
    padding-bottom: $space-4;
  }

  &__icon-wrap {
    @include flex-center;
    width: 44px;
    height: 44px;
    background: $color-primary-100;
    color: $color-primary-700;
    border-radius: $radius-lg;
    flex-shrink: 0;
  }

  &__title {
    font-size: $font-size-base;
    font-weight: 600;
    margin-bottom: $space-1;
  }

  &__desc {
    font-size: $font-size-sm;
    color: $color-text-secondary;
    line-height: $line-height-relaxed;
  }
}
</style>
