<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { ElInput } from 'element-plus'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { createInputBindProps, createInputOnEmits } from '@vunk-form/shared/element-plus'

import type {} from 'element-plus/es/utils'
import { useComputedReadonly } from '@vunk-form/composables'

export default defineComponent({
  name: 'VkfInput',
  components: {
    ElInput, VkfFormItem,
  },
  props,
  emits,
  setup (props, { emit }) {
    const inputBindProps = createInputBindProps(props, ['readonly'])
    const inputOnEmits = createInputOnEmits(emit)
    
    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
    const readonly = useComputedReadonly(props)

    return {
      inputBindProps,
      formItemBindProps,
      readonly,
      inputOnEmits,
    }
  },
})
</script>

<template>
  <VkfFormItem 
    v-bind="formItemBindProps"
  >   
    <ElInput
      v-bind="inputBindProps"
      :readonly="readonly"
      v-on="inputOnEmits"
    >
      <template 
        v-for="(item, key) of inputSlots" 
        :key="key"
        #[key]="e"
      >
        <component :is="item?.(e)"></component>
      </template>

      <slot></slot>
    </ElInput>
    <slot name="formItem"></slot>
  </VkfFormItem>
</template>
<style>
.el-input .el-input__icon:dir(rtl) {
  margin-left: 0;
  margin-inline-start: 8px;
}
</style>