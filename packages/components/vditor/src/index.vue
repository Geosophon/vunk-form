<script lang="ts">
import { defineComponent } from 'vue'
import { VkVditor, _VkVditorCtx } from '@vunk/plus/components/vditor'
import { _VkfFormItemCtx, VkfFormItem } from '@vunk-form/components/form-item'
import { props, emits } from './ctx'
import { useComputedReadonly } from '@vunk-form/composables'

export default defineComponent({
  name: 'VkfVditor',
  components: {
    VkfFormItem,
    VkVditor,
  },
  props,
  emits,
  setup (props, { emit }) {
    const coreProps = _VkVditorCtx.createBindProps(props)
    const coreEmits = _VkVditorCtx.createOnEmits(emit)

    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
    const readonly = useComputedReadonly(props)

    return {
      formItemBindProps,
      coreProps,
      coreEmits,
      readonly,
    }
  },
})
</script>
<template>
  <VkfFormItem
    v-bind="formItemBindProps"
  >
    <VkVditor 
      v-bind="coreProps"
      v-on="coreEmits"
    >
      <template #footer>
        <slot name="footer"></slot>
      </template>
    </VkVditor>
  </VkfFormItem>
</template>
