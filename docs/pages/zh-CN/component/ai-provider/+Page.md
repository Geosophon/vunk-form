---
title: AiProvider
lang: zh-CN
---

# AiProvider

AI 能力注入组件。

`VkfAiProvider` 只负责在组件树中注入一个 AI 客户端，不关心表单结构。任何需要 AI 能力的子组件都可以通过 `useAi()` 读取它。

## Basic

:::demo
ai-provider/basic/index
>>>subs
[ai-provider/basic/test]
>>>
:::

## AiProvider Props

| name | type | description |
|------|------|-------------|
| client | `AiFormClient` | AI 客户端，需提供 `generate` 方法 |

## AiProvider Slots

| name | description |
|------|-------------|
| default | 注入 AI 能力的内容 |

## useAi



如果组件不在 `VkfAiProvider` 内，`useAi()` 返回 `null`。