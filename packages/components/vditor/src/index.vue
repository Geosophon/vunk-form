<script lang="ts">
import Vditor from 'vditor'
import { props, emits } from './ctx'
import { Ref, defineComponent, onMounted, provide, ref } from 'vue'
export default defineComponent({
  name: 'VkfVditor',
  emits,
  props,
  setup (props, { emit }) {
    const vditorNode = ref() as Ref<HTMLDivElement>
    const ready = ref(false)
    onMounted(() => {
      const vditor = new Vditor(vditorNode.value, {
        ...props.defaultOptions,
        cache: {
          enable: true,
          id: 'VkfVditorCache',
          ...(props.defaultOptions.cache || {}),
        },
        after () {
          ready.value = true
          emit('load', vditor)
          provide('vkfVditor', vditor)
          props.defaultOptions.after?.()
        },
      })
      
      
    })
    return {
      vditorNode,
    }
  },
})
</script>
<template>
  <div ref="vditorNode"></div>
</template>
