<script lang="tsx" setup>

import type { __VkfForm } from '@vunk/form'
import type { FormInstance } from 'element-plus'

import { useDeferred } from '@vunk/core/composables'
import { VkfForm } from '@vunk/form'
import { computed } from 'vue'

type FormItem = __VkfForm.FormItem<any>

const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

defineEmits({
  setData: null,
})




const elFormDef = useDeferred<FormInstance>()



const formItems = computed<FormItem[]>(() => [
  {
    templateType: 'Component',
    is: () => <p class="gptb-m">请输入新密码</p>,
  },
  {
    label: '新密码',
    prop: 'password',
    templateType: 'VkfInput',
    type: 'password',
    showPassword: true,
    placeholder: '请输入密码',

    rules: [
      {
        required: true,
        message: '请输入密码',
      },
      {
        min: 6,
        max: 20,
        message: '密码长度为 6 到 20 个字符',
      },

      {
        pattern: /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*#?&.])[A-Z\d@$!%*#?&.]{6,}$/i,
        message: '密码必须包含字母、数字和特殊字符',
      },
    ],
  },

  {
    label: '确认密码',
    prop: 're_password',
    templateType: 'VkfInput',
    type: 'password',
    showPassword: true,
    placeholder: '请再次输入密码',
    rules: [
      {
        required: true,
        message: '请再次输入密码',
        trigger: 'blur',
      },
      {
        validator: (rule, value, callback) => {
          if (props.data.password !== props.data.re_password) {
            callback(new Error('两次输入的密码不一致'))
          }
          else {
            callback()
          }
        },
        trigger: 'blur',
      },
    ],
  },

  {
    templateType: 'Component',
    is: () => <p class="gptb-m"> 使用邮箱接收验证码</p>,
  },



  {
    label: '验证码',
    prop: 'code',
    templateType: 'VkfInput',
    placeholder: '请输入验证码',
    rules: [
      {
        required: true,
        message: '请输入验证码',
        trigger: 'blur',
      },
    ],

  },

])


</script>

<template>
  <VkfForm
    :el-ref="elFormDef.resolve"
    :data="data"
    :form-items="formItems"
    label-width="auto"
    @set-data="$emit('setData', $event)"
  />
</template>
