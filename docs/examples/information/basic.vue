<script lang="ts" setup>
import { VkfInformation, __VkfInformation } from '@vunk-form/components/information'
import { reactive } from 'vue'
import { __VkfInputCollection } from '@vunk-form/components/input-collection'
import { NormalObject } from '@vunk/core'


type FormItem = __VkfInformation.FormItem | __VkfInputCollection.Source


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
})


const formItems: FormItem[] = [


  {
    templateType: 'VkfInput',
    prop: 'input',
    label: 'input',
  },
  {
    templateType: 'VkfSelect',
    prop: 'select',
    label: 'select',
    options: [
      {
        value: 1,
        label: '男',
      },
    ],
  },
  {
    templateType: 'VkfSwitch',
    prop: 'switch',
    label: 'switch',
    defaultModelValue: true,
  },
  {
    templateType: 'VkfDatePicker',
    prop: 'datePick',
    label: 'date-pick',
  },
  {
    templateType: 'VkfInputNumber',
    prop: 'inputNumber',
    label: 'input-number',
  },
  {
    prop: 'radia',
    label: 'radia',
    templateType: 'VkfRadio',
    type: 'button',
    options: [
      {
        value: 1,
        label: '男',
      },
      {
        value: 0,
        label: '女',
      },
    ],
  },

  {
    prop: 'checkbox',
    label: 'checkbox',
    templateType: 'VkfCheckbox',
    // type: 'button',
    options: [
      {
        value: 1,
        label: '男',
      },
      {
        value: 0,
        label: '女',
      },
    ],
    defaultModelValue: [1],
  },
  {
    prop: 'upload',
    label: 'upload',
    templateType: 'VkfUpload',
    listType: 'picture-card',
  },

  {
    templateType: 'VkfCascader',
    prop: 'cascader',
    label: 'cascader',
  },

  {
    templateType: 'VkfSlider',
    prop: 'slider',
    label: 'slider',
  },

  {
    templateType: 'VkfButton',
    buttonLabel: '提交',
  },

  {
    prop: 'inputCollection',
    label: 'inputCollection',
    templateType: 'VkfInputCollection',
    informationProps: {
      labelRender: (item: NormalObject) => item.name,
      typeRender: (item: NormalObject) => {
        return item.age > 18 ? 'success' : 'warning'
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
  <VkfInformation
    :data="data"
    :form-items="formItems"
  >
  </VkfInformation>
</template>