<script lang="ts" setup>
import { VkfSwitch } from '@vunk-form/components/switch'
import { VkfForm } from '@vunk-form/components/form'
import { ref } from 'vue'

const value1 = ref(true)
const value2 = ref(false)
const value3 = ref(true)
const value4 = ref(false)
</script>
<template>
  <h4>LTR（对照组）</h4>

  <p>基础</p>
  <VkfSwitch v-model="value1" />
  <VkfSwitch v-model="value2" />

  <p>带文字 (inline-prompt)</p>
  <VkfSwitch v-model="value1" inline-prompt active-text="是" inactive-text="否" />
  <VkfSwitch v-model="value2" inline-prompt active-text="是" inactive-text="否" />

  <p>带文字（active-text / inactive-text）</p>
  <VkfSwitch v-model="value1" active-text="ON" inactive-text="OFF" />
  <VkfSwitch v-model="value2" active-text="ON" inactive-text="OFF" />

  <p>size 变体</p>
  <VkfSwitch v-model="value1" size="large" />
  <VkfSwitch v-model="value1" />
  <VkfSwitch v-model="value1" size="small" />

  <h4>RTL</h4>
  <VkfForm dir="rtl">
    <p>基础</p>
    <VkfSwitch v-model="value3" />
    <VkfSwitch v-model="value4" />

    <p>带文字 (inline-prompt)</p>
    <VkfSwitch v-model="value3" inline-prompt active-text="是" inactive-text="否" />
    <VkfSwitch v-model="value4" inline-prompt active-text="是" inactive-text="否" />

    <p>带文字（active-text / inactive-text）</p>
    <VkfSwitch
      v-model="value3" active-text="ON" inactive-text="OFF"
    />
    <VkfSwitch v-model="value4" active-text="ON" inactive-text="OFF" />

    <p>size 变体</p>
    <VkfSwitch v-model="value3" size="large" />
    <VkfSwitch v-model="value3" />
    <VkfSwitch v-model="value3" size="small" />
  </VkfForm>
</template>
