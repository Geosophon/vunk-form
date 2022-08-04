<script lang="ts" setup>
import { VkfForm } from '@vunk-form/components/form'
import SelectGroup from './select-group.vue'
import type { FormItemRendererSource } from '@vunk/form'
import { SelectGroupSource } from './types'
import { setData } from '@vunk/core/shared/helper'
import { ref } from 'vue'
import { VkfFormItemRendererTemplate } from '@vunk-form/components/form-item-renderer-template'
type RendererSource = FormItemRendererSource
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
  <VkfForm :data="formData" :formItems="formItems" @setData="setData(formData, $event)">

    <template #rendererTemplate>
      <VkfFormItemRendererTemplate :type="'SelectGroup'">
        <template #default="{data}">
         <SelectGroup 
            v-bind="data"
            :data="formData"
            @setData="setData(formData, $event)"
         ></SelectGroup>
        </template>
      </VkfFormItemRendererTemplate>
      
    </template>
  </VkfForm>
</template>
