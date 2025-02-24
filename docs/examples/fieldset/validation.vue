<script setup lang="ts">
import { ref } from 'vue'
import { ElForm, ElInput, ElButton, ElInputNumber, ElMessage } from 'element-plus'
import { VkfFormItem } from '@vunk-form/components/form-item'
import { VkfFieldset } from '@vunk-form/components/fieldset'
import type { FormInstance, FormRules } from 'element-plus'

// Form data
const form = ref({
  username: '',
  contact: {
    email: '',
    phone: '',
  },
  profile: {
    age: undefined as number | undefined,
    bio: '',
  },
})

// Form ref for validation
const formRef = ref<FormInstance>()

// Validation rules
const rules = ref<FormRules>({
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '长度应为 3 到 20 个字符', trigger: 'blur' },
  ],
  'contact.email': [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入有效的邮箱地址', trigger: 'blur' },
  ],
  'contact.phone': [
    { pattern: /^1[3-9]\d{9}$/, message: '请输入有效的手机号码', trigger: 'blur' },
  ],
  'profile.age': [
    { required: true, message: '请输入年龄', trigger: 'blur' },
    { type: 'number', message: '年龄必须为数字' },
    { 
      validator: (rule, value, callback) => {
        if (value < 18 || value > 100) {
          callback(new Error('年龄必须在 18-100 之间'))
        } else {
          callback()
        }
      },
      trigger: 'blur',
    },
  ],
  'profile.bio': [
    { required: true, message: '请输入个人简介', trigger: 'blur' },
    { max: 200, message: '简介不能超过 200 个字符', trigger: 'blur' },
  ],
})

// Form submission
const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  
  await formEl.validate((valid, fields) => {
    if (valid) {
      ElMessage.success('验证通过！')
      console.log('提交的表单数据:', form.value)
    } else {
      console.log('验证失败:', fields)
    }
  })
}

// Reset form
const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.resetFields()
}
</script>

<template>
  <ElForm 
    ref="formRef"
    :model="form"
    :rules="rules"
    label-position="right"
  >
    <VkfFormItem
      label="用户名"
      prop="username"
      required
    >
      <ElInput v-model="form.username" />
    </VkfFormItem>

    <VkfFieldset>
      <VkfFormItem
        label="邮箱"
        prop="contact.email"
        required
      >
        <ElInput v-model="form.contact.email" type="email" />
      </VkfFormItem>

      <VkfFormItem
        label="手机号码"
        prop="contact.phone"
      >
        <ElInput v-model="form.contact.phone" />
      </VkfFormItem>
    </VkfFieldset>

    <VkfFieldset title="个人资料" label-position="top">
      <VkfFormItem
        label="年龄"
        prop="profile.age"
        required
      >
        <ElInputNumber 
          v-model="form.profile.age"
          :min="1"
          :max="100"
          controls-position="right"
        />
      </VkfFormItem>

      <VkfFormItem
        label="个人简介"
        prop="profile.bio"
        required
      >
        <ElInput 
          v-model="form.profile.bio"
          type="textarea"
          :rows="4"
          maxlength="200"
          show-word-limit
        />
      </VkfFormItem>
    </VkfFieldset>

    <VkfFormItem>
      <ElButton type="primary" @click="submitForm(formRef)">
        提交
      </ElButton>
      <ElButton @click="resetForm(formRef)">
        重置
      </ElButton>
    </VkfFormItem>
  </ElForm>
</template>
