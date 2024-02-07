# 快速开始

本节将介绍如何在项目中使用 @vunk/form .

## 用法

```typescript
// main.ts
import '@vunk/form/index.css'

```

```vue
<script lang="tsx" setup>
import { ref } from 'vue'
import { VkfForm, __VkfForm } from '@vunk-form/components/form'
import { setData, SetDataEvent } from '@vunk/core'

interface Row {
  username: string
  password: string
}
type FormItem = __VkfForm.FormItem<keyof Row>

const formData = ref({} as FormData)
const formItems = ref<FormItem[]>([
  {
    prop: 'username',
    templateType: 'VkfInput',
    label: '名称',
  },

  {
    prop: 'password',
    templateType: 'VkfInput',
    label: '密码',
  },
])
const handleSetData = (data: SetDataEvent) => {
  console.log(data) // { k: xxx, v: xxx }
  setData(formData.value, data)
}
</script>
<template>
  <VkfForm 
    :data="formData" 
    :form-items="formItems" 
    @setData="handleSetData"
  >
  </VkfForm>
</template>

```



## 开始使用

您可以从现在起启动您的项目。 对于每个组件的用法，请参考单个组件对应的文档。