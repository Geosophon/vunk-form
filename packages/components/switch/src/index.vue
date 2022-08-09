<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { ElSwitch } from 'element-plus'
import { createSwitchBindProps, createSwitchOnEmits } from '@vunk-form/shared/element-plus'
export default defineComponent({
  name: 'VkfSwitch',
  components: {
    ElSwitch, VkfFormItem,
  },
  emits,
  props,
  setup (props, { emit }) {
    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
    const switchBindProps = createSwitchBindProps(props, ['modelValue'])
    const switchOnEmits = createSwitchOnEmits(emit)
    return {
      formItemBindProps,
      switchBindProps,
      switchOnEmits,
    }

  },
})
</script>
<template>
<VkfFormItem
  v-bind="formItemBindProps"
>   

  <ElSwitch
    :modelValue="modelValue ?? defaultModelValue"
    v-bind="switchBindProps"
    v-on="switchOnEmits"
  >
    <slot></slot>
  </ElSwitch>
  
</VkfFormItem>
</template>
