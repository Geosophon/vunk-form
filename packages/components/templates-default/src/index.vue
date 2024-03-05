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
    VkfCascader,
    VkfInputLink,
    VkfSlider,
  },
  emits,
  props,
  setup (props) {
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
        v-bind="sourceData" 
        v-if="templateIf(data)"
      >
      </VkfButton>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfColorPicker">
    <template #default="{ data: sourceData, templateIf, raw }">
      <VkfColorPicker 
        v-if="templateIf(data)"
        :modelValue="getFormDataValue(raw)" 
        @update:modelValue="$emit('setData', {
          k: sourceData.prop,
          v: $event,
        })" 
        v-bind="sourceData"
      ></VkfColorPicker>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfUpload">
    <template #default="{ data: sourceData, templateIf, raw }">
      <VkfUpload 
        v-if="templateIf(data)"
        :fileList="getFormDataValue(raw)" 
        @update:fileList="$emit('setData', {
          k: sourceData.prop,
          v: $event,
        })" 
        v-bind="sourceData"
      ></VkfUpload>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfCheckbox">
    <template #default="{ data: sourceData, templateIf, raw }">
      <VkfCheckbox 
        v-if="templateIf(data)"
        :modelValue="getFormDataValue(raw)" 
        @update:modelValue="$emit('setData', {
          k: sourceData.prop,
          v: $event,
        })" 
        v-bind="sourceData"
      ></VkfCheckbox>
    </template>
  </VkfFormItemRendererTemplate>
  
  <VkfFormItemRendererTemplate type="VkfRadio">
    <template #default="{ data: sourceData, templateIf, raw }">
      <VkfRadio 
        v-if="templateIf(data)"
        :modelValue="getFormDataValue(raw)" 
        @update:modelValue="$emit('setData', {
          k: sourceData.prop,
          v: $event,
        })" 
        v-bind="sourceData"
      ></VkfRadio>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfInput">
    <template #default="{ data: sourceData, templateIf, raw }">
      <VkfInput 
        v-if="templateIf(data)"
        :modelValue="getFormDataValue(raw)" 
        @update:modelValue="$emit('setData', {
          k: sourceData.prop,
          v: $event,
        })" 
        v-bind="sourceData"
      ></VkfInput>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfSwitch">
    <template #default="{ data: sourceData, templateIf, raw }">
      <VkfSwitch 
        v-if="templateIf(data)"
        :modelValue="getFormDataValue(raw)" 
        @update:modelValue="$emit('setData', {
          k: sourceData.prop,
          v: $event,
        })" v-bind="sourceData"
      >
      </VkfSwitch>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfSelect">
    <template #default="{ data: sourceData, templateIf, raw }">
      <VkfSelect 
      v-if="templateIf(data)"
      :modelValue="getFormDataValue(raw)" 
      @update:modelValue="$emit('setData', {
        k: sourceData.prop,
        v: $event,
      })" v-bind="sourceData"></VkfSelect>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfDatePicker">
    <template #default="{ data: sourceData, templateIf, raw }">
      <VkfDatePicker 
      v-if="templateIf(data)"
      :modelValue="getFormDataValue(raw)" 
      @update:modelValue="$emit('setData', {
        k: sourceData.prop,
        v: $event,
      })" v-bind="sourceData"></VkfDatePicker>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfInputNumber">
    <template #default="{ data: sourceData, templateIf, raw }">
      <VkfInputNumber
        v-if="templateIf(data)"
        :modelValue="getFormDataValue(raw)"
        @update:modelValue="$emit('setData', {
          k: sourceData.prop,
          v: $event,
        })"
        v-bind="sourceData"
       >
      </VkfInputNumber>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfCascader">
    <template #default="{ data: sourceData, templateIf, raw }">
      <VkfCascader
        v-if="templateIf(data)"
        :modelValue="getFormDataValue(raw)"
        @update:modelValue="$emit('setData', {
          k: sourceData.prop,
          v: $event,
        })"
        v-bind="sourceData"
       >
      </VkfCascader>
    </template>
  </VkfFormItemRendererTemplate>

  <!-- VkfInputLink -->
  <VkfFormItemRendererTemplate type="VkfInputLink">
    <template #default="{ data: sourceData, templateIf, raw }">
      <VkfInputLink
        v-if="templateIf(data)"
        :modelValue="getFormDataValue(raw)"
        @update:modelValue="$emit('setData', {
          k: sourceData.prop,
          v: $event,
        })"
         v-bind="sourceData"
      >
      </VkfInputLink>
    </template>
  </VkfFormItemRendererTemplate>

  <!-- VkfSlider -->
  <VkfFormItemRendererTemplate type="VkfSlider">
    <template #default="{ data: sourceData, templateIf, raw }">
      <VkfSlider
        v-if="templateIf(data)"
        :modelValue="getFormDataValue(raw)"
        @update:modelValue="$emit('setData', {
          k: sourceData.prop,
          v: $event,
        })"
         v-bind="sourceData"
      >
      </VkfSlider>
    </template>
  </VkfFormItemRendererTemplate>



  <VkfFormItemRendererTemplate type="Component">
    <template #default="{ data: props, raw, templateIf }">
      <Component 
        v-if="templateIf(data)"
        v-bind="pickObject(props, { excludes: ['is'] })" 
        :is="typeof raw.is === 'function' ? raw.is(raw) : raw.is"
      ></Component>
    </template>
  </VkfFormItemRendererTemplate>
  

</template>
