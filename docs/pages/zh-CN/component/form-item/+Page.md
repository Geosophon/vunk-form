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

表单项配置 `ai` 对象时（如 `ai: { enable: true }`），在 label 右侧显示生成按钮，点击后通过 `VkfAiProvider` 注入的模型生成值并写入表单。

生成期间再次点击该按钮会弹出确认框，可取消本次生成，详见 [AI 填表 · 取消生成](../../guide/ai/+Page.md#取消生成)。

:::demo
form-item/ai/index
>>>subs
[form-item/ai/form]
>>>
:::

## 自定义 Label

`label` 插槽会整体替换内置的 label 区域（标题、LabelTip、AI 生成按钮等）。如需自定义标题样式同时保留 AI 生成按钮，导入 `VkfFormItemAiButton` 并放入插槽中即可，按钮会自动读取当前表单项的生成状态。

|name| arguments | description|
|-|-|-|
|default| `{ generating, cancel }` | 按钮内容；`generating` 为当前是否正在生成，`cancel` 直接中止本次生成 |

:::demo
form-item/label-slot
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
|label| - | label 插槽；自定义后会整体替换内置 label，可用 `VkfFormItemAiButton` 保留 AI 生成按钮 |
|labelActions| - | label 后面的操作按钮, 仅在 labelPostion = 'top' 时显展示 |