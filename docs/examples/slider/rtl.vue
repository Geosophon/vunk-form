<script lang="ts" setup>
import { VkfSlider } from '@vunk-form/components/slider'
import { VkfForm } from '@vunk-form/components/form'
import { ref } from 'vue'

const value = ref(50)
const rangeValue = ref([20, 80])
const inputValue = ref(30)
</script>
<template>
  <h4>LTR（对照组）</h4>

  <p>基础</p>
  <VkfSlider v-model="value" />

  <p>范围选择</p>
  <VkfSlider v-model="rangeValue" range />

  <p>带输入框</p>
  <VkfSlider v-model="inputValue" show-input />

  <h4>RTL</h4>
  <VkfForm dir="rtl">
    <p>基础</p>
    <VkfSlider v-model="value" />

    <p>范围选择</p>
    <VkfSlider v-model="rangeValue" range />

    <p>带输入框</p>
    <VkfSlider v-model="inputValue" show-input />
  </VkfForm>
</template>
