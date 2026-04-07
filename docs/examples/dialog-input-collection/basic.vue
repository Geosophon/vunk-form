<script lang="ts" setup>
import { VkfDialogInputCollection, __VkfDialogInputCollection } from '@vunk-form/components/dialog-input-collection'
import { ref } from 'vue'

const data = ref([
  {
    'label': {
      'input_type': 'TooltipLabel',
      'label': '2132',
      'attrs': {
        'tooltip': '21321',
      },
      'props_info': {},
    },
    'required': true,
    'field': '2132',
    'default_value': '321',
    'show_default_value': true,
    'input_type': 'RadioCard',
    'attrs': {},
    'text_field': 'label',
    'value_field': 'value',
    'option_list': [
      {
        'value': '321',
        'label': '231',
      },
    ],
  },
  {
    'label': {
      'input_type': 'TooltipLabel',
      'label': '321',
      'attrs': {
        'tooltip': '222',
      },
      'props_info': {},
    },
    'required': true,
    'field': '2222',
    'default_value': '22222',
    'show_default_value': true,
    'input_type': 'SingleSelect',
    'attrs': {},
    'text_field': 'label',
    'value_field': 'value',
    'option_list': [
      {
        'value': '22222',
        'label': '213',
      },
    ],
  },
])

const columns: __VkfDialogInputCollection.Column[] = [
  {
    label: '参数',
    templateType: 'VkfInput',
    prop: 'field',
  },

  {
    label: '显示名称',
    templateType: 'VkfInput',
    prop: ['label', 'label'] as never,
  },

  {
    label: '组件类型',
    templateType: 'VkfSelect',
    prop: 'input_type',
  },

  {
    label: '默认值',
    templateType: 'VkfInput',
    prop: 'default_value',
  },
  
  {
    label: '必填',
    templateType: 'VkfSwitch',
    prop: 'required',
  },

]

const formdata = ref({})


</script>
<template>
  <VkfDialogInputCollection
    v-model="data"
    v-model:formdata="formdata"
    :columns="columns"
    :label="'Dialog Input Collection Example'"
    :label-actions="true"
    :label-position="'top'"
    :dialog-form-props="{
      labelWidth: 'auto',
    }"
    :modules="[]"
  >
    <template #labelActions>
      <ElButton
        size="small"
        link
      >
        test
      </ElButton>
    </template>
  </VkfDialogInputCollection>

  <p>
    当前正在编辑的表单数据：{{ formdata }}
  </p>
</template>