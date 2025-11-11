<script lang="tsx" setup>
import { VkfSelect } from '@vunk-form/components/select'
import { Media } from '@vunk/shared'
import { ref } from 'vue'
const multiple = ref(false)
const value = ref('')

const options = [
  {
    label: 'gggggggggggggggggg1',
    value: true,
    chilren: [
      {
        label: '子选项1',
        value: 'child1',
      },
      {
        label: '子选项2',
        value: 'child2',
      },
    ],
  },
  {
    label: 'gggggggggggggggggg2',
    value: false,
    chilren: [
      {
        label: '子选项3',
        value: 'child3',
      },
      {
        label: '子选项4',
        value: 'child4',
      },
    ],
  },
]

const footerRender = () => {
  return <div style="padding: 8px; text-align: center; color: #999;">
    这是自定义的底部内容
  </div>
}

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
    :popper-class="'select-demo-basic-popper'"
    option-children-prop="chilren"
    :slots="{
      option: optionRender,
      footer: footerRender
    }"
  >
  </VkfSelect>
</template>
<style>
.select-demo-basic-popper .el-select-dropdown__item{
  height: initial;
}
</style>