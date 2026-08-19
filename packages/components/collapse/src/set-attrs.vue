<script lang="ts" setup>
import { computed, inject, provide } from 'vue'
import { collapseContextKey } from 'element-plus'
const props = defineProps({
  accordion: {
    type: Boolean,
  },
})

const collapseContext = inject(collapseContextKey, null)

provide(collapseContextKey, {
  ...collapseContext,
  // provider to collapse-item,
  accordion: computed(() => props.accordion),
} as never)

</script>
<template>
  <slot></slot>
</template>
