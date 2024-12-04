<script lang="ts" setup>
import { computed, ref } from 'vue'
import Form, { type FormItem } from './form.vue'
import { setData } from '@vunk/core'
type Row = {
  name: string
  certificates: {
    name: string
    value: string
  }[]
}
const data = ref<Row>({
  name: 'cx',
  certificates: [
    {
      name: '身份证',
      value: '123456',
    },
  ],
})
const formItems = computed(() => [
  {
    templateType: 'VkfInput',
    prop: 'name',
    label: '姓名',
  },
  {
    templateType: 'VkfInputCollection',
    prop: 'certificates',
    label: '证件',
    columns: [
      {
        templateType: 'VkfInput',
        prop: 'name',
        label: '证件名称',
      },
      {
        templateType: 'VkfInput',
        prop: 'value',
        label: '证件号码',
        
      },
    ],
  },
] satisfies FormItem<keyof Row>[])

</script>
<template>
  <Form
    :data="data"
    :form-items="formItems"
    @set-data="setData(data, $event)"
  ></Form>
</template>
