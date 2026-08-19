<script lang="ts" setup>
import { computed } from 'vue'
import { ElButton } from 'element-plus'
import { useRendererData } from '@vunk-form/composables'


const props = defineProps({
  prop: null,
})

const { emitSetData, getDataValue } = useRendererData()

const ready = computed({
  get () {
    return getDataValue?.(props.prop)
  },
  set (v: boolean) {
    emitSetData?.({
      k: props.prop,
      v,
    })
  },
})

function resetReady () {
  ready.value = false
  setTimeout(() => {
    ready.value = true
  })
}

</script>
<template>
  <ElButton
    @click="resetReady"
  >
    加载
  </ElButton>
</template>
