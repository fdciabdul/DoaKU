<script setup>
import { computed } from 'vue'

const uiIcons = import.meta.glob('@/assets/ui/*.svg', { query: '?raw', import: 'default', eager: true })
const audioIcons = import.meta.glob('@/assets/audio-player/*.svg', { query: '?raw', import: 'default', eager: true })
const islamicIcons = import.meta.glob('@/assets/islamic/*.svg', { query: '?raw', import: 'default', eager: true })

const allIcons = {}
for (const [path, raw] of Object.entries(uiIcons)) {
  const name = path.split('/').pop().replace('.svg', '')
  allIcons[name] = raw
}
for (const [path, raw] of Object.entries(audioIcons)) {
  const name = path.split('/').pop().replace('.svg', '')
  allIcons[name] = raw
}
for (const [path, raw] of Object.entries(islamicIcons)) {
  const name = path.split('/').pop().replace('.svg', '')
  allIcons[name] = raw
}

const props = defineProps({
  name: { type: String, required: true },
  size: { type: [Number, String], default: 24 }
})

const svgContent = computed(() => {
  const raw = allIcons[props.name]
  if (!raw) return ''
  // Strip XML declaration and DOCTYPE, ensure currentColor
  return raw
    .replace(/<\?xml[^?]*\?>/g, '')
    .replace(/<!DOCTYPE[^>]*>/g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    // Replace attribute fills/strokes
    .replace(/fill="#[0-9a-fA-F]{3,8}"/g, 'fill="currentColor"')
    .replace(/stroke="#[0-9a-fA-F]{3,8}"/g, 'stroke="currentColor"')
    // Replace inline style fills/strokes (e.g. style="fill:#4c241d;stroke:#000")
    .replace(/fill:\s*#[0-9a-fA-F]{3,8}/g, 'fill:currentColor')
    .replace(/stroke:\s*#[0-9a-fA-F]{3,8}/g, 'stroke:currentColor')
    .replace(/width="[^"]*"/, `width="${props.size}"`)
    .replace(/height="[^"]*"/, `height="${props.size}"`)
})
</script>

<template>
  <span
    class="svg-icon"
    :style="{ width: size + 'px', height: size + 'px' }"
    v-html="svgContent"
    aria-hidden="true"
  />
</template>

<style lang="scss" scoped>
.svg-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  line-height: 0;

  :deep(svg) {
    width: 100%;
    height: 100%;
  }
}
</style>
