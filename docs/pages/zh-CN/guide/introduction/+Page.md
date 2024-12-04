# Introduction 介绍

**@vunk/form** 是一套动态表单渲染引擎。


## 安装

```bash
npm install @vunk/form @vunk/core --save
```

## Basic

我想先用一个简单的示例来说明 **动态表单渲染** 这件事。使用 `ElementPlus` UI 组件库，来创建一个简单的表单

:::demo
introduction/element-form
:::


现在，我们使用 `@vunk/form` 来创建一个相同的表单

:::demo
introduction/vunk-form
:::

```ts
// 描述表单项的数据
const formItems: __VkfForm.FormItem[] = [
  {
    label: '用户',
    prop: 'username',
    required: true,
    templateType: 'VkfInput',
  },
  {
    label: '密码',
    prop: 'password',
    templateType: 'VkfInput',
  },
]
```

通过对比两个用例，不难发现 `@vunk/form` 的核心是**使用数据**来渲染表单项，而不是直接使用模板


## 动态表单

**使用数据** 渲染表单项带来最直观的好处是，可以动态的控制表单项。

:::demo
introduction/dynamic-form/index
>>>subs
[introduction/dynamic-form/userFormItems, introduction/dynamic-form/emailFormItems, introduction/dynamic-form/phoneFormItems]
>>>
:::


你可以看到，我将不同的表单项，放在了不同的文件中。
得益于这种灵活的方式，你甚至可以将表单项持久存储在Json文件中或是数据库中。这在多类型表单和用户自定义表单的场景下，格外有用。




## 下一步

下面我们花点时间来了解 prop `formItems` 的数据结构，它是构建表单项的核心。

我向你保证，这绝对是符合开发者直觉的，并且它有强而有力的 `Typescript` 类型支撑 `__VkfForm.FormItem`.

[FormItems 表单项](../form-items/+Page.md)


