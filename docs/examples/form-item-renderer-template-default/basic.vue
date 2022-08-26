<script lang="ts" setup>
import { VkfFormItemRenderer } from '@vunk-form/components/form-item-renderer'
import { VkfFormItemRendererTemplateDefault } from '@vunk-form/components/form-item-renderer-template-default'
import { ElForm } from 'element-plus'
import type { FormItemRendererSource } from '@vunk/form'
import { h, ref } from 'vue'
import { setData } from '@vunk/core/shared/helper'

const source: FormItemRendererSource[] = [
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
    defaultModelValue: [1, 0],
  },
  {
    prop: 'upload',
    label: 'upload',
    templateType: 'VkfUpload',
    
  },
  {
    templateType: 'Component',
    is: () => h('div', null, 'component'),
  },

  {
    templateType: 'VkfButton',
    buttonLabel: '提交',
    onClick: cTestForm,
    
  },
]
const formData = ref({})

function cTestForm () {
  // do submit
  console.log('do submit')
}


</script>
<template>

<ElForm>
  formData: {{ formData }}
  <VkfFormItemRenderer :source="source">
    <VkfFormItemRendererTemplateDefault 
      :data="formData"
      @setData="setData(formData, $event)"
    />
  </VkfFormItemRenderer>
</ElForm>

</template>