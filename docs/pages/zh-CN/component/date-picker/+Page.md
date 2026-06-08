--- 
title: DatePicker
lang: zh-CN
---

# DatePicker

DatePicker


## 基础用法

:::demo 
date-picker/basic
:::

## RTL 适配

只要 date-picker 所在容器处于 RTL 方向（任意祖先元素或 `html` 上设置 `dir="rtl"`，例如 `VkfForm dir="rtl"`）即生效。覆盖 date / datetime / daterange / datetimerange / week / month / year / dates 等所有变体；弹层默认 teleport 到 body，由组件自动注入 `is-rtl` 类来翻向（详见 `cascader-panel` 之外的 `date-picker-panel.css`）。

:::demo 
date-picker/rtl
:::

## DatePicker 其他
