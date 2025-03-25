<script lang="ts" setup>
import { VkfInformationTag } from '@vunk-form/components/information-tag'
import { VkfInformationTemplatesDefault } from '@vunk-form/components/information-templates-default'
import { __VkfForm } from '@vunk/form'

const data = {
  name: 'vunk',
  age: 18,
  label: '标签',
}
const formItems: __VkfForm.FormItem[] = [
  {
    prop: 'name',
    label: '姓名',
    templateType: 'VkfInput',
  },
  {
    prop: 'age',
    label: '年龄',
    templateType: 'VkfInput',
  },
  {
    prop: 'label',
    label: '标签',
    templateType: 'VkfInput',
  },
]
</script>
<template>
  <VkfInformationTag
    :data="data"
    :form-items="formItems"
  >
    <VkfInformationTemplatesDefault />
  </VkfInformationTag>
</template>