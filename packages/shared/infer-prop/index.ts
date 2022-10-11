import { ComponentSource, FormItemRendererSource, VkfInputNumberSource } from '@vunk-form/shared/types'
import { NormalObject } from '@vunk/core'

export interface PropInfo {
  prop: string
  type: string
  precision?: number
}

export type InferPropInfo = (item: 
  Exclude<FormItemRendererSource, ComponentSource> 
) => Partial<PropInfo>

const inferString: InferPropInfo = (item) => ({
  prop: item.prop,
  type: 'String',
}) 
const inferBoolean: InferPropInfo = (item) => ({
  prop: item.prop,
  type: 'Boolean',
}) 
const inferNumber: InferPropInfo = (item: VkfInputNumberSource) => {
  const info:NormalObject = {
    prop: item.prop,
    type: 'Number',
  }
  if (item.precision) {
    info.precision = item.precision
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

 