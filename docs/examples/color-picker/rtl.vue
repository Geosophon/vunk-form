<script lang="ts" setup>
import { VkfColorPicker } from '@vunk-form/components/color-picker'
import { VkfForm } from '@vunk-form/components/form'
import { ref } from 'vue'

const data = ref('#409EFF')
const dataAlpha = ref('#FF0000FF')
const dataPredefine = ref('#67C23A')

const predefine = [
  '#ff4500',
  '#ff8c00',
  '#ffd700',
  '#90ee90',
  '#00ced1',
  '#1e90ff',
  '#c71585',
  '#ff4500',
  '#ff8c00',
  '#ffd700',
  '#90ee90',
  '#00ced1',
  '#1e90ff',
  '#c71585',
]
</script>
<template>
  <h4>LTR（对照组）</h4>

  <p>基础</p>
  <VkfColorPicker v-model="data" />

  <p>带 alpha</p>
  <VkfColorPicker v-model="dataAlpha" show-alpha />

  <p>预定义颜色</p>
  <VkfColorPicker v-model="dataPredefine" :predefine="predefine" />

  <h4>RTL</h4>
  <VkfForm dir="rtl">
    <p>基础</p>
    <VkfColorPicker v-model="data" />

    <p>带 alpha</p>
    <VkfColorPicker v-model="dataAlpha" show-alpha />

    <p>预定义颜色</p>
    <VkfColorPicker v-model="dataPredefine" :predefine="predefine" />
  </VkfForm>
</template>
