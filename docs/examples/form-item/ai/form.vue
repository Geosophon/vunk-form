<script lang="ts" setup>
import { ref } from 'vue'
import { setData } from '@vunk/core'
import { VkfForm, __VkfForm } from '@vunk-form/components/form'

const data = ref<Record<string, any>>({})

type FormItem = __VkfForm.FormItem<'companyName'>

const formItems: FormItem[] = [
  {
    prop: 'companyName',
    label: '企业名称',
    templateType: 'VkfInput',
    ai: { enable: true },
  },
]
</script>

<template>
  <VkfForm
    :data="data"
    :form-items="formItems"
    @set-data="setData(data, $event)"
  />
</template>