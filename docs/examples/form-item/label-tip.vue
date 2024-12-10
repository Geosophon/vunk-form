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
    labelTip: '快告诉我你的名字吧',

  },

  {
    templateType: 'VkfInput',
    prop: 'password',
    label: '密码',
    labelTip: '我们绝对不会泄密',
    required: true,
    labelPosition: 'top',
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
  ></VkfForm>
</template>
