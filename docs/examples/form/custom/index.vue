<script lang="ts" setup>
import { VkfForm } from '@vunk-form/components/form'
import SelectGroup from './select-group.vue'
import { __VkfTemplatesDefault } from '@vunk-form/components/templates-default'
import { SelectGroupSource } from './types'
import { setData } from '@vunk/core/shared/helper'
import { ref } from 'vue'
import { VkfFormItemRendererTemplate } from '@vunk-form/components/form-item-renderer-template'
type RendererSource = __VkfTemplatesDefault.Source
| SelectGroupSource
const formItems: RendererSource[] = [
  {
    templateType: 'SelectGroup',
    prop1: 'lTag',
    prop2: 'sTag',
    options: [
      {
        label: '1',
        value: 1,
        children: [
          {
            label: '1a',
            value: '1a',
          },
          {
            label: '1b',
            value: '1b',
          },
        ],
      },

      {
        label: '2',
        value: 2,
        children: [
          {
            label: '2a',
            value: '2a',
          },
          {
            label: '2b',
            value: '2b',
          },
        ],
      },
      
    ],
  },
]
const formData = ref({})
</script>
<template>
  {{ formData }}
  <VkfForm 
    :data="formData" 
    :form-items="formItems" 
    @set-data="setData(formData, $event)"
  >
    <template #rendererTemplate>
      <VkfFormItemRendererTemplate :type="'SelectGroup'">
        <template #default="{ props }">
          <SelectGroup 
            v-bind="props"
          ></SelectGroup>
        </template>
      </VkfFormItemRendererTemplate>
    </template>
  </VkfForm>
</template>
