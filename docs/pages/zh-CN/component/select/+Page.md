
--- 
title: Select 选择器
lang: zh-CN
---

# Select 选择器

[ElSelect](https://element-plus.org/zh-CN/component/select.html) With [FormItem](./form-item.md)

## 基础用法

:::demo 
select/basic
:::

## UrlOptions

:::demo 
select/url-options
:::

## Stringify

:::demo
select/stringify
:::


## AI 生成

配置 `ai.enable` 后，label 右侧会出现生成按钮。Select 会结合 `multiple`、`props.options` 递归收集可选值，AI 会从枚举中选出合理结果。

:::demo
select/ai
:::


## Group 

:::demo
select/group
:::

## CloseOnClickOutside

设置 `close-on-click-outside` 为 `false`，点击外部区域不会关闭下拉菜单。

:::demo
select/close-on-click-outside
:::




## Select Props

:::props
>>>leading
|[FormItem](./form-item.md#formitem-props) | - | - |见 FormItem 可用 props|
|[ElSelect](https://element-plus.org/zh-CN/component/select.html#select-%E5%B1%9E%E6%80%A7)| - | - | 参考 |
>>>
select/src/ctx.ts
:::



## Select Emits
|name|argument|description|
|-|-|-|
|[ElSelect](https://element-plus.org/zh-CN/component/select.html#select-%E4%BA%8B%E4%BB%B6)| - |- |



## Select Slots
|name|scope|description|
|-|-|-|
|[ElSelect](https://element-plus.org/zh-CN/component/select#select-slots)| - |- |
|option|[option-slots](https://element-plus.org/zh-CN/component/select#option-slots) |自定义选项内容|
|footer| - |下拉列表底部内容|