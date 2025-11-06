<script lang="tsx" setup>
import { VkfSelect } from '@vunk-form/components/select'
import { Media } from '@vunk/shared'
import { ref } from 'vue'
const multiple = ref(false)
const value = ref('')
// const options = [
//   {
//     value: '1',
//   },
//   {
//     value: '2',
//   },
// ]

const options = [
  {
    label: '是',
    value: true,
  },
  {
    label: '否',
    value: false,
  },
]

const optionRender = (option: Media) => {
  return <div>
    <dt>{option.label}</dt>
    <dd>
      <el-text type={'info'}>
        {option.value + ''}
      </el-text>
    </dd>
  </div>
}
</script>
<template>
  <ElButton @click="multiple = !multiple">
    multiple is {{ multiple }}
  </ElButton>
  <p> value: {{ typeof value }} | {{ value }}</p> 
  <VkfSelect 
    v-model="value"
    :options="options"
    :multiple="multiple"
    class="select-demo-basic"
    :slots="{
      option: optionRender
    }"
    :popper-class="'select-demo-basic-popper'"
  >
  </VkfSelect>
</template>
<style>
.select-demo-basic-popper .el-select-dropdown__item{
  height: initial;
}
</style>