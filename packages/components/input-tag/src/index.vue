<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { ElInputTag } from 'element-plus'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { createInputTagBindProps, createInputTagOnEmits } from '@vunk-form/shared/element-plus'
import { useComputedReadonly } from '@vunk-form/composables'

import type {} from 'element-plus/es/utils'

export default defineComponent({
  name: 'VkfInputTag',
  components: {
    ElInputTag,
    VkfFormItem,
  },
  props,
  emits,
  setup (props, { emit }) {
    const coreProps = createInputTagBindProps(props, ['readonly'])
    const coreEmits = createInputTagOnEmits(emit)
    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
    const readonly = useComputedReadonly(props)

    return {
      coreProps,
      formItemBindProps,
      readonly,
      coreEmits,
    }
  },
})
</script>

<template>
  <VkfFormItem v-bind="formItemBindProps">
    <ElInputTag
      v-bind="coreProps"
      :readonly="readonly"
      v-on="coreEmits"
    >
      <template 
        v-for="(item, key) of inputTagSlots" 
        :key="key"
        #[key]="e"
      >
        <component :is="item?.(e)"></component>
      </template>
    </ElInputTag>
    <slot name="formItem"></slot>
  </VkfFormItem>
</template>
