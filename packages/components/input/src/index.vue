<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { ElInput } from 'element-plus'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { createInputBindProps, createInputOnEmits } from '@vunk-form/shared/element-plus'

import type {} from 'element-plus/es/utils'

export default defineComponent({
  name: 'VkfInput',
  components: {
    ElInput, VkfFormItem,
  },
  emits,
  props,
  setup (props, { emit }) {
    const inputBindProps = createInputBindProps(props)
    
    const inputOnEmits = createInputOnEmits(emit)
    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
    
    return {
      inputBindProps,
      formItemBindProps,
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
    :maxlength="maxlength"
    :minlength="minlength"
    :rows="rows"

    v-bind="inputBindProps"
    v-on="inputOnEmits"
  >

    <template v-for="(item, key) of inputSlots" #[key]="e" :key="key">
      <component :is="item?.(e)"></component>
    </template>

    <slot></slot>
  </ElInput>
  
</VkfFormItem>
</template>
