# 基本示例

```ts
// formItems.ts
import type { __VkfForm } from '@vunk/form'

const formItems: __VkfForm.FormItem[] = [
  {
    label: '用户名',
    prop: ['user', 'name'], // prop 支持数组形式，同 ElementPlus FormItem
    required: true,
    templateType: 'VkfInput'
  },
  {
    label: '角色',
    prop: 'role',
    templateType: 'VkfSelect',
    options: [
      { label: '管理员', value: 'admin' },
      { label: '用户', value: 'user' }
    ]
  }
]
```

```vue
<script setup lang="ts">
import { setData } from '@vunk/core'
// ...
</script>

<template>
  <vkf-form
    :data="formData"
    :form-items="formItems"
    @set-data="setData(formData, $event)"
  />
</template>
```
