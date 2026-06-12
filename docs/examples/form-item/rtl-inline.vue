<script lang="ts" setup>
import { ref } from 'vue'
import { VkfInput } from '@vunk-form/components/input'
import { VkfForm } from '@vunk-form/components/form'
import { VkfSelect } from '@vunk-form/components/select'
import { NormalObject } from '@vunk/core'
import { ElButton } from 'element-plus'
import { VkfFormItem } from '@vunk/form'

const data = ref({
  username: '',
  email: '',
  role: '',
} as NormalObject)

const roleOptions = [
  { label: '管理员', value: 'admin' },
  { label: '编辑', value: 'editor' },
  { label: '访客', value: 'guest' },
]
</script>

<template>
  <h4>LTR（对照组）</h4>

  <VkfForm
    :model="data"
    inline
  >
    <VkfInput
      v-model="data.username"
      prop="username"
      placeholder="请输入用户名"
      :required="true"
    />

    <VkfInput
      v-model="data.email"
      prop="email"
      placeholder="请输入邮箱"
    />

    <VkfFormItem>
      <ElButton>重置</ElButton>
      <ElButton type="primary">
        提交
      </ElButton>
    </VkfFormItem>
  </VkfForm>

  <h4>RTL</h4>

  <div sk-flex="row-end" dir="rtl">
    <VkfForm
      :model="data"
      inline
    >
      <VkfInput
        v-model="data.username"
        prop="username"
        placeholder="请输入用户名"
        :required="true"
      />

      <VkfInput
        v-model="data.email"
        prop="email"
        placeholder="请输入邮箱"
      />


      <VkfFormItem>
        <ElButton>重置</ElButton>
        <ElButton type="primary">
          提交
        </ElButton>
      </VkfFormItem>
    </VkfForm>
  </div>
</template>
