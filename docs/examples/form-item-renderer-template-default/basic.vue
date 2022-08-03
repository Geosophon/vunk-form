<script lang="ts" setup>
import { VkfFormItemRenderer } from '@vunk-form/components/form-item-renderer'
import { VkfFormItemRendererTemplateDefault } from '@vunk-form/components/form-item-renderer-template-default'
import { ElForm } from 'element-plus'
import type { FormItemRendererSource } from '@vunk/form'
const source: FormItemRendererSource[] = [
  {
    templateType: 'VkfInput',
    prop: 'name',
    label: '名称',
  },
  {
    templateType: 'VkfSelect',
    prop: 'sex',
    label: '性别',
    options: [
      {
        value: 1,
        label: '男',
      },
    ],
  },
]
</script>
<template>
<ElForm>
  <VkfFormItemRenderer :source="source">
    <VkfFormItemRendererTemplateDefault />
  </VkfFormItemRenderer>
</ElForm>

</template>