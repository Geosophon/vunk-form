# 关联表单项显隐

你可以通过 templateIf 来便捷地控制表单项的显隐。

+ boolean: 直接控制显隐
+ Function: 传入 data 参数(被约定是表单数据), 返回 boolean 控制显隐
+ string: 函数体，可使用入参 data。将通过 new Function() 转换为函数，执行返回 boolean 控制显隐。这在使用 JSON 配置表单时非常有用

```vue
<script lang="ts" setup>
import { setData } from '@vunk/core'
import { __VkfForm, VkfForm } from '@vunk/form'
import { ref } from 'vue'

interface Row {
  like: boolean
  reason: string
  degree: number
}
type FormItem = __VkfForm.FormItem<keyof Row>

const formdata = ref({} as Row)
const formItems: FormItem[] = [
  {
    templateType: 'VkfSwitch',
    label: '是否喜欢',
    prop: 'like',
  },
  {
    templateType: 'VkfInput',
    prop: 'reason',
    label: '原因',
    templateIf: data => data?.like,
  },
  {
    label: '程度',
    prop: 'degree',
    templateType: 'VkfSlider',
    min: 0,
    max: 100,
    templateIf: 'return data?.like',
  },
]
</script>

<template>
  <VkfForm
    :data="formdata"
    :form-items="formItems"
    @set-data="setData(formdata, $event)"
  ></VkfForm>
</template>
```
