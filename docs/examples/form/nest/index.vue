<script lang="tsx" setup>
import { computed, ref } from 'vue'
import { VkfForm, __VkfForm } from '@vunk-form/components/form'
import { NormalObject, setData } from '@vunk/core'
import SelectTables from './select-tables.vue'
const data = ref({} as NormalObject)

const formItems = computed(() => [
  {
    templateType: 'Component',
    is: () => <SelectTables
      
    ></SelectTables>,
  },
  {
    templateType: 'VkfInput',
    label: '名称',
    prop: 'username',
  },
  {
    templateType: 'VkfInput',
    label: '密码',
    prop: 'password',
  },
] as __VkfForm.FormItem[])
</script>
<template>
  <VkfForm
    :form-items="formItems"
    :data="data"
    @set-data="setData(data, $event)"
  ></VkfForm>
</template>
