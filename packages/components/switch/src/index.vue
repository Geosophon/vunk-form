<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { ElSwitch } from 'element-plus'
import { createSwitchBindProps, createSwitchOnEmits } from '@vunk-form/shared/element-plus'
import { useComputedReadonly } from '@vunk-form/composables'
export default defineComponent({
  name: 'VkfSwitch',
  components: {
    ElSwitch, VkfFormItem,
  },
  emits,
  props,
  setup (props, { emit }) {
    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
    const switchBindProps = createSwitchBindProps(props, [
      'modelValue', 
      'disabled',
      'label',
    ])
    const switchOnEmits = createSwitchOnEmits(emit)
    const readonly = useComputedReadonly(props)

    return {
      formItemBindProps,
      switchBindProps,
      switchOnEmits,
      readonly,
    }

  },
})
</script>
<template>
<VkfFormItem
  v-bind="formItemBindProps"
>   
  <ElSwitch
    :class="{
      'is-readonly': readonly
    }"

    :modelValue="modelValue ?? defaultModelValue"
    v-bind="switchBindProps"
    v-on="switchOnEmits"
    :disabled="readonly || disabled"
  >
    <slot></slot>
  </ElSwitch>
  
</VkfFormItem>
</template>

<style>
.el-switch.is-readonly{
 --el-readonly-cursor: auto;
}
.el-switch.is-readonly.is-readonly{
  opacity: .9;
}
.el-switch.is-readonly.is-readonly .el-switch__core, 
.el-switch.is-readonly.is-readonly .el-switch__label{
  cursor: var(--el-readonly-cursor);
}
</style>
