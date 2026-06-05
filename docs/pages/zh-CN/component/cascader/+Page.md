--- 
title: Cascader
lang: zh-CN
---

# Cascader

Cascader


## 基础用法

:::demo 
cascader/basic
:::

## OptionsUrl

:::demo 
cascader/options-url
:::



## RTL 适配

只要 cascader 所在容器处于 RTL 方向（任意祖先元素或 `html` 上设置 `dir="rtl"`，例如 `VkfForm dir="rtl"`）即生效。覆盖基础 / multiple / filterable / checkStrictly 等场景；弹层默认 teleport 到 body，由组件自动注入 `is-rtl` 类来翻向。

:::demo 
cascader/rtl
:::

## Cascader Props

|prop|type|default|description|
|-|-|-|-|
|[ElCascader](https://element-plus.org/zh-CN/component/cascader.html#cascader-%E5%B1%9E%E6%80%A7)| - | - | 参考 |
| :optionsUrl | string | - | a url which's response is options  |

## Cascader Emits
|name|argument|description|
|-|-|-|
|[ElCascader](https://element-plus.org/zh-CN/component/cascader.html#cascader-%E4%BA%8B%E4%BB%B6)| - |- |


