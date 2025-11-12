<script lang="tsx" setup>
import { VkfRadio } from '@vunk-form/components/radio'
import { NormalObject, VueComponentPropsType } from '@vunk/core'
import size from 'esri/smartMapping/renderers/size'
import { ref } from 'vue'

const data = ref('')
const options: VueComponentPropsType<typeof VkfRadio>['options'] = [
  {
    value: '1',
    border: true,
  },
  {
    value: '2',
    border: true,
  },
]
const optionRender = (item: NormalObject) => {
  return (
    <div style="color: teal; font-weight: bold; width: 200px;" >
      Custom Option: {item.label ?? item.value}
    </div>
  )
}
</script>
<template>
  <p>value: {{ typeof data }} | {{ data }}</p>
  <VkfRadio
    v-model="data"
    :options="options"
    :type="'card'"
    :slots="{
      option: optionRender
    }"
    :size="'large'"
  ></VkfRadio>

  <VkfRadio
    v-model="data"
    :options="options"
    :slots="{
      option: optionRender
    }"
    :size="'large'"
  ></VkfRadio>
</template>

