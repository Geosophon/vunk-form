--- 
title: InputTag
lang: zh-CN
---

# InputTag

InputTag


## Basic

:::demo 
input-tag/basic
:::

## RTL 支持

InputTag 组件支持 RTL（从右到左）布局。当父容器设置 `dir="rtl"` 时，组件会自动适配 RTL 布局。

主要适配内容：
- Flexbox 布局自动反转
- 内边距和外边距使用逻辑属性（`margin-inline-start/end`, `padding-inline`）
- 前缀和后缀位置自动调整

:::demo 
input-tag/rtl
:::

## InputTag 其他
