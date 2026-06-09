import { NormalObject } from '@vunk/core'
import { __VkfTemplatesDefault } from '@vunk-form/components/templates-default'
import { __VkfInputNumber } from '@vunk-form/components/input-number'

export interface PropInfo {
  prop?: string | string[]
  type: string
  precision?: number
}

export type InferPropInfo = (item: 
  __VkfTemplatesDefault.CoreSource
) => Partial<PropInfo>

const inferString: InferPropInfo = (item) => ({
  prop: item.prop,
  type: 'String',
}) 
const inferBoolean: InferPropInfo = (item) => ({
  prop: item.prop,
  type: 'Boolean',
}) 
const inferNumber: InferPropInfo = (item) => {
  const info:NormalObject = {
    prop: item.prop,
    type: 'Number',
  }
  if ((item as __VkfInputNumber.Source).precision) {
    info.precision = (item as __VkfInputNumber.Source).precision
  }
  return info
} 
const inferDate: InferPropInfo = (item) => ({
  prop: item.prop,
  type: 'Date',
})

// type templateTypes = FormItemRendererSource['templateType']

export const propInfoAction = {
  VkfSelect: inferString,
  VkfRadio: inferString,
  VkfCheckbox: inferString,
  VkfColorPicker: inferString,
  VkfInputNumber: inferNumber,
  VkfSwitch: inferBoolean,
  VkfUpload: inferString,
  VkfDatePicker: inferDate,
}

 