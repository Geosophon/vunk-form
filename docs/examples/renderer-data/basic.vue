<script lang="ts" setup>
import { VkfRendererData } from '@vunk-form/components/renderer-data'
import { VkfTemplateInstancesProvider } from '@vunk-form/components/template-instances-provider'
import { __VkfTemplatesDefault, VkfTemplatesDefault } from '@vunk-form/components/templates-default'
import { 
  VkfFormItemRenderer,
} from '@vunk-form/components/form-item-renderer'
import { reactive } from 'vue'
import { setData } from '@vunk/core'

const formData = reactive({
  name: 'vunk',
})

const source: __VkfTemplatesDefault.CoreSource[] = [
  {
    templateType: 'VkfSwitch',
    prop: 'show',
    label: 'show',
  },
  {
    templateType: 'VkfInput',
    prop: 'name',
    label: '姓名',
    templateIf: 'return data.show',
  },
]

const formData2 = reactive({
  name: 'test2',
})

const source2: __VkfTemplatesDefault.CoreSource[] = [
  {
    templateType: 'VkfInput',
    prop: 'name',
    label: 'test2',
  },
]
</script>
<template>
  <VkfTemplateInstancesProvider>
    <VkfTemplatesDefault></VkfTemplatesDefault>

    {{ formData }}
    <VkfRendererData
      :data="formData"
      @set-data="setData(formData, $event)"
    >
      <VkfFormItemRenderer
        :source="source"
      ></VkfFormItemRenderer>
    </VkfRendererData> 


    {{ formData2 }}
    <VkfRendererData
      :data="formData2"
      @set-data="setData(formData2, $event)"
    >
      <VkfFormItemRenderer
        :source="source2"
      ></VkfFormItemRenderer>
    </VkfRendererData>
  </VkfTemplateInstancesProvider>
</template>