<script lang="ts" setup>
import { VkfFirtEp } from '@vunk-form/components/firt-ep'
import { VkfForm } from '@vunk-form/components/form'
import { FormItemRendererSource, EpSouce } from '@vunk-form/shared'
const formItems: (FormItemRendererSource|EpSouce)[] = [
  {
    templateType: 'VkfInput',
    label: 'Name',
    prop: 'name',
  },
  {
    templateType: 'ElLink',
    label: 'Link',
    type: 'primary',
    href: 'https://element.eleme.io/#/',
    target: '_blank',
    class: 'mb-l',
  },
]
</script>
<template>
  <VkfForm :formItems="formItems">
    <template #rendererTemplate>
      <VkfFirtEp />
    </template>

  </VkfForm>
</template>