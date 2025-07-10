
# Form 表单

添加了 Renderer 渲染组件 的 [ElForm](https://element-plus.org/zh-CN/component/form.html#form-%E5%B1%9E%E6%80%A7)


prop `formItems` 作为 渲染数据



## 基础用法

:::demo 
form/basic
:::


## 验证表单

:::demo 
form/validate
:::


## 表单项布局

:::demo
form/layout
:::

```ts
export type LayoutProps = {
  /**
   * 如果开启 props.layout，那么
   * span 将生效
   * 1-24 之间的数字
   */
  span?: number,

  /**
   * layout 配置
   */
  templateLayout?: TemplateLayout
}

export interface TemplateLayout extends VueComponentPropsType<typeof ElCol> {
  /**
    * 默认情况下仅在 templateIf 为 true 才给予空间
    * 开启 allowEmpty, 不管 fromItem 渲染与否都给予空间
    */
  allowEmpty?: boolean
}

```


## 自定义布局

:::demo 
form/layout2
:::





## 自定义

:::demo 
form/custom/index
>>>subs
[form/custom/select-group, form/custom/types]
>>>
:::

## 只读

:::demo 
form/readonly/index
:::

<!-- ## 表单嵌套

:::demo
form/nest/index
::: -->


## 全局模板

:::demo
form/inherit-templates/index
>>>subs
[form/inherit-templates/layout, form/inherit-templates/types]
>>>
:::



## Form Props

:::props
>>>leading
|[ElForm](https://element-plus.org/zh-CN/component/form.html#form-%E5%B1%9E%E6%80%A7) | - | - |见 ElForm 可用 props|
>>>
form/src/ctx.ts
:::



## Form Emits

|name|arguments|description|
|-|-|-|
|[ElForm](https://element-plus.org/zh-CN/component/form.html#form-%E4%BA%8B%E4%BB%B6)| - |见 ElForm 可用 emits|
|setData|SetDataEvent|修改data|

## Form Slots

|name|arguments|description|
|-|-|-|
|rendererTemplate| - | 可以通过 [FormItemRendererTemplate](./form-item-renderer.md#formitemrenderertemplate-props) 扩展 渲染模板 |
|default| - | FormItemRenderer 之后, ElForm default slot 内容 |

## Form Provides

|name|type|description|
|-|-|-|
| elFormRef | Ref<InstanceType\<typeof ElForm>>  | `ElForm` 实例 |
