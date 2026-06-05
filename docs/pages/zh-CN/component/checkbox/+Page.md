--- 
title: Checkbox 多选框
lang: zh-CN
---

# Checkbox 多选框

Checkbox 多选框


## 基础用法

:::demo 
checkbox/basic
:::

## RTL 适配

只要 checkbox 所在容器处于 RTL 方向（任意祖先元素或 `html` 上设置 `dir="rtl"`，例如 `VkfForm dir="rtl"`）即生效。覆盖 default / border / button / readonly 等场景。

:::demo 
checkbox/rtl
:::


## Checkbox Props

|prop|type|default|description|
|-|-|-|-|
|[ElCheckboxGroup](https://element-plus.org/zh-CN/component/checkbox.html#checkbox-group-%E5%B1%9E%E6%80%A7) | - | - |见 ElCheckboxGroup 可用 props|
|:options| Array | [] | CheckboxItem |
|:type| 'button'\|'default' | 'default' | 选择项类型 |
|defaultModelValue| Array | - | 默认选择 |


## Checkbox Props

|name|arguments|description|
|-|-|-|
|[ElCheckboxGroup](https://element-plus.org/zh-CN/component/checkbox.html#checkbox-group-%E4%BA%8B%E4%BB%B6)| - |见 ElCheckboxGroup 可用 emits|
