<script lang="ts" setup>
import { reactive } from 'vue'
import { VkfInformationTemplatesDefault } from '@vunk-form/components/information-templates-default'
import { VkfInformation } from '@vunk-form/components/information'
import { VkfTemplateInstancesProvider } from '@vunk-form/components/template-instances-provider'
import { VkfFormItemRendererTemplate } from '@vunk-form/components/form-item-renderer-template'
import { __VkfTemplatesDefault, BasicSource } from '@vunk/form'
import { __VkfInputCollection } from '@vunk-form/components/input-collection'

interface CustomSource extends BasicSource {
  templateType: 'Custom'
}

type FormItem<P extends string = string> = 
  __VkfTemplatesDefault.CoreSource<P> 
  | __VkfInputCollection.Source<P>
  | CustomSource



const data = reactive({ 
  'checkbox': [1],
  'input': '111',
  'select': 1, 
  'datePick': '2022-09-19T16:00:00.000Z', 
  'inputNumber': 3, 
  'radia': 1, 
  'upload': [ { 'name': 'yzq.sbx', url: '/images/element-demo.jpeg'  } ], 
  'slider': 1,
  inputCollection: [
    {
      name: 'John',
      age: 18,
    },
    {
      name: 'Doe',
      age: 20,
    },
  ],
  switch: true,
})

const formItems: FormItem[] = [
  {
    templateType: 'Custom',
    prop: 'custom',
  },

  {
    templateType: 'VkfInput',
    prop: 'input',
    label: 'input',
  },
  {
    templateType: 'VkfSwitch',
    prop: 'switch',
    label: 'switch',
  },
  {
    prop: 'inputCollection',
    label: 'inputCollection',
    templateType: 'VkfInputCollection',
    informationProps: {
      labelRender (row) {
        return row.name
      },
    },
  
    columns: [
      {
        prop: 'name',
        label: 'Name',
        templateType: 'VkfInput',
        align: 'center',
      },
      {
        prop: 'age',
        label: 'Age',
        templateType: 'VkfInputNumber',
      },
    ],
  },

]

</script>
<template>
  <VkfTemplateInstancesProvider>
    <VkfInformationTemplatesDefault />

    <VkfFormItemRendererTemplate
      type="VkfSwitch"
    >
      <template #default="{ value }">
        <div>
          <span>Switch: </span>
          <span>{{ value }}</span>
        </div>
      </template>
    </VkfFormItemRendererTemplate>
  

    <VkfFormItemRendererTemplate
      type="Custom"
    >
      <template #default="{ raw }">
        <span>{{ raw }}</span>
      </template>
    </VkfFormItemRendererTemplate>


    <VkfInformation
      :form-items="formItems"
      :data="data"
    >
    </VkfInformation>
  </VkfTemplateInstancesProvider>
</template>
