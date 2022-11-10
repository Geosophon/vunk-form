<script lang="ts" setup>
import { VkfSwitch } from '@vunk-form/components/switch'
import { reactive, ref } from 'vue'
import { VkfRadio } from '@vunk-form/components/radio'
const value = ref()

const valueType = reactive({
  activeValue: 1 as unknown,
  inactiveValue: 0 as unknown,
})

const setValueType = (e: unknown) => {
  if (e === 'number') {
    valueType.activeValue = 1
    valueType.inactiveValue = 0
  } else if (e === 'string') {
    valueType.activeValue = 'on'
    valueType.inactiveValue = 'off'
  } else if (e === 'boolean') {
    valueType.activeValue = true
    valueType.inactiveValue = false
  }
}
</script>
<template>
  <p> value: {{ typeof value }} | {{ value }} </p>
  <VkfRadio 
    :label="'activeValue | inactiveValue :'"
    :modelValue="(typeof valueType.activeValue)"
    @update:modelValue="setValueType"
    :options="[
      {
        label: 'string',
        value: 'string'
      },
      {
        label: 'boolean',
        value: 'boolean'
      },
      {
        label: 'number',
        value: 'number'
      }
    ]"
  ></VkfRadio>
  <VkfSwitch
    v-model="value"
    :activeValue="valueType.activeValue"
    :inactiveValue="valueType.inactiveValue"
  ></VkfSwitch>
</template>