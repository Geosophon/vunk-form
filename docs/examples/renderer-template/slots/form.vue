<script lang="ts" setup>
import { VkfForm, VkfFormItemRendererTemplate, __VkfForm } from '@vunk/form'
import { VkfInputCollection, __VkfInputCollection } from '@vunk-form/components/input-collection'
import { getValue, SetDataEvent } from '@vunk/core'

// 扩展 FormItem 类型
export type FormItem<P extends string = string> = __VkfForm.FormItem<P> 
  | __VkfInputCollection.Source<P>

defineProps({
  data: {
    type: Object,
    default: () => ({}),
  },
})

defineEmits({
  'setData': (e: SetDataEvent) => e,
})

</script>
<template>
  <VkfForm>
    <template #rendererTemplate>
      <VkfFormItemRendererTemplate type="VkfInputCollection">
        <template #default="{ data: props, templateIf }">
          <VkfInputCollection
            v-if="templateIf(data)"
            v-bind="props"
            :model-value="getValue(data, props.prop)"
            @update:model-value="$emit('setData', {
              k: props.prop,
              v: $event,
            })"
          ></VkfInputCollection>
        </template>
      </VkfFormItemRendererTemplate>
    </template>
  </VkfForm>
</template>
