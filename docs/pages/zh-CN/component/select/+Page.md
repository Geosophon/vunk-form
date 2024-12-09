--- 
title: Select 选择器
lang: zh-CN
---

# Select 选择器

[ElSelect](https://element-plus.org/zh-CN/component/select.html) With [FormItem](./form-item.md)

## 基础用法

:::demo 
select/basic
:::

## UrlOptions

:::demo 
select/url-options
:::

## Stringify

:::demo
select/stringify
:::


## Select Props

|prop|type|default|description|
|-|-|-|-|
|[FormItem](./form-item.md#formitem-props) | - | - |见 FormItem 可用 props|
|[ElSelect](https://element-plus.org/zh-CN/component/select.html#select-%E5%B1%9E%E6%80%A7)| - | - | 参考 |
| :options | VueComponentPropsType\<typeof ElOption\>[] | - | 参考 [ElOption](https://element-plus.org/zh-CN/component/select.html#option-api) |
| :optionsUrl | string | - | a url which's response is options  |
| :selectSlots | __SelectSlots | - | ElSelect 插槽 |
| :stringify | boolean | false | multiple: true 下，是否将选中的值转为字符串  |
| defaultModelValue | - | - | 若 modelValue为 undefined, 执行 'update:modelValue'赋予默认值 |

## Select Emits
|name|argument|description|
|-|-|-|
|[ElSelect](https://element-plus.org/zh-CN/component/select.html#select-%E4%BA%8B%E4%BB%B6)| - |- |

