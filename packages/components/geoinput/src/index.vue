<script lang="ts">
import { defineComponent } from 'vue'
import { VkfGeoinputRead, _VkfGeoinputReadCtx } from '@vunk-form/components/geoinput-read'
import { VkfGeoinputUpdate, _VkfGeoinputUpdateCtx } from '@vunk-form/components/geoinput-update'
import { emits, props } from './ctx'
import { useComputedReadonly } from '@vunk-form/composables'
export default defineComponent({
  name: 'VkfGeoinput',
  inheritAttrs: false,
  components: {
    VkfGeoinputRead,
    VkfGeoinputUpdate,
  },
  emits,
  props,
  setup (props, { emit }) {
    const readonly = useComputedReadonly(props)
    const readProps = _VkfGeoinputReadCtx.createBindProps(props)
    const updateProps = _VkfGeoinputUpdateCtx.createBindProps(props)
    const readEmits = _VkfGeoinputReadCtx.createOnEmits(emit)
    const updateEmits = _VkfGeoinputUpdateCtx.createOnEmits(emit)

    return {
      readonly,
      readProps,
      updateProps,
      readEmits,
      updateEmits,
    }
  },
})
</script>
<template>
  <VkfGeoinputRead 
    v-if="readonly"
    v-bind="{
      ...readProps,
      ...$attrs,
    }"
    v-on="readEmits"
  ></VkfGeoinputRead>
  <VkfGeoinputUpdate 
    v-else
    v-bind="{
      ...updateProps,
      ...$attrs,
    }"
    v-on="updateEmits"
  ></VkfGeoinputUpdate>
</template>
