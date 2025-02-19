<script lang="ts" setup>
import { VkfTagInformation } from '@vunk-form/components/tag-information'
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
  <VkfTagInformation
    :data="data"
    :form-items="formItems"
  >
    <VkfInformationTemplatesDefault />
  </VkfTagInformation>
</template>