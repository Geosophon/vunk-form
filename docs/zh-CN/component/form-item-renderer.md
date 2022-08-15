--- 
title: FormItemRenderer
lang: zh-CN
---

# FormItemRenderer

FormItemRenderer


## 基础用法

见 [FormItemRendererTemplateDefault](./form-item-renderer-template-default.md)

## FormItemRenderer Props
|prop|type|default|description|
|-|-|-|-|
|:source|RendererTreeData[] | []|渲染数据源|
|templateInstances?|Record\<string, ComponentInternalInstance>|-|在特殊情况下, 可传入作为template数据集|
|k?|(string\|number)[]|-|在递归调用的情况下 标记当前 source 相对于 原source，所处的位置|


:::details TS

```ts
export interface RendererTreeData {
  templateType?: string, // 依此渲染对应 VkfFormItemRendererTemplate 
  templateSlots?: any // templateType不存在 templateSlots.default 中的数组将继续渲染 
  templateIf?: string | ((e: NormalObject) => boolean) | boolean
  [k: string]: any
}
```

:::

## FormItemRenderer Slots
|name|arguments|description|
|-|-|-|
|default|-|扩展FormItemRendererTemplate|


## FormItemRendererTemplate Props
|prop|type|default|description|
|-|-|-|-|
|type*|string|-|模板类型|


## FormItemRendererTemplate Slots
|name|arguments|description|
|-|-|-|
|default|DefaultArguments|template内容|

```ts 
type DefaultArguments =  {
 raw: RendererTreeData,
 data: Omit<RendererTreeData, 'templateType' | 'templateSlots'>
 k: (string|number)[]
 Renderer: FormItemRenderer
 templateIf: (e?: NormalObject) => boolean // 根据 templateIf 生成的控制显隐事件
}
```
