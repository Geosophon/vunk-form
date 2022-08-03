<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { VkfFormItemRendererTemplate } from '@vunk-form/components/form-item-renderer-template'
import { VkfInput } from '@vunk-form/components/input'
import { VkfSwitch } from '@vunk-form/components/switch'
import { VkfSelect } from '@vunk-form/components/select'
import { VkfDatePicker } from '@vunk-form/components/date-picker'
import { getValue } from '@vunk/core/shared/helper'
import { pinkObject } from '@vunk/core/shared/utils-object'
import { VkfInputNumber } from '@vunk-form/components/input-number'
export default defineComponent({
  name: 'VkfFormItemRendererTemplateDefault',
  components: {
    VkfFormItemRendererTemplate,
    VkfInput,
    VkfSwitch,
    VkfSelect,
    VkfDatePicker,
    VkfInputNumber,
  },
  emits,
  props,
  setup () {
    return {
      pinkObject,
      getValue,
    }
  },
})
</script>
<template>
  <VkfFormItemRendererTemplate type="VkfInput">
    <template #default="{ data: sourceData }">
      <VkfInput 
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
    <template #default="{ data: sourceData }">
      <VkfSwitch :modelValue="getValue(data, sourceData.prop)" @update:modelValue="$emit('setData', {
        k: sourceData.prop,
        v: $event,
      })" v-bind="sourceData"></VkfSwitch>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfSelect">
    <template #default="{ data: sourceData }">
      <VkfSelect :modelValue="getValue(data, sourceData.prop)" @update:modelValue="$emit('setData', {
        k: sourceData.prop,
        v: $event,
      })" v-bind="sourceData"></VkfSelect>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfDatePicker">
    <template #default="{ data: sourceData }">
      <VkfDatePicker :modelValue="getValue(data, sourceData.prop)" @update:modelValue="$emit('setData', {
        k: sourceData.prop,
        v: $event,
      })" v-bind="sourceData"></VkfDatePicker>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate type="VkfInputNumber">
    <template #default="{ data: sourceData }">
      <VkfInputNumber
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

  <VkfFormItemRendererTemplate type="Component">
    <template #default="{ data, raw }">
      <Component 
        v-bind="pinkObject(data, { excludes: ['is'] })" 
        :is="typeof data.is === 'function' ? data.is(raw) : data.is"
      ></Component>
    </template>
  </VkfFormItemRendererTemplate>

</template>
