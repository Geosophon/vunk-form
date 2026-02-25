# 填写表单的副作用

InputEffect 允许您在表单项的值发生改变时，执行一些副操作，比如重置其他字段的值、更新校验规则或触发数据联动等

```vue
<script lang="tsx" setup>
import { setData } from '@vunk/core'
import { __VkfForm, VkfForm } from '@vunk/form/components/form'
import { ref } from 'vue'

interface Row {
  type: string
  value: string | number
}
type FormItem = __VkfForm.FormItem<keyof Row>

const formData = ref({} as FormData)
const formItems = ref<FormItem[]>([
  {
    prop: 'type',
    label: '类型',
    templateType: 'VkfRadio',
    options: [
      { label: '文本', value: 'text' },
      { label: '数字', value: 'number' },
    ],
    defaultModelValue: 'text',
    inputEffect (value, context) {
      const { emitSetData, parentProp } = context
      const valueProp = [
        ...parentProp,
        'value',
      ]
      // 重置 value 值
      emitSetData({
        k: valueProp,
        v: undefined,
      })

      console.log('inputEffect', value, context)
    },
  },

  {
    prop: 'value',
    label: '值',
    templateType: 'VkfInput',
    templateIf: data => data.type === 'text',
  },

  {
    prop: 'value',
    label: '值',
    templateType: 'VkfInputNumber',
    templateIf: data => data.type === 'number',
  },

])
</script>

<template>
  <VkfForm
    :data="formData"
    :form-items="formItems"
    @set-data="setData(formData, $event)"
  >
  </VkfForm>
</template>
```

在上面的示例中，当用户切换 type 字段的值时，会触发 inputEffect 函数，该函数使用 emitSetData 重置了 value 字段的值。这样可以确保在切换输入类型时，之前的无效值不会保留。
