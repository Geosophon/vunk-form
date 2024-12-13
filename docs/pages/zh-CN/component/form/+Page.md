
# Form 表单

添加了 Renderer 渲染组件 的 [ElForm](https://element-plus.org/zh-CN/component/form.html#form-%E5%B1%9E%E6%80%A7)


prop `formItems` 作为 渲染数据



## 基础用法

:::demo 
form/basic
:::

## 表单项布局

:::demo
form/layout
:::


## 自定义布局

:::demo 
form/layout2
:::




## 验证表单

:::demo 
form/validate
:::

## 管理数据

:::demo 
form/manager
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

## 表单嵌套

:::demo
form/nest/index
:::


## Form Props

|prop|type|default|description|
|-|-|-|-|
|[ElForm](https://element-plus.org/zh-CN/component/form.html#form-%E5%B1%9E%E6%80%A7) | - | - |见 ElForm 可用 props|
|data| Object | {} | 表单填写数据 |
|formItems| Array | [] | 渲染表单项数据|
|elRef| Func\<InstanceType\<typeof ElForm>> | - | 获取 ElFormRef |
| layout | boolean | false | 若为true, 开启布局, `formItem` 中的`span`将生效 |
| rowSource | RowProps | - | layout 为 true 时,  el-row 添加额外属性 |
| colSource | ColProps | - | layout 为 true 时,  el-col 添加额外属性 |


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
