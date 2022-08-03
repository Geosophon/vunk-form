--- 
title: Types 类型
lang: zh-CN
---

# Types 类型

Types 类型


## About Source

+ FormItemRendererSource: 内置渲染表单项数据的类型。 P: 定义表单 prop 字段类型
  - VkfInputSource: 添加 templateType: VkfInput
  - VkfSelectSource: 添加 templateType: VkfSelect
  - VkfSwitchSource: 添加 templateType: VkfSwitch
  - VkfDatePickerSource: 添加 templateType: VkfDatePicker
  - VkfInputNumberSource: 添加 templateType: VkfInputNumber
  - ComponentSource: 添加 templateType: Component

+ LayoutSourceEnhance: [FormItemRendererTemplateLayout](./form-item-renderer-template-layout.md) 扩展类型。
  - ElColSource:  添加 templateType: ElCol
  - ElRowSource:  添加 templateType: ElRow
  - VkfFlexSource:  添加 templateType: VkfFlex

:::details 在项目中扩展 RendererSource 的类型

```ts

// 类型别名“RendererSource”循环引用自身。
// type RendererSource = FormItemRendererSource<string>
// |LayoutSourceEnhance<RendererSource>

// 由于 ts 循环引用自身 的限制 所以采用以下做法扩展 
// xxx/types.ts
import type { FormItemRendererSource, ElColSource, ElRowSource, VkfFlexSource } from '@vunk/form'
export type RendererSource = FormItemRendererSource<string>
|ElColSource<RendererSource>
|ElRowSource<RendererSource>
|VkfFlexSource<RendererSource>

// xxx.vue
import type { RendererSource } from 'xxx/types'
const formItems: RendererSource[] = [] 
```
:::


