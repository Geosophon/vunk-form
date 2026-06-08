--- 
title: TimePicker
lang: zh-CN
---

# TimePicker

TimePicker


## 基础用法

:::demo 
time-picker/basic
:::

## RTL 适配

time-picker 的 RTL 处理复用 date-picker 的逻辑：
- 弹层 placement 自动镜像（`bottom-start ↔ bottom-end`，`left ↔ right` 等）
- 弹层内部元素通过 `.el-popper.is-rtl` 规则翻向（箭头位置、分隔线方向、左右面板布局、时间标签位置等）
- 触发器文字对齐和 range 图标浮动由 date-picker 侧规则统一处理

:::demo 
time-picker/rtl
:::

## TimePicker 其他
