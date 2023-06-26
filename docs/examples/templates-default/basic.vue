<script lang="ts" setup>
import { VkfFormItemRenderer } from '@vunk-form/components/form-item-renderer'
import { VkfTemplatesDefault, __VkfTemplatesDefault } from '@vunk-form/components/templates-default'
import { ElForm } from 'element-plus'
import type { FormItemRendererSource } from '@vunk/form'
import { h, ref } from 'vue'
import { setData } from '@vunk/core/shared/helper'
import { PATTERN } from '@vunk-form/shared/rules'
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
    rules: [
      {
       
      },
      {
        type: 'pattern',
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

  {
    templateType: 'VkfInput',
    prop: ['rules', 0, 'message'] as unknown as string,
    label: 'rulesMessage',
  },
]
const formData = ref({})

function cTestForm () {
  // do submit
  console.log('do submit')
}


</script>
<template>
<ElForm :model="formData">
  formData: {{ formData }}
  <VkfFormItemRenderer :source="source">
    <VkfTemplatesDefault 
      :data="formData"
      @setData="setData(formData, $event)"
    />
  </VkfFormItemRenderer>

</ElForm>
</template>