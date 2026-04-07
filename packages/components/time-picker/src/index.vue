<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { ElTimePicker } from 'element-plus'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { createTimePickerBindProps, createTimePickerOnEmits } from '@vunk-form/shared/element-plus'
import { useComputedReadonly } from '@vunk-form/composables'


export default defineComponent({
  name: 'VkfTimePicker',
  components: {
    VkfFormItem,
    ElTimePicker,
  },
  props,
  emits,
  setup (props, { emit }) {

    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)

    const timePickerBindProps = createTimePickerBindProps(props, [
      'readonly',
    ])
    const timePickerOnEmits = createTimePickerOnEmits(emit)
    const readonly = useComputedReadonly(props)

    return {
      formItemBindProps,
      timePickerBindProps,
      timePickerOnEmits,
      readonly,
    }
  },
})
</script>
<template>
  <VkfFormItem v-bind="formItemBindProps">
    <ElTimePicker
      v-bind="timePickerBindProps" 
      :readonly="readonly"
      v-on="timePickerOnEmits"
    >
      <template v-for="(item, key) of timePickerSlots" #[key]="e" :key="key">
        <component :is="item?.(e)"></component>
      </template>
    </ElTimePicker>
  </VkfFormItem>
</template>
