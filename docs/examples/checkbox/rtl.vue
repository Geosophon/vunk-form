<script lang="ts" setup>
import { VkfCheckbox } from '@vunk-form/components/checkbox'
import { VkfForm } from '@vunk-form/components/form'
import { VueComponentPropsType } from '@vunk/core'
import { ref } from 'vue'

const dataLtr = ref<string[]>(['1'])
const dataRtl = ref<string[]>(['1'])
const dataLtrReadonly = ref<string[]>(['1', '2'])
const dataRtlReadonly = ref<string[]>(['1', '2'])

const baseOptions: VueComponentPropsType<typeof VkfCheckbox>['options'] = [
  { value: '1', label: '选项一' },
  { value: '2', label: '选项二' },
  { value: '3', label: '选项三', disabled: true },
]

const borderedOptions: VueComponentPropsType<typeof VkfCheckbox>['options'] = [
  { value: '1', label: '选项一', border: true },
  { value: '2', label: '选项二', border: true },
  { value: '3', label: '选项三', border: true, disabled: true },
]

const buttonOptions: VueComponentPropsType<typeof VkfCheckbox>['options'] = [
  { value: '1', label: '选项一' },
  { value: '2', label: '选项二' },
  { value: '3', label: '选项三', disabled: true },
]
</script>
<template>
  <h4>LTR（对照组）</h4>
  <p>value: {{ dataLtr }}</p>
  <VkfCheckbox
    v-model="dataLtr"
    :options="baseOptions"
  />
  <br />
  <VkfCheckbox
    v-model="dataLtr"
    :options="borderedOptions"
  />
  <br />
  <p>button type</p>
  <VkfCheckbox
    v-model="dataLtr"
    :options="buttonOptions"
    type="button"
  />
  <br />
  <p>readonly</p>
  <VkfCheckbox
    v-model="dataLtrReadonly"
    :options="baseOptions"
    readonly
  />
  <br />
  <VkfCheckbox
    v-model="dataLtrReadonly"
    :options="buttonOptions"
    type="button"
    readonly
  />

  <h4>RTL</h4>
  <VkfForm dir="rtl">
    <p>value: {{ dataRtl }}</p>
    <VkfCheckbox
      v-model="dataRtl"
      :options="baseOptions"
    />
    <br />
    <VkfCheckbox
      v-model="dataRtl"
      :options="borderedOptions"
    />
    <br />
    <p>button type</p>
    <VkfCheckbox
      v-model="dataRtl"
      :options="buttonOptions"
      type="button"
    />
    <br />
    <p>readonly</p>
    <VkfCheckbox
      v-model="dataRtlReadonly"
      :options="baseOptions"
      readonly
    />
    <br />
    <VkfCheckbox
      v-model="dataRtlReadonly"
      :options="buttonOptions"
      type="button"
      readonly
    />
  </VkfForm>
</template>
