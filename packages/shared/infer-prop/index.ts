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
  type: 'string',
}) 
const inferBoolean: InferPropInfo = (item) => ({
  prop: item.prop,
  type: 'boolean',
}) 
const inferNumber: InferPropInfo = (item: VkfInputNumberSource) => {
  const info:NormalObject = {
    prop: item.prop,
    type: 'int',
  }
  if (item.precision) {
    info.precision = item.precision
  }
  return info
} 

// type templateTypes = FormItemRendererSource['templateType']

export const propInfoAction = {
  VkfSelect: inferString,
  VkfRadio: inferString,
  VkfCheckbox: inferString,
  VkfColorPicker: inferString,
  VkfInputNumber: inferNumber,
  VkfSwitch: inferBoolean,
  VkfUpload: inferString,
}
 