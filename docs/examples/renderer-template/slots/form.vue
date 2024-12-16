<script lang="ts" setup>
import { VkfForm, VkfFormItemRendererTemplate, __VkfForm } from '@vunk/form'
import { VkfInputCollection, __VkfInputCollection } from '@vunk-form/components/input-collection'

// 扩展 FormItem 类型
export type FormItem<P extends string = string> = 
  __VkfForm.FormItem<P> 
  | __VkfInputCollection.Source<P>


</script>
<template>
  <VkfForm>
    <template #rendererTemplate>
      <VkfFormItemRendererTemplate type="VkfInputCollection">
        <template
          #default="{ props, input, value }"
        >
          <VkfInputCollection
            :inherit-templates="true"
            v-bind="props"
            :model-value="value"
            @update:model-value="input"
          ></VkfInputCollection>
        </template>
      </VkfFormItemRendererTemplate>
    </template>
  </VkfForm>
</template>
