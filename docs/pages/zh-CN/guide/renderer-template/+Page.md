# RendererTemplate 扩展表单项

## 概述

`FormItemRendererTemplate` 是一个强大的表单扩展机制，它允许你自定义表单项的渲染方式。通过这个功能，你可以：

- 创建自定义的表单控件
- 复用已有的组件
- 实现特殊的业务逻辑
- 扩展表单的功能范围

## 基础使用

在 [FormItems 表单项](../form-items/+Page.md#templatetype) 中，`templateType` 属性决定了表单项的渲染组件。通过 `VkfFormItemRendererTemplate` 组件，我们可以自定义这个渲染过程。

### 基本语法

```html
<VkfForm>
  <template #rendererTemplate>
    <VkfFormItemRendererTemplate type="YOUR_TEMPLATE_TYPE">
      <!-- 自定义的表单控件内容 -->
    </VkfFormItemRendererTemplate>
  </template>
</VkfForm>
```

### 工作原理

本质上，这种设计遵循策略模式：

1. 每个 `VkfFormItemRendererTemplate` 定义一个特定的 `type`
2. 表单项通过 `templateType` 匹配对应的模板
3. 匹配成功后渲染模板中的内容

:::demo
renderer-template/basic/index
>>>subs
[renderer-template/basic/form]
>>>
:::

## 插槽数据

### FormItemRendererTemplate 插槽

在自定义模板时，你需要使用 `formItem` 中提供的数据来实现组件间的通信。默认插槽提供了以下关键参数：

| 参数名 | 说明 | 类型 |
|--------|------|------|
| raw | 原始的渲染数据 | RendererTreeData |
| props | 当前表单项数据（排除内部字段） | Omit<RendererTreeData, InternalField> |
| value | 对应的表单数据值 | any |
| input | 更新表单数据的方法 | (v: any) => void |

:::details 完整的插槽参数定义
```ts
type RendererTreeData = __VkfFormItemRenderer.RendererTreeData

// 内置字段
type InternalField = 'templateType' | 'templateIf' | 'informationProps' | 'templateProps' | 'inputEffect'

export interface DefaultSlotArguments {
  raw: RendererTreeData
  templateIf: (e: NormalObject) => boolean 
  props: Omit<RendererTreeData, InternalField>
  informationProps: NormalObject
  k: (string|number)[]
  Renderer: typeof VkfFormItemRenderer
  value?: never
  input?: (v: any) => void
  inputEffect?: (v: any, e: InputEffectContext) => void
  getDataValue: (key: MaybeArray<number | string>) => any
  emitSetData: (e: SetDataEvent) => void
}
```
:::

## 实际应用示例

### 集成现有组件

以下示例展示如何集成 [InputCollection](../../component/input-collection/+Page.md) 组件，它是一个支持数组输入的可编辑表格：

```sh
# 安装依赖
npm install @vunk/plus -S
```

:::demo
renderer-template/slots/index
>>>subs
[renderer-template/slots/form]
>>>
:::

## 扩展规范

为了保持与 ElementPlus Form 的一致性和兼容性，扩展表单项时需要遵循以下规范：

### 1. 使用 FormItem 包装器

始终使用 [FormItem](../../component/form-item/+Page.md) 组件包装自定义输入控件：

```vue
<VkfFormItem v-bind="formItemBindProps">   
  <ElInput v-bind="inputProps">
    <!-- 输入控件内容 -->
  </ElInput>
</VkfFormItem>
```

### 2. 类型定义

为了类型安全，需要正确暴露 `Source` 类型：

```ts
import { BasicSource } from '@vunk/form'
import type { VueComponentPropsType } from '@vunk/core'

export interface Source<P extends string = string> 
extends VueComponentPropsType<typeof VkfInput>, BasicSource { 
  prop?: P | P[],
  templateType: 'VkfInput',
}
```

### 3. 只读状态管理

使用 `useComputedReadonly` 统一管理只读状态：

```ts
import { useComputedReadonly } from '@vunk/form/composables'

export default {
  props: {
    readonly: {
      type: Boolean,
      default: undefined, // 未定义时使用 Form 的 readonly
    }
  },
  setup(props) {
    const readonly = useComputedReadonly(props)
    return { readonly }
  }
}
```

:::tip 提示
完整的组件示例代码请查看本文最后的示例部分。如果你需要完全自定义 Form 组件，可以使用 [FormItemRenderer](../../component/form-item-renderer/+Page.md) 来实现。
:::

## Component 类型

Form 组件提供了一个特殊的 `templateType`: `component`，它的功能类似于 Vue 的动态组件 `<component>`，用于直接渲染自定义组件：

:::demo
renderer-template/component
:::

## 最佳实践

### 添加模板
```html
  <VkfFormItemRendererTemplate type="VkfInput">
    <template
      #default="{ 
        props, value, input
      }"
    >
      <VkfInput 
        :model-value="value"
        v-bind="props"
        @update:model-value="input"
      ></VkfInput>
    </template>
  </VkfFormItemRendererTemplate>
```

### 扩展类型

```ts
import { BasicSource } from '@vunk/form'
import type { VueComponentPropsType } from '@vunk/core'

export interface InputSource<P extends string = string> 
extends VueComponentPropsType<typeof VkfInput>, BasicSource { 
  prop?: P | P[],
  templateType: 'VkfInput',
}

// 扩展 FormItem 类型
export type FormItem<P extends string = string> = 
  __VkfForm.FormItem<P> 
  | InputSource<P> // 这里假设 VkfInput 是一个扩展表单项
```

:::details Input组件示例
```vue
<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { ElInput } from 'element-plus'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { createInputBindProps, createInputOnEmits } from '@vunk-form/shared/element-plus'
import { useComputedReadonly } from '@vunk-form/composables'

export default defineComponent({
  name: 'VkfInput',
  components: {
    ElInput, 
    VkfFormItem,
  },
  props,
  emits,
  setup (props, { emit }) {
    const inputBindProps = createInputBindProps(props, ['readonly'])
    const inputOnEmits = createInputOnEmits(emit)
    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
    const readonly = useComputedReadonly(props)

    return {
      inputBindProps,
      formItemBindProps,
      readonly,
      inputOnEmits,
    }
  },
})
</script>

<template>
  <VkfFormItem v-bind="formItemBindProps">   
    <ElInput
      v-bind="inputBindProps"
      :readonly="readonly"
      v-on="inputOnEmits"
    >
      <slot></slot>
    </ElInput>
    <slot name="formItem"></slot>
  </VkfFormItem>
</template>
```
:::
