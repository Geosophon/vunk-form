--- 
title: FormItem 表单项
lang: zh-CN
---

# FormItem 表单项

[ElFormItem](https://element-plus.org/zh-CN/component/form.html#%E8%A1%A8%E5%8D%95%E9%A1%B9%E7%9B%AE-api) Wrapper

## 基础用法

:::demo
form-item/basic
:::

## LabelPosition

:::tip
element-plus >= 2.7.7 支持 FormItem `labelPosition` 属性
:::

:::demo
form-item/label-position
:::



## FormItemTip

:::demo
form-item/tip
:::

## LabelTip

:::demo
form-item/label-tip
:::


## AI 生成

表单项配置 `ai: true` 时，在 label 右侧显示生成按钮，点击后通过 `VkfAiProvider` 注入的模型生成值并写入表单。

:::demo
form-item/ai/index
>>>subs
[form-item/ai/form]
>>>
:::


## Message

:::demo
form-item/message
:::


## defaultModelValue

:::demo
form-item/default-model-value
:::

## RTL 支持

FormItem 支持 RTL（从右到左）布局。当父容器设置 `dir="rtl"` 时，会自动适配 RTL 布局。

:::demo
form-item/rtl
:::

### RTL Inline 模式

行内表单在 RTL 下自动翻转间距方向。

:::demo
form-item/rtl-inline
:::

## FormItem Props

|prop|type|default|description|
|-|-|-|-|
|[ElFormItem](https://element-plus.org/zh-CN/component/form.html#form-item-%E5%B1%9E%E6%80%A7) | - | - |见 ElFormItem 可用 props。excludes: ['size']|
|elRef| Func\<typeof ElFormItem> | - | ElFormItemRef |
|formItemSize| 'large' \| 'default' \| 'small' | - | size |
|formItemSlots| label: Func<{ label: string }> | - | 插槽 |
|:formItemTip| string | - | 在表单下方的提示信息 |
|:formItemTipClass| - | - | formItemTip 的 class |
|:labelTip| string | - | 在 label 后面的提示信息 |


## FormItem Slots

|name| arguments | description|
|-|-|-|
|label| - | label 插槽 |
|labelActions| - | label 后面的操作按钮, 仅在 labelPostion = 'top' 时显展示 |