<script lang="ts" setup>
import { computed, ref } from 'vue'
import { __VkfForm, VkfForm } from '@vunk/form'
import { setData } from '@vunk/core'

type FormItem = __VkfForm.FormItem
const data = ref({})
const formItems = computed(() => [
  {
    templateType: 'VkfInput',
    prop: 'username',
    label: '名称',
    required: true,
    defaultModelValue: 'vunk-form',
  },

  {
    templateType: 'VkfInput',
    prop: 'password',
    label: '密码',
    required: true,
  },
    
] as FormItem[])

</script>
<template>
  <VkfForm
    :label-width="'auto'"
    :label-position="'left'"
    :data="data"
    :form-items="formItems"
    @set-data="setData(data, $event)"
  >
  </VkfForm>
</template>