<script lang="ts" setup>
import { props as dprops, emits } from './ctx'
import { computed } from 'vue'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { ElSwitch } from 'element-plus'
import { createSwitchBindProps, createSwitchOnEmits } from '@vunk-form/shared/element-plus'
import { useComputedReadonly } from '@vunk-form/composables'

defineOptions({
  name: 'VkfSwitch',
})

const props = defineProps(dprops)
const emit = defineEmits(emits)

const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
const switchBindProps = createSwitchBindProps(props, [
  'modelValue',
  'disabled',
])
const switchOnEmits = createSwitchOnEmits(emit)
const readonly = useComputedReadonly(props)

const theModelValue = computed(
  () => props.modelValue ?? props.defaultModelValue,
)
</script>
<template>
  <VkfFormItem
    v-bind="formItemBindProps"
  >
    <ElSwitch
      :class="{
        'is-readonly': readonly
      }"
      :model-value="theModelValue"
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

/* RTL support
   1. switch 根在 RTL 下强制 direction: ltr。
      el-switch 是 display: inline-flex，子元素顺序 [input][label--left][core][label--right]
      跟着祖先的 direction: rtl 会自动反序，导致：
        - unchecked（label--left 含 OFF 且 is-active）视觉跑右
        - checked（label--right 含 ON 且 is-active）视觉跑左
      亮文字和按钮因此分到两边。强制 ltr 后两个 label 留在 LTR 位置，
      亮文字永远跟按钮同侧（OFF 在左跟按钮一起，ON 在右跟按钮一起）。
*/
.el-switch:dir(rtl) {
  direction: ltr;
}

</style>
