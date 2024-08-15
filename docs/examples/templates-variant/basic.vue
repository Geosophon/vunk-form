

<script lang="ts" setup>
import { VkfTemplatesElementPlus } from '@vunk-form/components/templates-element-plus'
import { VkfTemplatesVariant } from '@vunk-form/components/templates-variant'
import { VkfForm } from '@vunk-form/components/form'
import { AllTemplatesSource } from '@vunk-form/shared'
import { ref } from 'vue'
import { setData } from '@vunk/core'
import { dayjs } from 'element-plus'

const formdata = ref({ 
  name: 'John Doe' ,
  start: '2021-01-01',
  end: '2021-01-31',
})
const formItems: AllTemplatesSource[] = [
  {
    templateType: 'VkfInput',
    label: 'Name',
    prop: 'name',
  },

  {
    templateType: 'ElDivider',
    label: 'Divider',
    contentPosition: 'left',
  },

  {
    templateType: 'VkfDatePickerRange',
    label: 'Date Range',
    startProp: 'start',
    endProp: 'end',
    valueFormat: 'YYYY-MM-DD',
    selectOptions: [
      { 
        label: '近三天',
        value: [
          dayjs().subtract(3, 'day').format('YYYY-MM-DD'),
          dayjs().format('YYYY-MM-DD'),
        ],
      },
      { 
        label: '近一周',
        value: [
          dayjs().subtract(1, 'week').format('YYYY-MM-DD'),
          dayjs().format('YYYY-MM-DD'),
        ],
      },
      { 
        label: '近一个月',
        value: [
          dayjs().subtract(1, 'month').format('YYYY-MM-DD'),
          dayjs().format('YYYY-MM-DD'),
        ],
      },

      {
        label: '近半年',
        value: [
          dayjs().subtract(6, 'month').format('YYYY-MM-DD'),
          dayjs().format('YYYY-MM-DD'),
        ],
      },

      {
        label: '近一年',
        value: [
          dayjs().subtract(1, 'year').format('YYYY-MM-DD'),
          dayjs().format('YYYY-MM-DD'),
        ],
      },
    ],
  },
  
]
</script>
<template>
  {{ formdata }}
  <VkfForm 
    :form-items="formItems"
    :data="formdata"
    @set-data="setData(formdata, $event)"
  >
    <template #rendererTemplate>
      <VkfTemplatesElementPlus />
      <VkfTemplatesVariant 
        :data="formdata"
        @set-data="setData(formdata, $event)"
      />
    </template>
  </VkfForm>
</template>