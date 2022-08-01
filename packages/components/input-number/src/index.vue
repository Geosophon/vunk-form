<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { ElInputNumber } from 'element-plus'
import { createInputNumberBindProps, createInputNumberOnEmits } from '@vunk-form/shared/element-plus'

export default defineComponent({
  name: 'VkfInputNumber',
  components: {
    VkfFormItem,
    ElInputNumber,
  },
  emits,
  props,
  setup (props, { emit }) {
    const iBindProps = createInputNumberBindProps(props)
    const iOnEmits = createInputNumberOnEmits(emit)
    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
    return {
      formItemBindProps,
      iBindProps,
      iOnEmits,
    }
  },
})
</script>
<template>
  <VkfFormItem
    v-bind="formItemBindProps"
  >
    <ElInputNumber
      v-bind="iBindProps"
      v-on="iOnEmits"
    >
    </ElInputNumber>
  </VkfFormItem>
</template>
