<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { VkfFormItemRendererTemplate } from '@vunk-form/components/form-item-renderer-template'
import { getValue } from '@vunk/core'
import { VkfDatePickerRange } from '@vunk-form/components/date-picker-range'

export default defineComponent({
  name: 'VkfTemplatesVariant',
  components: {
    VkfFormItemRendererTemplate,
    VkfDatePickerRange,
  },
  props,
  emits,
  setup () {
    return {
      getValue,
    }
  },
})
</script>
<template>
  <VkfFormItemRendererTemplate type="VkfDatePickerRange">
    <template #default="{ data: props, templateIf }">
      <VkfDatePickerRange
        v-if="templateIf(data)"
        v-bind="props"

        :start-value="getValue(data, props.startProp)"
        :end-value="getValue(data, props.endProp)"

        @update:start-value="$emit('setData', {
          k: props.startProp,
          v: $event,
        })"

        @update:end-value="$emit('setData', {
          k: props.endProp,
          v: $event,
        })"
      >
      </VkfDatePickerRange>
    </template>
  </VkfFormItemRendererTemplate>
</template>
