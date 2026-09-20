<script lang="ts" setup>
import { ref } from 'vue'
import { setData } from '@vunk/core'
import Form, { type FormItem } from './form.vue'

const data = ref({
  file: [],
})

const formItems: FormItem[] = [
  {
    templateType: 'VkfUpload',
    prop: 'file',
    label: '附件',
    accept: '.png,.jpg',
  },
]
</script>

<template>
  <Form
    :data="data"
    :form-items="formItems"
    @set-data="setData(data, $event)"
  ></Form>
</template>