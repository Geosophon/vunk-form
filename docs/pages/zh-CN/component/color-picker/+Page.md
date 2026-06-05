--- 
title: ColorPicker 取色器
lang: zh-CN
---

# ColorPicker 取色器

ColorPicker 取色器


## 基础用法

:::demo 
color-picker/basic
:::

## RTL 适配

只要 color-picker 所在容器处于 RTL 方向（任意祖先元素或 `html` 上设置 `dir="rtl"`，例如 `VkfForm dir="rtl"`）即生效。覆盖基础 / showAlpha / predefine 等场景；弹层默认 teleport 到 body，由组件自动注入 `is-rtl` 类来翻向。

:::demo 
color-picker/rtl
:::

## ColorPicker 取色器 其他
