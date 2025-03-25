--- 
title: FormItemRenderer
lang: zh-CN
---

# FormItemRenderer

FormItemRenderer



## FormItemRenderer Props

|prop|type|default|description|
|-|-|-|-|
|:source|RendererTreeData[] | []|渲染数据源|
|templateInstances?|Record\<string, ComponentInternalInstance>|-|在特殊情况下, 可传入作为template数据集|
|k?|(string\|number)[]|-|在递归调用的情况下 标记当前 source 相对于 原source，所处的位置|


:::details TS

```ts
export interface RendererTreeData {

  /**
   * @description 渲染的组件
   */
  templateType?: string,

  /**
   *  @description 条件渲染
   */
  templateIf?: string | ((e: NormalObject) => boolean) | boolean


  /**
   * @description 渲染时提供给组件的 props
   */
  templateProps?: NormalObject | ((e: NormalObject) => NormalObject)

  /**
   * @description 当被 Information 渲染时, 提供的 props
   * 
   */
  informationProps?: NormalObject | ((e: NormalObject) => NormalObject)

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
|default|DefaultSlotArguments|template内容|

```ts 
type RendererTreeData = __VkfFormItemRenderer.RendererTreeData

// 内置字段
type InternalField = 'templateType' | 'templateIf' | 'informationProps' | 'templateProps' | 'inputEffect'

export interface DefaultSlotArguments {

  raw: RendererTreeData

  /**
   * 根据 templateIf 生成的控制显隐事件
   */
  templateIf: (e: NormalObject) => boolean 


  /**
   * 当前表单项的数据，排除渲染占用字段
   */
  props: Omit<RendererTreeData, InternalField>


  /**
   * 提供给 Information 组件的 props
   */
  informationProps: NormalObject

  /**
   * 当前表单项，在整个 formItems 中的位置
   */
   k: (string|number)[]


  /**
   * FormItemRenderer 便于子组件使用
   */
  Renderer: typeof VkfFormItemRenderer

  /**
   * 对应的表单数据（如果formItem提供prop)
   */
  value?: never

  /**
   * 更新表单数据（如果formItem提供prop)
   */
  input?: (v: any) => void


  /**
   * input 执行后的副操作
   */
  inputEffect?: (v: any, e: InputEffectContext) => void



  /**
   * 从表单数据中获取对应的值
   */
  getDataValue: (key: MaybeArray<number | string>) => any

  /**
   * 更新表单数据
   */
  emitSetData: (e: SetDataEvent) => void

}

```
