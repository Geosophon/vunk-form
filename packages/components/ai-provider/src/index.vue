<script lang="ts" setup>
import { props as dprops } from './ctx'
import { initAiContext } from './use'

defineOptions({ name: 'VkfAiProvider' })
const props = defineProps(dprops)

initAiContext(props.client)
</script>

<template>
  <slot />
</template>