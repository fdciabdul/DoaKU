<script setup>
defineProps({
  size: { type: Number, default: 40 },
  text: { type: String, default: '' }
})
</script>

<template>
  <div class="loading-spinner">
    <svg
      class="spinner"
      :width="size"
      :height="size"
      viewBox="0 0 50 50"
    >
      <circle
        class="spinner__track"
        cx="25"
        cy="25"
        r="20"
        fill="none"
        stroke-width="4"
      />
      <circle
        class="spinner__head"
        cx="25"
        cy="25"
        r="20"
        fill="none"
        stroke-width="4"
        stroke-linecap="round"
      />
    </svg>
    <p v-if="text" class="loading-spinner__text">{{ text }}</p>
  </div>
</template>

<style lang="scss" scoped>
.loading-spinner {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: $space-3;
  padding: $space-6;

  &__text {
    font-size: $font-size-sm;
    color: $color-text-secondary;
  }
}

.spinner {
  animation: rotate 1.4s linear infinite;

  &__track {
    stroke: $color-neutral-200;
  }

  &__head {
    stroke: $color-primary-600;
    stroke-dasharray: 80, 200;
    stroke-dashoffset: 0;
    animation: dash 1.4s ease-in-out infinite;
  }
}

@keyframes rotate {
  100% { transform: rotate(360deg); }
}

@keyframes dash {
  0% {
    stroke-dasharray: 1, 200;
    stroke-dashoffset: 0;
  }
  50% {
    stroke-dasharray: 80, 200;
    stroke-dashoffset: -35;
  }
  100% {
    stroke-dasharray: 80, 200;
    stroke-dashoffset: -124;
  }
}
</style>
