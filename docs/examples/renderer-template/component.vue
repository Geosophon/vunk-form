<script lang="tsx" setup>
import { VkfForm, __VkfForm } from '@vunk-form/components/form'

const formItems: __VkfForm.FormItem[] = [
  {
    templateType: 'VkfInput',
    prop: 'name',
  },
  {
    templateType: 'Component',
    is: () => <div>custom test</div>,
  },
]

</script>
<template>
  <VkfForm
    :form-items="formItems"
  ></VkfForm>
</template>
