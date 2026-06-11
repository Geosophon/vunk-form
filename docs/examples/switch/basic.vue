<script lang="ts" setup>
import { VkfSwitch } from '@vunk-form/components/switch'
import { reactive, ref } from 'vue'
import { VkfRadio } from '@vunk-form/components/radio'
import { NormalObject } from '@vunk/core'
const value = ref()

const valueType = reactive<NormalObject>({
  activeValue: 1,
  inactiveValue: 0,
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
    :model-value="(typeof valueType.activeValue)"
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
    @update:model-value="setValueType"
  ></VkfRadio>
  <VkfSwitch
    v-model="value"
    :active-value="valueType.activeValue"
    :inactive-value="valueType.inactiveValue"
  ></VkfSwitch>
</template>