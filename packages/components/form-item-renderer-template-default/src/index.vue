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
import { VkfLinkInput } from '@vunk-form/components/link-input'
export default defineComponent({
  name: 'VkfFormItemRendererTemplateDefault',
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
    VkfLinkInput,
  },
  emits,
  props,
  setup () {
    return {
      pickObject,
      getValue,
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
    <template #default="{ data: sourceData, templateIf }">
      <VkfColorPicker 
        v-if="templateIf(data)"
        :modelValue="getValue(data, sourceData.prop)" 
        @update:modelValue="$emit('setData', {
          k: sourceData.prop,
          v: $event,
        })" 
        v-bind="sourceData"
      ></VkfColorPicker>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfUpload">
    <template #default="{ data: sourceData, templateIf }">
      <VkfUpload 
        v-if="templateIf(data)"
        :fileList="getValue(data, sourceData.prop)" 
        @update:fileList="$emit('setData', {
          k: sourceData.prop,
          v: $event,
        })" 
        v-bind="sourceData"
      ></VkfUpload>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfCheckbox">
    <template #default="{ data: sourceData, templateIf }">
      <VkfCheckbox 
        v-if="templateIf(data)"
        :modelValue="getValue(data, sourceData.prop)" 
        @update:modelValue="$emit('setData', {
          k: sourceData.prop,
          v: $event,
        })" 
        v-bind="sourceData"
      ></VkfCheckbox>
    </template>
  </VkfFormItemRendererTemplate>
  
  <VkfFormItemRendererTemplate type="VkfRadio">
    <template #default="{ data: sourceData, templateIf }">
      <VkfRadio 
        v-if="templateIf(data)"
        :modelValue="getValue(data, sourceData.prop)" 
        @update:modelValue="$emit('setData', {
          k: sourceData.prop,
          v: $event,
        })" 
        v-bind="sourceData"
      ></VkfRadio>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfInput">
    <template #default="{ data: sourceData, templateIf }">
      <VkfInput 
        v-if="templateIf(data)"
        :modelValue="getValue(data, sourceData.prop)" 
        @update:modelValue="$emit('setData', {
          k: sourceData.prop,
          v: $event,
        })" 
        v-bind="sourceData"
      ></VkfInput>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfSwitch">
    <template #default="{ data: sourceData, templateIf }">
      <VkfSwitch 
        v-if="templateIf(data)"
        :modelValue="getValue(data, sourceData.prop)" 
        @update:modelValue="$emit('setData', {
          k: sourceData.prop,
          v: $event,
        })" v-bind="sourceData"
      >
      </VkfSwitch>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfSelect">
    <template #default="{ data: sourceData, templateIf }">
      <VkfSelect 
      v-if="templateIf(data)"
      :modelValue="getValue(data, sourceData.prop)" 
      @update:modelValue="$emit('setData', {
        k: sourceData.prop,
        v: $event,
      })" v-bind="sourceData"></VkfSelect>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfDatePicker">
    <template #default="{ data: sourceData, templateIf }">
      <VkfDatePicker 
      v-if="templateIf(data)"
      :modelValue="getValue(data, sourceData.prop)" @update:modelValue="$emit('setData', {
        k: sourceData.prop,
        v: $event,
      })" v-bind="sourceData"></VkfDatePicker>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfInputNumber">
    <template #default="{ data: sourceData, templateIf }">
      <VkfInputNumber
        v-if="templateIf(data)"
        :modelValue="getValue(data, sourceData.prop)"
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
    <template #default="{ data: sourceData, templateIf }">
      <VkfCascader
        v-if="templateIf(data)"
        :modelValue="getValue(data, sourceData.prop)"
        @update:modelValue="$emit('setData', {
          k: sourceData.prop,
          v: $event,
        })"
        v-bind="sourceData"
       >
      </VkfCascader>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfLinkInput">
    <template #default="{ data: sourceData, templateIf }">
      <VkfLinkInput
        v-if="templateIf(data)"
        :modelValue="getValue(data, sourceData.prop)"
        @update:modelValue="$emit('setData', {
          k: sourceData.prop,
          v: $event,
        })"
         v-bind="sourceData"
      >
      </VkfLinkInput>
    </template>
  </VkfFormItemRendererTemplate>


  <VkfFormItemRendererTemplate type="Component">
    <template #default="{ data, raw, templateIf }">
      <Component 
        v-if="templateIf(data)"
        v-bind="pickObject(data, { excludes: ['is'] })" 
        :is="typeof data.is === 'function' ? data.is(raw) : data.is"
      ></Component>
    </template>
  </VkfFormItemRendererTemplate>
  

</template>
