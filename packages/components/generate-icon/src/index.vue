<script lang="ts" setup>
import { computed } from 'vue'
import { props as dprops } from './ctx'

defineOptions({ name: 'VkfGenerateIcon' })
const props = defineProps(dprops)

const svgClass = computed(() => [
  'vkf-generate-icon',
  {
    'is-generating': props.generating,
  },
])

const starAClass = computed(() => [
  'vkf-generate-icon__star',
  'vkf-generate-icon__star--a',
  {
    'is-generating': props.generating,
  },
])

const starBClass = computed(() => [
  'vkf-generate-icon__star',
  'vkf-generate-icon__star--b',
  {
    'is-generating': props.generating,
  },
])
</script>

<template>
  <svg
    viewBox="0 0 24 24"
    :style="{ width: `${size}px`, height: `${size}px` }"
    :class="svgClass"
    aria-hidden="true"
  >
    <defs>
      <linearGradient
        id="vkf-generate-icon-grad-a"
        x1="0%"
        y1="0%"
        x2="100%"
        y2="100%"
      >
        <stop
          offset="0%"
          stop-color="#8B5CF6"
        />
        <stop
          offset="100%"
          stop-color="#3B82F6"
        />
      </linearGradient>

      <linearGradient
        id="vkf-generate-icon-grad-b"
        x1="0%"
        y1="0%"
        x2="100%"
        y2="100%"
      >
        <stop
          offset="0%"
          stop-color="#EC4899"
        />
        <stop
          offset="100%"
          stop-color="#F97316"
        />
      </linearGradient>
    </defs>

    <!-- 大的棱形星 -->
    <path
      :class="starAClass"
      d="M 9 3.5 L 14.5 9 L 9 14.5 L 3.5 9 Z"
      fill="url(#vkf-generate-icon-grad-a)"
      style="transform-origin: 9px 9px"
    />

    <!-- 小的棱形星 -->
    <path
      :class="starBClass"
      d="M 16 11.5 L 20.5 16 L 16 20.5 L 11.5 16 Z"
      fill="url(#vkf-generate-icon-grad-b)"
      style="transform-origin: 16px 16px"
    />
  </svg>
</template>

<style>
.vkf-generate-icon {
  display: inline-flex;
  vertical-align: middle;
  opacity: 0.7;
  transition: opacity 0.3s ease;
}

.vkf-generate-icon:hover,
.vkf-generate-icon.is-generating {
  opacity: 1;
}

.vkf-generate-icon__star {
  transition: transform 0.3s ease;
}

.vkf-generate-icon__star.is-generating {
  animation-duration: 1.2s;
  animation-iteration-count: infinite;
  animation-timing-function: ease-in-out;
}

.vkf-generate-icon__star--a.is-generating {
  animation-name: vkf-generate-icon-breathe-a;
}

.vkf-generate-icon__star--b.is-generating {
  animation-name: vkf-generate-icon-breathe-b;
}

@keyframes vkf-generate-icon-breathe-a {
  0%,
  100% {
    transform: scale(1);
  }

  50% {
    transform: scale(0.55);
  }
}

@keyframes vkf-generate-icon-breathe-b {
  0%,
  100% {
    transform: scale(0.55);
  }

  50% {
    transform: scale(1);
  }
}
</style>