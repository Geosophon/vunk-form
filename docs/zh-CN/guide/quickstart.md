---
title: 快速开始
lang: zh-CN
---

# 快速开始

本节将介绍如何在项目中使用 @vunk/core。

## 用法

### 完整引入

```typescript
// main.ts
import { createApp } from 'vue'
import VunkForm from '@vunk/form'
import '@vunk/form/index.css'
import App from './App.vue'

const app = createApp(App)

app.use(VunkForm)
app.mount('#app')
```

### 单组件引入

```typescript
// main.ts
import '@vunk/form/index.css'

```

```vue
<script lang="ts" setup>
import { ref } from 'vue'
import { VkfForm } from '@vunk/form'
import { setData } from '@vunk/core/shared/helper'
import type { FormItemRendererSource } from '@vunk/form'
interface FormData {
  username: string
  password: string
}
type RendererSource = FormItemRendererSource<keyof FormData>
const formData = ref({} as FormData)
const formItems = ref<RendererSource[]>([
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
])
</script>
<template>
  <VkfForm :data="formData" :formItems="formItems" @setData="setData(formData, $event)">
  </VkfForm>
</template>
```



## 开始使用

您可以从现在起启动您的项目。 对于每个组件的用法，请参考单个组件对应的文档。
