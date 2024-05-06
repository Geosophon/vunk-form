<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { ElDatePicker } from 'element-plus'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { createDatePickerBindProps, createDatePickerOnEmits } from '@vunk-form/shared/element-plus'
import { useComputedReadonly } from '@vunk-form/composables'

import type {} from 'element-plus/es/utils'
import type {} from 'element-plus/es/components/time-picker/src/props/shared'

export default defineComponent({
  name: 'VkfDatePicker',
  components: {
    VkfFormItem,
    ElDatePicker,
  },
  emits,
  props,
  setup (props, { emit }) {

    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)

    const datePickerBindProps = createDatePickerBindProps(props, [
      'type',
      'readonly',
      'label',
    ])
    const datePickerOnEmits = createDatePickerOnEmits(emit)
    const readonly = useComputedReadonly(props)

    return {
      formItemBindProps,
      datePickerBindProps,
      datePickerOnEmits,
      readonly,
    }
  },
})
</script>
<template>
  <VkfFormItem v-bind="formItemBindProps">

    <ElDatePicker
       v-bind="datePickerBindProps" 
      :type="type"
      v-on="datePickerOnEmits"
      :readonly="readonly"
     >

      <template v-for="(item, key) of datePickerSlots" #[key]="e" :key="key">
        <component :is="item?.(e)"></component>
      </template>

    </ElDatePicker>

  </VkfFormItem>
</template>
