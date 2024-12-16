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
    <template #default="{ props, getDataValue, emitSetData }">
      <VkfDatePickerRange
        v-bind="props"

        :start-value="getDataValue(props.startProp)"
        :end-value="getDataValue(props.endProp)"

        @update:start-value="emitSetData({
          k: props.startProp,
          v: $event,
        })"

        @update:end-value="emitSetData({
          k: props.endProp,
          v: $event,
        })"
      >
      </VkfDatePickerRange>
    </template>
  </VkfFormItemRendererTemplate>
</template>
