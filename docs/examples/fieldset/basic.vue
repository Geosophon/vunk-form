<script setup lang="ts">
import { ref } from 'vue'
import { ElInput } from 'element-plus'
import { VkfFormItem } from '@vunk-form/components/form-item'
import { VkfFieldset } from '@vunk-form/components/fieldset'
import { VkfSwitch } from '@vunk/form'
import { VkfForm } from '@vunk-form/components/form'

const form = ref({
  name: '',
  age: '',
  email: '',
  address: '',
})
const dir = ref<'ltr' | 'rtl'>('ltr')
const changeDir = () => {
  dir.value = dir.value === 'ltr' ? 'rtl' : 'ltr'
}
</script>

<template>
  <el-button @click="changeDir">
    Toggle Direction (Current: {{ dir }})
  </el-button>

  <!-- Form 设置 labelWidth 为 auto -->
  <VkfForm :model="form" label-width="auto" :dir="dir">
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
      label-width="auto"
    >
      <!-- Fieldset 内的 FormItem 使用 Fieldset 的 labelWidth -->
      <VkfFormItem
        label="Age"
        prop="age"
        label-position="end"
      >
        <ElInput v-model="form.age" />
      </VkfFormItem>

      <VkfFormItem
        label="Age"
        prop="age"
        label-position="start"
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

      <VkfSwitch
        label="Switch Label"
        label-position="end"
      >
      </VkfSwitch>
    </VkfFieldset>

    <VkfFormItem
      label="Address"
      prop="address"
    >
      <ElInput v-model="form.address" />
    </VkfFormItem>
  </VkfForm>
</template>
