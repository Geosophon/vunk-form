--- 
title: Radio 单选框
lang: zh-CN
---

# Radio 单选框

Radio 单选框


## 基础用法

:::demo 
radio/basic
:::



## Radio Props

|prop|type|default|description|
|-|-|-|-|
|[ElRadioGroup](https://element-plus.org/zh-CN/component/radio.html#radiogroup-api)| - | - | 参考 |
| :options | RadioProps[] | - | 选项  |
| :type | 'button'\|'default' | 'default' | 选项  |
| defaultModelValue | - | - | 如果没有 modelValue 会执行一次 'update:modelValue' 更新| 
:::details RadioProps
```ts
export interface RadioProps {
  border?: boolean
  name?: string
  size?: '' | 'default' | 'small' | 'large'
  disabled?: boolean
  value?: string | number | boolean
  label?: string
}
```
:::


## Radio Emits
|name|argument|description|
|-|-|-|
|[ElRadioGroup](https://element-plus.org/zh-CN/component/radio.html#radiogroup-events)| - |- |
