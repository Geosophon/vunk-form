--- 
title: InputCollection
lang: zh-CN
---

# InputCollection

InputCollection


## Basic

:::demo 
input-collection/basic
:::

## RTL 支持

InputCollection 组件支持 RTL（从右到左）布局。当父容器设置 `dir="rtl"` 时，组件会自动适配 RTL 布局。

:::demo 
input-collection/rtl
:::

## Prop

:::demo 
input-collection/prop
:::

## Expand

:::demo 
input-collection/expand
:::


## InputCollection Props

:::props
input-collection/src/ctx
:::


## InputCollection Slots

| Name | Arguments | Description |
| ---- | --------- | ----------- |
| default | - | - |

## Columns 进阶

每列除 `templateType` / `label` / `prop` 外，还支持两个与模板交互的字段：

| 字段 | 类型 | 说明 |
|------|------|------|
| `templateProps` | `Partial<SourceType> \| AnyFunc` | 传给对应 template 的 props；为函数时在渲染时用 rendererData 调用 |
| `createTemplateProps` | `(columnSlotEvent, formItemProps, innerCtx) => Partial<SourceType>` | 基于当前行生成 source 字段 |

`column.prop` 是**相对行**的字段名；渲染时会被展开为 `[collection.prop, $index, column.prop]`。

### 示例：模型选择 + 参数配置列

```ts
import type { FormItem } from '@geosophon-idp/components/form-templates'
import type { __VkfInputCollection } from '@vunk/form/components/input-collection'
import type { ModelType } from '@geosophon-idp/api/model'

interface SwitchableModel {
  model_id: string
  model_params_setting: Record<string, any>
}

const columns: __VkfInputCollection.Column<
  SwitchableModel,
  FormItem<keyof SwitchableModel>
>[] = [
  {
    templateType: 'SkSelectModel',
    label: '模型',
    prop: 'model_id',
    templateProps: { modelType: ModelType.LLM },
  },
  {
    templateType: 'SkModelParamsTrigger',
    label: '参数',
    prop: 'model_params_setting',
    createTemplateProps: (e, formItemProps) => ({
      modelIdProp: [...(formItemProps.prop as any[]).slice(0, -1), 'model_id'],
    }),
  },
]
```

> `Column` 的第二个泛型 `SourceType` 决定了可用的 `templateType`；用业务侧 `form-templates` 导出的 `FormItem<Keyof<Row>>` 可覆盖全部自定义模板。
