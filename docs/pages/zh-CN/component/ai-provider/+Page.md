---
title: AiProvider
lang: zh-CN
---

# AiProvider

AI 能力注入组件。

`VkfAiProvider` 接收一个 AI SDK 的 `LanguageModel` 实例，在组件树中注入包装后的 AI 客户端。任何需要 AI 能力的子组件都可以通过 `useAi()` 读取它。

## Basic

:::demo
ai-provider/basic/index
>>>subs
[ai-provider/basic/test]
>>>
:::

## 表单中使用

在 `VkfForm` 中手写 `VkfInput`，通过 `labelActions` 插槽放置生成按钮，点击后调用 AI 客户端为字段生成值。

:::demo
ai-provider/form/index
>>>subs
[ai-provider/form/form]
>>>
:::

## AiProvider Props

| name | type | description |
|------|------|-------------|
| model | `LanguageModel` | AI SDK 语言模型实例，例如 `deepseek('deepseek-v4-flash')` |
| client | `AiFormClient` | 自定义 AI 客户端，优先于 `model` |

`model` 与 `client` 至少提供一个，否则 `useAi()` 返回 `null`，AI 入口不渲染。

## AiProvider Slots

| name | description |
|------|-------------|
| default | 注入 AI 能力的内容 |
| dialog | 生成入口点击后打开的内容，作用域参数见 [AI 填表](../../guide/ai/+Page.md) |

## useAi



如果组件不在 `VkfAiProvider` 内，`useAi()` 返回 `null`。

## 使用方式