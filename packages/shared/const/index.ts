
import { Media } from '@vunk/core'
import { AllTemplatesSource } from '@vunk-form/shared'



export const CORE_FORM_TEMPLATE_OPTIONS:Media<AllTemplatesSource['templateType']>[] = [
  {
    value: 'VkfInput',
    label: '输入框',
  },
  {
    value: 'VkfSelect',
    label: '下拉框',
  },
  {
    value: 'VkfCheckbox',
    label: '多选框',
  },
  {
    value: 'VkfRadio',
    label: '单选框',
  },
  {
    value: 'VkfDatePicker',
    label: '日期选择器',
  },

  {
    value: 'VkfInputNumber',
    label: '数字输入框',
  },
  {
    value: 'VkfSwitch',
    label: '开关',
  },
  {
    value: 'VkfSlider',
    label: '滑块',
  },
  {
    value: 'VkfInputLink',
    label: '链接输入框',
  },

  {
    value: 'VkfEsriInputGeojson',
    label: '地信输入框',
  },

  {
    value: 'VkfCascader',
    label: '级联选择器',
  },

  {
    value: 'VkfUpload',
    label: '上传',
  },


]


export const CORE_FORM_TEMPLATE_REFLECT = CORE_FORM_TEMPLATE_OPTIONS.reduce((acc, cur) => {
  acc[cur.value] = cur
  return acc
}, {} as Record<
  AllTemplatesSource['templateType'], 
  Media<AllTemplatesSource['templateType']>
>)
