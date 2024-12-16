<script lang="ts" setup>
import { ref } from 'vue'
import { __VkfForm, VkfForm, VkfFormItemRendererTemplate } from '@vunk/form'
import { VkfVditor, __VkfVditor } from '@vunk-form/components/vditor'
import { NormalObject, setData } from '@vunk/core'

type FormItem<T extends string = string> = __VkfForm.FormItem<T> 
  | __VkfVditor.Source<T>

const formData = ref<NormalObject>({
  name: '111',
  content: '111',
})

const formItems: FormItem[] = [
  {
    prop: 'name',
    label: '名称',
    templateType: 'VkfInput',
  },

  {
    prop: 'content',
    label: '富文本',
    templateType: 'VkfVditor',
  },
]

</script>
<template>
  <VkfForm 
    :label-position="'top'"
    :data="formData" 
    :form-items="formItems" 
    @set-data="setData(formData, $event)"
  >
    <template #rendererTemplate>
      <VkfFormItemRendererTemplate :type="'VkfVditor'">
        <template #default="{ props, modelValue, emitSetData }">
          <VkfVditor
            :model-value="modelValue"
            v-bind="props"
            @update:model-value="emitSetData({
              k: props.prop,
              v: $event,
            })"
          ></VkfVditor>
        </template>
      </VkfFormItemRendererTemplate>
    </template>
  </VkfForm>
</template>
