<script setup lang="ts">
import { ref } from 'vue'
import { ElForm, ElInput } from 'element-plus'
import { VkfFormItem } from '@vunk-form/components/form-item'
import { VkfFieldset } from '@vunk-form/components/fieldset'

const form = ref({
  name: '',
  age: '',
  email: '',
  address: '',
})
</script>

<template>
  <!-- Form 设置 labelWidth 为 auto -->
  <ElForm :model="form" label-width="auto">
    <!-- Form 直接子级的 FormItem 使用 Form 的 labelWidth -->
    <VkfFormItem 
      label="Name" 
      prop="name" 
      required
    >
      <ElInput v-model="form.name" />
    </VkfFormItem>

    <!-- Fieldset 设置自己的 labelWidth，会覆盖 Form 的配置 -->
    <VkfFieldset
      label-width="300px"
      :label-position="'left'"
    >
      <!-- Fieldset 内的 FormItem 使用 Fieldset 的 labelWidth -->
      <VkfFormItem
        label="Age"
        prop="age"
      >
        <ElInput v-model="form.age" />
      </VkfFormItem>

      <!-- 长标签，验证自动宽度是否生效 -->
      <VkfFormItem
        label="Email Address (Work)"
        prop="email"
      >
        <ElInput v-model="form.email" />
      </VkfFormItem>
    </VkfFieldset>

    <VkfFormItem
      label="Address"
      prop="address"
    >
      <ElInput v-model="form.address" />
    </VkfFormItem>
  </ElForm>
</template>
