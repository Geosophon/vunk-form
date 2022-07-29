<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { ElDatePicker } from 'element-plus'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { createDatePickerBindProps, createDatePickerOnEmits } from '@vunk-form/shared/element-plus'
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

    const datePickerBindProps = createDatePickerBindProps(props, ['type'])
    const datePickerOnEmits = createDatePickerOnEmits(emit)

    return {
      formItemBindProps,
      datePickerBindProps,
      datePickerOnEmits,
    }
  },
})
</script>
<template>
  <VkfFormItem v-bind="formItemBindProps">

    <ElDatePicker v-bind="datePickerBindProps" :type="type" v-on="datePickerOnEmits">

      <template v-for="(item, key) of datePickerSlots" #[key]="e" :key="key">
        <component :is="item?.(e)"></component>
      </template>

    </ElDatePicker>

  </VkfFormItem>
</template>
