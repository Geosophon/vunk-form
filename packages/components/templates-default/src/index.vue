<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { VkfFormItemRendererTemplate } from '@vunk-form/components/form-item-renderer-template'
import { VkfInput } from '@vunk-form/components/input'
import { VkfSwitch } from '@vunk-form/components/switch'
import { VkfSelect } from '@vunk-form/components/select'
import { VkfDatePicker } from '@vunk-form/components/date-picker'
import { VkfTimePicker } from '@vunk-form/components/time-picker'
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
import { VkfInputTag } from '@vunk-form/components/input-tag'

export default defineComponent({
  name: 'VkfTemplatesDefault',
  components: {
    VkfFormItemRendererTemplate,
    VkfInput,
    VkfSwitch,
    VkfSelect,
    VkfDatePicker,
    VkfTimePicker,
    VkfInputNumber,
    VkfRadio,
    VkfCheckbox,
    VkfUpload,
    VkfColorPicker,
    VkfButton,
    VkfCascader: VkfCascader as never,
    VkfInputLink: VkfInputLink as never,
    VkfSlider,
    VkfInputTag,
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
        props, input, value
      }"
    >
      <VkfColorPicker 
        :model-value="value" 
        v-bind="props" 
        @update:model-value="input"
      ></VkfColorPicker>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfUpload">
    <template #default="{ props, value, input }">
      <VkfUpload 
        :file-list="value" 
        v-bind="props" 
        @update:file-list="input"
      ></VkfUpload>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfCheckbox">
    <template #default="{ props, value, input }">
      <VkfCheckbox 
        
        :model-value="value" 
        v-bind="props" 
        @update:model-value="input"
      ></VkfCheckbox>
    </template>
  </VkfFormItemRendererTemplate>
  
  <VkfFormItemRendererTemplate type="VkfRadio">
    <template #default="{ props, value, input }">
      <VkfRadio 
        
        :model-value="value" 
        v-bind="props" 
        @update:model-value="input"
      ></VkfRadio>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfInput">
    <template
      #default="{ 
        props, value, input
      }"
    >
      <VkfInput 
        :model-value="value"
        v-bind="props"
        @update:model-value="input"
      ></VkfInput>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfSwitch">
    <template #default="{ props, value, input }">
      <VkfSwitch 
        
        :model-value="value" 
        v-bind="props" 
        @update:model-value="input"
      >
      </VkfSwitch>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfSelect">
    <template #default="{ props, value, input }">
      <VkfSelect 
        
        :model-value="value" 
        v-bind="props" 
        @update:model-value="input"
      ></VkfSelect>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfDatePicker">
    <template #default="{ props, value, input }">
      <VkfDatePicker 
        :model-value="value" 
        v-bind="props" 
        @update:model-value="input"
      ></VkfDatePicker>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfTimePicker">
    <template #default="{ props, value, input }">
      <VkfTimePicker 
        :model-value="value" 
        v-bind="props" 
        @update:model-value="input"
      ></VkfTimePicker>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfInputNumber">
    <template #default="{ props, value, input }">
      <VkfInputNumber
        
        :model-value="value"
        v-bind="props"
        @update:model-value="input"
      >
      </VkfInputNumber>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfCascader">
    <template #default="{ props, value, input }">
      <VkfCascader
        :model-value="value"
        v-bind="props"
        @update:model-value="input"
      >
      </VkfCascader>
    </template>
  </VkfFormItemRendererTemplate>


  <VkfFormItemRendererTemplate type="VkfSlider">
    <template #default="{ props, value, input }">
      <VkfSlider
        :model-value="value"
        v-bind="props"
        @update:model-value="input"
      >
      </VkfSlider>
    </template>
  </VkfFormItemRendererTemplate>


  <VkfFormItemRendererTemplate type="VkfInputTag">
    <template #default="{ props, value, input }">
      <VkfInputTag
        :model-value="value"
        v-bind="props"
        @update:model-value="input"
      >
      </VkfInputTag>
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
