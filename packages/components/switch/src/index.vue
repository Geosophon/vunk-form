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
  props,
  emits,
  setup (props, { emit }) {
    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
    const switchBindProps = createSwitchBindProps(props, [
      'modelValue', 
      'disabled',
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

      :model-value="modelValue ?? defaultModelValue"
      v-bind="switchBindProps"
      :disabled="readonly || disabled"
      v-on="switchOnEmits"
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
