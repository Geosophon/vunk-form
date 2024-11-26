<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { ElColorPicker } from 'element-plus'
import { createColorPickerBindProps, createColorPickerOnEmits } from '@vunk-form/shared/element-plus'

export default defineComponent({
  name: 'VkfColorPicker',
  components: {
    VkfFormItem,
    ElColorPicker: ElColorPicker as never,
  },
  props,
  emits,
  setup (props, { emit }) {
    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)

    const coreBindProps = createColorPickerBindProps(props, ['label'])
    const coreOnEmits = createColorPickerOnEmits(emit)

    return {
      formItemBindProps,
      coreBindProps,
      coreOnEmits,
    }
  },
})
</script>
<template>
  <VkfFormItem v-bind="formItemBindProps">
    <ElColorPicker
      v-bind="coreBindProps"
      v-on="coreOnEmits"
    >
      <slot></slot>
    </ElColorPicker>
  </VkfFormItem>
</template>
