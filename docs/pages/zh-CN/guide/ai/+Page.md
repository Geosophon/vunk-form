# AI 填表

`@vunk/form` 通过两个独立的注入层为表单提供 AI 填表能力：

- `VkfAiProvider`：只负责注入 AI 客户端，不关心表单结构
- `VkfFormItem`：组合 `useAi`、`useRendererData` 与字段配置，渲染生成入口并写入数据

这样设计的目标是：**AI 能力可放在任意顶层，表单渲染可以独立存在，具体表单项不需要逐个实现 AI 调用。**



## 整体结构




## 能力注入：VkfAiProvider

`VkfAiProvider` 只在组件树中注入一个 AI 客户端，不接收也不解析 `formItems`。





`useAi()` 用于在表单项内部读取这个客户端：



如果没有包裹 `VkfAiProvider`，`useAi()` 返回 `null`，所有 AI 入口自动隐藏，不会产生副作用。



## 字段声明：BasicSource.ai

在 `formItems` 中通过 `ai` 字段声明当前表单项是否具备 AI 生成能力。



### `ai: true`

启用默认行为：`VkfFormItem` 显示 gen icon，点击后调用 AI 客户端，并将返回结果写回当前 `prop`。



### `ai: (ctx) =&gt; void`

自定义生成行为。适用于 `startProp` / `endProp` 这类一个组件对应多个字段的特殊表单项。




## FormItem 组合点

`VkfFormItem` 是唯一需要集成 AI 的组件。它负责：

1. 通过 `useAi()` 判断 AI 能力是否存在
2. 根据 `ai` prop 判断当前字段是否启用
3. 渲染 gen icon
4. 调用 AI 客户端，并通过 `useRendererData().emitSetData` 写入结果




## 上下文类型



## 特殊表单项为什么使用函数

`startProp` / `endProp` 是某些封装组件的内部约定，不具备通用语义。把它们的逻辑提升到 `formItems` 配置中，会污染通用类型。

因此，特殊组件在 `ai` 函数中自行处理多个字段的生成与写入；通用组件只处理单 `prop`。这样的分工使 `VkfFormItem` 保持简洁，也避免为每个特殊组件新增 API。



## 独立渲染时的降级

`VkfFormItemRenderer` 可以脱离 `VkfForm` 独立使用。此时：

- 没有 `VkfAiProvider`：`useAi()` 为 `null`，不渲染 gen icon
- 没有 `VkfRendererData`：`emitSetData` 缺失，点击不会写入，需在 `ai` 自定义函数中自行处理

因此这些场景不会报错，只会优雅降级。



## 使用 AI SDK

`VkfAiProvider` 只接收一个具有 `generate` 方法的客户端，因此可以搭配任意 AI 实现。例如使用 Vercel AI SDK 时，你可以在外部完成 `generateObject` / `generateText`，再适配为 `AiFormClient`：



`@vunk/form` 本身不绑定具体模型或服务商，只负责把 `AiGenerateContext` 交给你的客户端，并接收一个字段 patch。



## 下一步

了解如何通过 `rendererTemplate` 扩展自定义表单项：

[RendererTemplate 扩展表单项](../renderer-template/+Page.md)