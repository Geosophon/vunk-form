<script lang="ts" setup>
import { VkfTimePicker } from '@vunk-form/components/time-picker'
import { VkfForm } from '@vunk-form/components/form'
import { ref } from 'vue'

const value = ref('')
const rangeValue = ref<string[]>([])

const log = (v: any) => {
  console.log(v)
}
</script>
<template>
  <h4>LTR（对照组）</h4>

  <p>基础</p>
  <VkfTimePicker
    v-model="value"
    @update:modelValue="log"
    :valueFormat="'HH:mm:ss'"
  />

  <p>时间范围 (timerange)</p>
  <VkfTimePicker
    v-model="rangeValue"
    is-range
    @update:modelValue="log"
    :valueFormat="'HH:mm:ss'"
  />

  <h4>RTL</h4>
  <VkfForm dir="rtl">
    <p>基础</p>
    <VkfTimePicker
      v-model="value"
      @update:modelValue="log"
      :valueFormat="'HH:mm:ss'"
    />

    <p>时间范围 (timerange)</p>
    <VkfTimePicker
      v-model="rangeValue"
      is-range
      @update:modelValue="log"
      :valueFormat="'HH:mm:ss'"
    />
  </VkfForm>
</template>
