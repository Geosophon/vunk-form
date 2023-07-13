<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { ElCascader } from 'element-plus'
import { useComputedReadonly } from '@vunk-form/composables'
import { createCascaderBindProps, createCascaderOnEmits } from '@vunk-form/shared/element-plus'
import { useOptions } from './use'

export default defineComponent({
  name: 'VkfCascader',
  components: {
    ElCascader, VkfFormItem,
  },
  emits,
  props,
  setup (props, { emit }) {
    const coreBindProps = createCascaderBindProps(props, ['options'])
    const coreOnEmits = createCascaderOnEmits(emit)

    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
    const readonly = useComputedReadonly(props)

    const options = useOptions(props, emit)


    return {
      coreBindProps,
      coreOnEmits,

      formItemBindProps,
      readonly,
      options,
    }
  },
})
</script>
<template>
<VkfFormItem 
  v-bind="formItemBindProps"
>   
  <ElCascader
    v-bind="coreBindProps"
    v-on="coreOnEmits"
    :readonly="readonly"
    :disabled="readonly || disabled"
    :options="options"
    :class="{
      'is-readonly': readonly
    }"
  >
  </ElCascader>
  
</VkfFormItem>
</template>
<style>
.el-cascader.is-readonly{
  --el-readonly-cursor: text;
  --el-disabled-bg-color: initial;
  --el-disabled-text-color: var(--el-input-text-color);
}
.el-cascader.is-readonly .el-input.is-disabled .el-input__inner,
.el-cascader.is-readonly .el-input.is-disabled{
  cursor: var(--el-readonly-cursor);
}
</style>