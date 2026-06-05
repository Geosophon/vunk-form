<script lang="ts" setup>
import { VkfCascader } from '@vunk-form/components/cascader'
import { VkfForm } from '@vunk-form/components/form'
import { ref } from 'vue'

const options = [
  {
    value: 'guide',
    label: 'Guide',
    children: [
      {
        value: 'disciplines',
        label: 'Disciplines',
        children: [
          { value: 'consistency', label: 'Consistency' },
          { value: 'feedback', label: 'Feedback' },
        ],
      },
      {
        value: 'navigation',
        label: 'Navigation',
        children: [
          { value: 'side nav', label: 'Side Navigation' },
          { value: 'top nav', label: 'Top Navigation' },
        ],
      },
    ],
  },
  {
    value: 'component',
    label: 'Component',
    children: [
      { value: 'basic', label: 'Basic' },
      { value: 'form', label: 'Form' },
      { value: 'data', label: 'Data' },
    ],
  },
  {
    value: 'resource',
    label: 'Resource',
    children: [
      { value: 'axure', label: 'Axure' },
      { value: 'sketch', label: 'Sketch' },
      { value: 'docs', label: 'Docs' },
    ],
  },
]

const value = ref<string[]>([])
const valueMultiple = ref<string[][]>([])
const valueFilterable = ref<string[]>([])
const valueCheckStrictly = ref<string[]>([])
</script>
<template>
  <h4>LTR（对照组）</h4>

  <p>基础</p>
  <VkfCascader
    v-model="value"
    :options="options"
  />

  <p>多选 (multiple)</p>
  <VkfCascader
    v-model="valueMultiple"
    :options="options"
    :props="{ multiple: true }"
  />

  <p>可搜索 (filterable)</p>
  <VkfCascader
    v-model="valueFilterable"
    :options="options"
    filterable
  />

  <p>checkStrictly（每级独立选择）</p>
  <VkfCascader
    v-model="valueCheckStrictly"
    :options="options"
    :props="{ checkStrictly: true }"
  />

  <h4>RTL</h4>
  <VkfForm dir="rtl">
    <p>基础</p>
    <VkfCascader
      v-model="value"
      :options="options"
    />

    <p>多选 (multiple)</p>
    <VkfCascader
      v-model="valueMultiple"
      :options="options"
      :props="{ multiple: true }"
    />

    <p>可搜索 (filterable)</p>
    <VkfCascader
      v-model="valueFilterable"
      :options="options"
      filterable
    />

    <p>checkStrictly（每级独立选择）</p>
    <VkfCascader
      v-model="valueCheckStrictly"
      :options="options"
      :props="{ checkStrictly: true }"
    />
  </VkfForm>
</template>
