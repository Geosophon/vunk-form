<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { ElInputNumber } from 'element-plus'
import { createInputNumberBindProps, createInputNumberOnEmits } from '@vunk-form/shared/element-plus'
import { useComputedReadonly } from '@vunk-form/composables'

export default defineComponent({
  name: 'VkfInputNumber',
  components: {
    VkfFormItem,
    ElInputNumber,
  },
  emits,
  props,
  setup (props, { emit }) {
    const iBindProps = createInputNumberBindProps(props,  ['disabled', 'readonly', 'label'])
    const iOnEmits = createInputNumberOnEmits(emit)
    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
    const readonly = useComputedReadonly(props)

    return {
      formItemBindProps,
      iBindProps,
      iOnEmits,
      readonly,
    }
  },
})
</script>
<template>
  <VkfFormItem
    v-bind="formItemBindProps"
  >

    <ElInputNumber
      :class="{
        'is-readonly': readonly
      }"
      v-bind="iBindProps"
      v-on="iOnEmits"
      :readonly="readonly"
      :disabled="readonly || disabled"
    >

    </ElInputNumber>

    <span 
      class="vkf-input-number-unit"
      v-if="unit"
    >{{ unit }}</span>
  </VkfFormItem>
</template>

<style>
.vkf-input-number-unit{
  margin-left: 6px;
}
.el-input-number.is-readonly{
  --el-readonly-cursor: text;
  --el-disabled-bg-color: initial;
  --el-disabled-text-color: var(--el-input-text-color);
}
.el-input-number.is-readonly .el-input-number__decrease, 
.el-input-number.is-readonly .el-input-number__increase{
  display: none;
}
.el-input-number.is-readonly .el-input.is-disabled,
.el-input-number.is-readonly .el-input.is-disabled .el-input__inner{
  cursor: var(--el-readonly-cursor);
}
</style>
