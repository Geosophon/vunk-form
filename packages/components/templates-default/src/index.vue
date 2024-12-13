<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { VkfFormItemRendererTemplate } from '@vunk-form/components/form-item-renderer-template'
import { VkfInput } from '@vunk-form/components/input'
import { VkfSwitch } from '@vunk-form/components/switch'
import { VkfSelect } from '@vunk-form/components/select'
import { VkfDatePicker } from '@vunk-form/components/date-picker'
import { getValue } from '@vunk/core/shared/helper'
import { pickObject } from '@vunk/core/shared/utils-object'
import { VkfInputNumber } from '@vunk-form/components/input-number'
import { VkfRadio } from '@vunk-form/components/radio'
import { VkfCheckbox } from '@vunk-form/components/checkbox'
import { VkfUpload } from '@vunk-form/components/upload'
import { VkfColorPicker } from '@vunk-form/components/color-picker'
import { VkfButton } from '@vunk-form/components/button'
import { VkfCascader } from '@vunk-form/components/cascader'
import { VkfInputLink } from '@vunk-form/components/input-link'
import { VkfSlider } from '@vunk-form/components/slider'
import { CoreSource } from './types'
import { useRendererData } from '@vunk-form/composables'

export default defineComponent({
  name: 'VkfTemplatesDefault',
  components: {
    VkfFormItemRendererTemplate,
    VkfInput,
    VkfSwitch,
    VkfSelect,
    VkfDatePicker,
    VkfInputNumber,
    VkfRadio,
    VkfCheckbox,
    VkfUpload,
    VkfColorPicker,
    VkfButton,
    VkfCascader: VkfCascader as never,
    VkfInputLink: VkfInputLink as never,
    VkfSlider,
  },
  props,
  emits,
  setup (props) {

    const { data: rendererData } = useRendererData()
    
    const getFormDataValue = (raw: CoreSource) => {
      const prop = raw.prop as string
      const intoUndefined = props.createIntoUndefined({
        raw,
        data: props.data,
      })

      return getValue(props.data, prop, intoUndefined, true)
    }
    

    return {
      pickObject,
      getFormDataValue,
    }
  },
})
</script>
<template>
  <VkfFormItemRendererTemplate type="VkfButton">
    <template #default="{ data: sourceData, templateIf }">
      <VkfButton 
        v-if="templateIf(data)" 
        v-bind="sourceData"
      >
      </VkfButton>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfColorPicker">
    <template
      #default="{ 
        props, templateIf, raw, emitSetData 
      }"
    >
      <VkfColorPicker 
        v-if="templateIf(data)"
        :model-value="getFormDataValue(raw)" 
        v-bind="props" 
        @update:model-value="emitSetData({
          k: props.prop,
          v: $event,
        })"
      ></VkfColorPicker>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfUpload">
    <template #default="{ data: sourceData, templateIf, raw }">
      <VkfUpload 
        v-if="templateIf(data)"
        :file-list="getFormDataValue(raw)" 
        v-bind="sourceData" 
        @update:file-list="$emit('setData', {
          k: sourceData.prop,
          v: $event,
        })"
      ></VkfUpload>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfCheckbox">
    <template #default="{ data: sourceData, templateIf, raw }">
      <VkfCheckbox 
        v-if="templateIf(data)"
        :model-value="getFormDataValue(raw)" 
        v-bind="sourceData" 
        @update:model-value="$emit('setData', {
          k: sourceData.prop,
          v: $event,
        })"
      ></VkfCheckbox>
    </template>
  </VkfFormItemRendererTemplate>
  
  <VkfFormItemRendererTemplate type="VkfRadio">
    <template #default="{ data: sourceData, templateIf, raw }">
      <VkfRadio 
        v-if="templateIf(data)"
        :model-value="getFormDataValue(raw)" 
        v-bind="sourceData" 
        @update:model-value="$emit('setData', {
          k: sourceData.prop,
          v: $event,
        })"
      ></VkfRadio>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfInput">
    <template
      #default="{ 
        props, raw, emitSetData 
      }"
    >
      <VkfInput 
        :model-value="getFormDataValue(raw)" 
        v-bind="props" 
        @update:model-value="emitSetData({
          k: props.prop,
          v: $event,
        })"
      ></VkfInput>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfSwitch">
    <template #default="{ data: sourceData, templateIf, raw }">
      <VkfSwitch 
        v-if="templateIf(data)"
        :model-value="getFormDataValue(raw)" 
        v-bind="sourceData" @update:model-value="$emit('setData', {
          k: sourceData.prop,
          v: $event,
        })"
      >
      </VkfSwitch>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfSelect">
    <template #default="{ data: sourceData, templateIf, raw }">
      <VkfSelect 
        v-if="templateIf(data)"
        :model-value="getFormDataValue(raw)" 
        v-bind="sourceData" @update:model-value="$emit('setData', {
          k: sourceData.prop,
          v: $event,
        })"
      ></VkfSelect>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfDatePicker">
    <template #default="{ data: sourceData, templateIf, raw }">
      <VkfDatePicker 
        v-if="templateIf(data)"
        :model-value="getFormDataValue(raw)" 
        v-bind="sourceData" @update:model-value="$emit('setData', {
          k: sourceData.prop,
          v: $event,
        })"
      ></VkfDatePicker>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfInputNumber">
    <template #default="{ data: sourceData, templateIf, raw }">
      <VkfInputNumber
        v-if="templateIf(data)"
        :model-value="getFormDataValue(raw)"
        v-bind="sourceData"
        @update:model-value="$emit('setData', {
          k: sourceData.prop,
          v: $event,
        })"
      >
      </VkfInputNumber>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfCascader">
    <template #default="{ data: sourceData, templateIf, raw }">
      <VkfCascader
        v-if="templateIf(data)"
        :model-value="getFormDataValue(raw)"
        v-bind="sourceData"
        @update:model-value="$emit('setData', {
          k: sourceData.prop,
          v: $event,
        })"
      >
      </VkfCascader>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfInputLink">
    <template #default="{ data: sourceData, templateIf, raw }">
      <VkfInputLink
        v-if="templateIf(data)"
        :model-value="getFormDataValue(raw)"
        v-bind="sourceData"
        @update:model-value="$emit('setData', {
          k: sourceData.prop,
          v: $event,
        })"
      >
      </VkfInputLink>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfSlider">
    <template #default="{ data: sourceData, templateIf, raw }">
      <VkfSlider
        v-if="templateIf(data)"
        :model-value="getFormDataValue(raw)"
        v-bind="sourceData"
        @update:model-value="$emit('setData', {
          k: sourceData.prop,
          v: $event,
        })"
      >
      </VkfSlider>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="Component">
    <template #default="{ data: props, raw, templateIf }">
      <Component 
        v-bind="pickObject(props, { excludes: ['is'] })"
        :is="typeof raw.is === 'function' ? raw.is(raw) : raw.is" 
        v-if="templateIf(data)"
      ></Component>
    </template>
  </VkfFormItemRendererTemplate>
</template>
