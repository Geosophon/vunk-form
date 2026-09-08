# AI 填表

`@vunk/form` 通过两个独立的层为表单提供 AI 填表能力：

- `VkfAiProvider`：接收 AI SDK 的 `LanguageModel`，内部包装成 AI 客户端并注入
- `VkfFormItem`：组合 `useAi`、`useRendererData` 与字段配置，渲染生成入口并写入数据

这样设计的目标是：**AI 能力可放在任意顶层，表单渲染可以独立存在，具体表单项不需要逐个实现 AI 调用。**

## 基础用法

为表单项配置 `ai` 后，label 右侧会出现生成图标。点击后，AI 根据字段信息生成值并写回表单。



`enable` 默认为 `true`，因此也可以写成：



:::demo
ai/basic
:::

## 自定义 Prompt

通过 `ai.prompt` 自定义生成提示词。



:::demo
ai/custom-prompt
:::

## 流式生成

长文本字段可以开启 `ai.stream`，生成内容会逐块填充输入框。



:::demo
ai/stream
:::

## 能力注入：VkfAiProvider

`VkfAiProvider` 接收一个 AI SDK 的 `LanguageModel` 实例，不解析 `formItems`，不关心表单结构。



组件内部会将 `model` 包装为 AI 客户端。如果没有包裹 `VkfAiProvider`，`useAi()` 返回 `null`，所有 AI 入口自动隐藏。

## 字段声明：BasicSource.ai

在 `formItems` 中通过 `ai` 字段声明当前表单项是否具备 AI 生成能力。



### AiConfig



## 上下文类型

AI 客户端收到的上下文包含当前表单项原始配置、解析后的 AI 配置，以及表单数据读写能力。



## 组件内置的结构化输出

某些组件最了解自己的取值约束。例如 `VkfSelect` 会根据 `options` 自动生成 `aiOutput`，并传递给 `VkfFormItem`，确保 AI 只返回选项内的值。



此时 AI 收到的输出约束会包含这三个可选值，不会再生成任意文本。

## 独立渲染时的降级

`VkfFormItemRenderer` 可以脱离 `VkfForm` 独立使用。此时：

- 没有 `VkfAiProvider`：`useAi()` 为 `null`，不渲染 gen icon
- 没有 `VkfRendererData`：`emitSetData` 缺失，无法自动写入，需自行处理

因此这些场景不会报错，只会优雅降级。

## 下一步

了解如何通过 `rendererTemplate` 扩展自定义表单项：

[RendererTemplate 扩展表单项](../renderer-template/+Page.md)