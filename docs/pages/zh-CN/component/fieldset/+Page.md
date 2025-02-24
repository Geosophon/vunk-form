---
title: Fieldset
lang: zh-CN
---

# Fieldset 字段集

用于在表单中创建一个逻辑分组，可以覆盖父级表单的一些设置

## 基础用法

Fieldset 组件可以在表单中创建一个独立的区域，并且可以设置自己的 `labelWidth` 属性来覆盖父级 Form 组件的标签宽度设置。这对于需要在同一表单中使用不同标签宽度的场景非常有用。

:::demo 
fieldset/basic
:::



### 代码说明

```vue
<template>
  <!-- Form 设置 labelWidth 为 auto -->
  <ElForm :model="form" label-width="auto">
    <!-- Form 直接子级的 FormItem 使用 Form 的 labelWidth -->
    <VkfFormItem label="Name" prop="name" required>
      <ElInput v-model="form.name" />
    </VkfFormItem>

    <!-- Fieldset 设置自己的 labelWidth，会覆盖 Form 的配置 -->
    <VkfFieldset label-width="auto">
      <!-- Fieldset 内的 FormItem 使用 Fieldset 的 labelWidth -->
      <VkfFormItem label="Age" prop="age">
        <ElInput v-model="form.age" />
      </VkfFormItem>

      <VkfFormItem label="Email Address (Work)" prop="email">
        <ElInput v-model="form.email" />
      </VkfFormItem>
    </VkfFieldset>

    <VkfFormItem label="Address" prop="address">
      <ElInput v-model="form.address" />
    </VkfFormItem>
  </ElForm>
</template>
```


## Validation 表单验证

Fieldset 不会影响表单验证

:::demo
fieldset/validation
:::

## 使用场景

- 当需要在表单中创建逻辑分组时
- 当需要在表单的某个区域使用不同的设置时
- 当需要将相关的表单项组织在一起，提高表单的可读性和结构性时

## Fieldset Props

:::props
fieldset/src/ctx
:::


## 注意事项

1. Fieldset的`labelWidth`属性会覆盖父级Form组件的`labelWidth`设置
2. 当设置`labelWidth`为'auto'时，标签宽度会根据内容自动调整
3. Fieldset组件必须在ElForm组件内使用才能生效
4. Fieldset组件适用于需要对表单项进行分组或需要特殊标签宽度设置的场景
