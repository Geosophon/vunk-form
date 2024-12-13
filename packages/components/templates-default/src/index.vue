<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { VkfFormItemRendererTemplate } from '@vunk-form/components/form-item-renderer-template'
import { VkfInput } from '@vunk-form/components/input'
import { VkfSwitch } from '@vunk-form/components/switch'
import { VkfSelect } from '@vunk-form/components/select'
import { VkfDatePicker } from '@vunk-form/components/date-picker'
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
  setup () {
    return {
      pickObject,
    }
  },
})
</script>
<template>
  <VkfFormItemRendererTemplate type="VkfButton">
    <template #default="{ props }">
      <VkfButton 
        v-bind="props"
      >
      </VkfButton>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfColorPicker">
    <template
      #default="{ 
        props, emitSetData, modelValue
      }"
    >
      <VkfColorPicker 
        :model-value="modelValue" 
        v-bind="props" 
        @update:model-value="emitSetData({
          k: props.prop,
          v: $event,
        })"
      ></VkfColorPicker>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfUpload">
    <template #default="{ props, modelValue, emitSetData }">
      <VkfUpload 
        :file-list="modelValue" 
        v-bind="props" 
        @update:file-list="emitSetData({
          k: props.prop,
          v: $event,
        })"
      ></VkfUpload>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfCheckbox">
    <template #default="{ props, modelValue, emitSetData }">
      <VkfCheckbox 
        
        :model-value="modelValue" 
        v-bind="props" 
        @update:model-value="emitSetData({
          k: props.prop,
          v: $event,
        })"
      ></VkfCheckbox>
    </template>
  </VkfFormItemRendererTemplate>
  
  <VkfFormItemRendererTemplate type="VkfRadio">
    <template #default="{ props, modelValue, emitSetData }">
      <VkfRadio 
        
        :model-value="modelValue" 
        v-bind="props" 
        @update:model-value="emitSetData({
          k: props.prop,
          v: $event,
        })"
      ></VkfRadio>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfInput">
    <template
      #default="{ 
        props, emitSetData, modelValue
      }"
    >
      <VkfInput 
        :model-value="modelValue" 
        v-bind="props" 
        @update:model-value="emitSetData({
          k: props.prop,
          v: $event,
        })"
      ></VkfInput>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfSwitch">
    <template #default="{ props, modelValue, emitSetData }">
      <VkfSwitch 
        
        :model-value="modelValue" 
        v-bind="props" @update:model-value="emitSetData({
          k: props.prop,
          v: $event,
        })"
      >
      </VkfSwitch>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfSelect">
    <template #default="{ props, modelValue, emitSetData }">
      <VkfSelect 
        
        :model-value="modelValue" 
        v-bind="props" @update:model-value="emitSetData({
          k: props.prop,
          v: $event,
        })"
      ></VkfSelect>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfDatePicker">
    <template #default="{ props, modelValue, emitSetData }">
      <VkfDatePicker 
        
        :model-value="modelValue" 
        v-bind="props" @update:model-value="emitSetData({
          k: props.prop,
          v: $event,
        })"
      ></VkfDatePicker>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfInputNumber">
    <template #default="{ props, modelValue, emitSetData }">
      <VkfInputNumber
        
        :model-value="modelValue"
        v-bind="props"
        @update:model-value="emitSetData({
          k: props.prop,
          v: $event,
        })"
      >
      </VkfInputNumber>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfCascader">
    <template #default="{ props, modelValue, emitSetData }">
      <VkfCascader
        :model-value="modelValue"
        v-bind="props"
        @update:model-value="emitSetData({
          k: props.prop,
          v: $event,
        })"
      >
      </VkfCascader>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfInputLink">
    <template #default="{ props, modelValue, emitSetData }">
      <VkfInputLink
        
        :model-value="modelValue"
        v-bind="props"
        @update:model-value="emitSetData({
          k: props.prop,
          v: $event,
        })"
      >
      </VkfInputLink>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfSlider">
    <template #default="{ props, modelValue, emitSetData }">
      <VkfSlider
        :model-value="modelValue"
        v-bind="props"
        @update:model-value="emitSetData({
          k: props.prop,
          v: $event,
        })"
      >
      </VkfSlider>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="Component">
    <template #default="{ data: props, raw }">
      <Component 
        v-bind="pickObject(props, { excludes: ['is'] })"
        :is="typeof raw.is === 'function' 
          ? raw.is(raw) 
          : raw.is" 
      ></Component>
    </template>
  </VkfFormItemRendererTemplate>
</template>
