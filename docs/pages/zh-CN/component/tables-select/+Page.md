--- 
title: TablesSelect
lang: zh-CN
---

# TablesSelect

[Select](../select/+Page.md)  With [TablesV1Checkbox](https://eralchen.github.io/vunk-plus/zh-CN/component/tables-v1-checkbox) 


## Basic

:::demo 
tables-select/basic
:::

## Dialog

:::demo
tables-select/dialog
:::


## GetRows

在UI中展示的 label 是通过对象的 `labelField` 属性来获取的。

如果你在使用这个组件的时候，只知道 `oidField` 的值(通常在回显的情况下)。那么你可以通过传入 `getRows` 函数来补全对象的信息。

它接受一个 `oidField`**对应值** 的数组，期待返回一个完整的对象数组。

得益于此, 你可以使用 prop `stringify` , 使用字符串来表达选中的数据。

:::demo
tables-select/get-rows
:::

:::warning
如果使用 `stringify`, 需要确保  `oidField`**对应值** 类型为 `string`
:::


## Multiple

:::demo
tables-select/multiple
:::


## TablesSelect Props

:::props
>>>leading
|[FormItem](./form-item.md#formitem-props) | - | - |见 FormItem 可用 props|
|[TableV1Checkbox](https://eralchen.github.io/vunk-plus/zh-CN/component/tables-v1-checkbox) | - | - | 见 TableV1 可用 props |
>>>
tables-select/src/ctx
:::


## TablesSelect Slots

| name | argumets | description |
|------|----------|-------------|
| dialog | - |  弹窗中的内容 于表格上 |

