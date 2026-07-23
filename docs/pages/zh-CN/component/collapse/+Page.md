--- 
title: Collapse 折叠面板
lang: zh-CN
---

# Collapse 折叠面板

[ElCollapse](https://element-plus.org/zh-CN/component/collapse.html) / [ElCollapseItem](https://element-plus.org/zh-CN/component/collapse.html#collapse-item-api) Wrapper

`VkfCollapse` 与 `VkfCollapseItem` 在原生 `ElCollapse` / `ElCollapseItem` 之上增加了**校验错误自动展开**能力：当 `VkfFormItem` 处于折叠面板内部且校验失败时，会自动展开其所在面板，避免报错信息被折叠隐藏。

## 校验错误自动展开折叠面板

当 `VkfFormItem` 处于折叠面板内部时，若该表单项校验失败，会自动展开其所在的面板，避免报错信息被折叠隐藏。

机制是**去中心化**的：`VkfCollapseItem` 把所在的 `ElCollapse` 上下文（含 `activeNames`）与自身面板 `name` 通过 `provide` 暴露给后代；`VkfFormItem` 注入该上下文，并在 `VkfForm` 完成 `validate()` 后监听 `afterValidate`（携带 `invalidFields`），只把**自身 `prop` 命中 `invalidFields`** 的面板展开——**仅在显式调用 `form.validate()` 时触发**，输入框的实时校验不会触发展开。

- 手风琴（`accordion`）：`activeNames` 为 `string`，仅在当前没有任何面板展开时才展开本面板，因此 **DOM 顺序中第一个报错的面板会胜出**，且不会抢走用户手动点开的面板。
- 非手风琴：`activeNames` 为 `array`，确保本面板出现在展开列表中（幂等，多个可同时展开）。

:::warning
`VkfCollapse` 设为 `accordion` 时同一时刻只能展开一个面板。若多个表单项同时校验失败，`VkfCollapse` **确定性地展开 DOM 顺序中第一个报错的面板**（而非按回调顺序展开最后一个）。此外，用户手动点开的面板（即使无错误）不会被自动展开逻辑抢走焦点。非 accordion 模式下所有报错面板会同时展开。
:::

### 手风琴：展开第一个报错面板

accordion 模式下，提交时若多项未填，折叠面板会确定性地展开 DOM 顺序中第一个报错的面板。

:::demo
collapse/accordion
:::

### 非 accordion：所有报错面板同时展开

非 accordion 模式下，`VkfCollapse` 不做「第一个报错面板胜出」的协调，而是**确保每一个校验失败的面板都展开**，方便一眼看到全部错误。

:::demo
collapse/multiple
:::

## Collapse Props

|prop|type|default|description|
|-|-|-|-|
|[ElCollapse](https://element-plus.org/zh-CN/component/collapse.html#collapse-api) 全部 props | - | - |继承 ElCollapse 所有属性|
|modelValue| `string \| number \| Array<string \| number>` | - | 受控展开项（与 ElCollapse 一致：accordion 下为 `string`，其余为 `Array`）|
|accordion| boolean | `false` | 是否手风琴模式 |

> `VkfCollapse` 是 `ElCollapse` 的薄封装，并通过 `SetAttrs` 把 `accordion` 注入原生 `collapseContextKey`；`VkfCollapseItem` 向后代暴露该上下文（含 `activeNames`）与面板 `name`，由 `VkfFormItem` 监听祖先 `VkfForm` 的 `afterValidate` 自行展开。

## Collapse Emits

|name|arguments|description|
|-|-|-|
|[ElCollapse](https://element-plus.org/zh-CN/component/collapse.html#collapse-%E4%BA%8B%E4%BB%B6) 全部 emits | - |继承 ElCollapse 所有事件（`update:modelValue`、`change`）|

## CollapseItem Props

|prop|type|default|description|
|-|-|-|-|
|[ElCollapseItem](https://element-plus.org/zh-CN/component/collapse.html#collapse-item-api) 全部 props | - | - |继承 ElCollapseItem 所有属性|
|name| `string \| number` | 自动生成 | 面板唯一标识，用于向 `VkfCollapse` 注册与上报错误状态|
|title| string | - | 面板标题 |

## 使用注意

1. 必须将 `VkfCollapse` 放在 `VkfForm` 内部，才能接收到 `validate()` 完成信号并触发自动展开。
2. 自动展开**仅在调用 `VkfForm` 的 `validate()` 时触发**；输入时的实时校验不会展开面板。
3. `VkfCollapseItem` 的 `name` 若省略会自动生成，但建议显式指定以保证注册与错误上报的稳定对应。
