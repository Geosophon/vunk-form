<script lang="ts">
import { defineComponent } from 'vue'
import { VkVditor } from '@vunk/plus/components/vditor'
import { _VkfFormItemCtx, VkfFormItem } from '@vunk-form/components/form-item'
import { props, emits } from './ctx'
import { useComputedReadonly } from '@vunk-form/composables'
export default defineComponent({
  components: {
    VkfFormItem,
    VkVditor,
  },
  props,
  emits,
  setup (props) {
    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
    const readonly = useComputedReadonly(props)

    return {
      formItemBindProps,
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
      v-bind="$attrs"
    >
      <template #footer>
        <slot name="footer"></slot>
      </template>
    </VkVditor>
  </VkfFormItem>
</template>
