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

## AiProvider Slots

| name | description |
|------|-------------|
| default | 注入 AI 能力的内容 |

## useAi



如果组件不在 `VkfAiProvider` 内，`useAi()` 返回 `null`。

## 使用方式