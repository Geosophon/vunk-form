# Introduction 介绍

**@vunk/form** 是一套动态表单渲染引擎。

## Basic

我想先用一个简单的示例来说明这件事。使用 `ElementPlus` UI 组件库，来创建一个简单的表单

:::demo
introduction/element-form
:::


现在，我们使用 `@vunk/form` 来创建一个相同的表单

:::demo
introduction/vunk-form
:::


通过对比两个用例，不难发现 `@vunk/form` 的核心是**使用数据**来渲染表单项，而不是直接使用模板


## 动态表单

**使用数据** 渲染表单项带来最直观的好处是，可以动态的控制表单项。

:::demo
introduction/dynamic-form
:::

## 表单验证


