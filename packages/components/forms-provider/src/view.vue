<script lang="ts" setup>
import { computed } from 'vue'
import { useSegmentRendererContext } from './core'
import { SegmentAttrs } from './types'

const segmentRendererContext = useSegmentRendererContext()


const forms = computed(() => {
  return segmentRendererContext.items.map(item => {
    return item.attrs as SegmentAttrs
  })
})

async function validate () {
  return Promise.all(
    forms.value.map(form => form.validate?.()),
  )
}


defineExpose({
  forms: forms.value,
  validate,
})

</script>
<template>
  <slot
    :forms="forms"
    :validate="validate"
  ></slot>
</template>
