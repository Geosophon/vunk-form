<script lang="ts" setup>
import { ref } from 'vue'
import { VkfForm, __VkfForm } from '@vunk-form/components/form'
import { setData } from '@vunk/core/shared/helper'

interface FormData {
  username: string
  password: string
}

const formData = ref({} as FormData)
const formItems = ref<__VkfForm.FormItem<keyof FormData>[]>([
  {
    prop: 'username',
    templateType: 'VkfInput',
    label: '名称',
    rules: {
      required: true,
    },
  },
  {
    prop: 'password',
    templateType: 'VkfInput',
    label: '密码',
  },
  {
    templateType: 'VkfFlex',
    templateSlots: [
      {
        templateType: 'VkfButton',
        buttonLabel: '提交',
        inline: true,
        onClick: () => {
          window.alert('提交')
        },
      },
      {
        templateType: 'VkfButton',
        buttonLabel: '取消',
        inline: true,
        validate: false,
        class: {
          'ml-xs': true,
        },
        onClick: () => {
          window.alert('取消')
        },
      },
    ],
  },

])

</script>
<template>
  <VkfForm 
    :data="formData" 
    :formItems="formItems" 
    @setData="setData(formData, $event)"
  >
  </VkfForm>
</template>