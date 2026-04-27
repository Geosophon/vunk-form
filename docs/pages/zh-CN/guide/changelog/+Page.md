# Changelog 更新日志

## 2.18.0

+ [Locale] 新增 package `@vunk-form/locale`: 提供 vunk-form 语言包片段，可与 Element Plus locale 合并后交给 `ElConfigProvider` 控制
+ [Composables] feat: 新增 `@vunk-form/composables/element-plus` 下的 `useLocale()`, 提供带 fallback 的 `tr()` 翻译方法
+ [DialogInputCollection] feat: 默认操作文案、删除确认和弹窗按钮支持 `ElConfigProvider` 国际化 [查看示例](../../component/dialog-input-collection/+Page.md#configprovider-locale)
+ [Components] feat: Upload、UploadPlus、DownloadPlus、InputCollection、InputLink、DatePickerRange、TablesSelect、VarDatetimePicker、EsriInputGeojson、FormItem 等默认文案接入国际化

## 2.17.0

+ [TimePicker] 新增 component [VkfTimePicker](../../component/time-picker/+Page.md): 时间选择组件

## 2.16.8

+ [Select] fix: 继承 ElSelect 的 props、emit
+ [Select] fix: prop `props` 未生效 

## 2.16.4

+ [InputFile] fix: 添加 prop `slots` 用于自定义上传组件的 slot

## 2.16.3

+ [Upload] feat: 添加 prop `slots` 用于自定义上传组件的 slot

## 2.16.2

+ [Radio] feat: 添加 slot `option` 用于自定义选项渲染
+ [Radio] feat: 添加 prop `type` 支持 'card' 类型的单
+ [Dialog] fix: 打开 Dialog 时调用 `clearValidate()` 而非 `resetFields()`
+ [Select] fix: Option props 按需绑定

## 2.16.1

+ [Select] feat: 添加 prop `optionChildrenProp` 用于支持树形结构的 options 数据
+ [Select] feat: 添加 slot `footer` 用于自定义下拉列表底部内容

## 2.16.0

+ [InputFile] 新增 component [VkfInputFile](../../component/input-file/+Page.md): 文件上传组件

## 2.15.0

+ [Dialog] 新增 component [VkfDialog](../../component/dialog/+Page.md): 一个更适合表单场景的 Dialog 组件

## 2.14.21

+ [FormItem] feat: 添加 prop `defaultModelValue`: 若 modelValue 为 undefined, 执行 'update:modelValue' 赋予默认值 [查看示例](../../component/form-item/+Page.md#defaultmodelvalue)

## 2.14.4

+ [CardInputCollection] feat: prop `formItems` 转为 `columns` prop, 和 [InputCollection](../../component/input-collection/+Page.md) 保持一致
+ [CardInputCollection] fix:  `update:modelValue` 注册

## 2.14.1

+ [InputArray] 新增 component [InputArray](../../component/input-array/+Page.md): 数组输入组件

## 2.13.0

+ types: 取消 `FormItem<P>` prop 的 `string` 类型限制

## 2.12.2

+ [DialogInputCollection] 新增 component [DialogInputCollection](../../component/dialog-input-collection/+Page.md): 弹窗式输入集合

## 2.11.0
+ [FormsProvider] 新增 component [FormsProvider](../../component/forms-provider/+Page.md): 用于管理多个表单的状态和验证

## 2.10.3

+ [EditableText] feat : 添加 prop `textProps` 用于设置文本属性

## 2.10.0

+ [EditableText] 新增 component [EditableText](../../component/editable-text/+Page.md): 可编辑文本组件


## 2.9.0

+ [Form]: feat: FormItem 中添加字段 `templateLayout`, 用于控制表单项的布局细节


## 2.8.0

+ [FormItemRenderer]: [InputEffect](../input-effect/+Page.md) 允许您在表单项的值发生改变时，执行一些副操作



## 2.7.1

+ [InformationCollection] feat: 添加 prop `typeRender` 
  用于渲染单个 `tag` 样式


## 2.7.0

+ [FormItemRenderer] feat: 添加字段 `informationProps` 一个给 `Information` 组件预留的字段。 [DefaultSlotArguments](../../component/form-item-renderer/+Page.md#formitemrenderertemplate-slots) 

+ [Information] feat: 以 [InformationTemplatesDefault](../../component/information/+Page.md#default) 作为默认模板

+ [InformationConllection] 新增 component [InformationCollection](../../component/information-collection/+Page.md): 展示 `NormalObject[]` 的一种方式

+ [InformationTag] pref: `TagInformation` 组件重命名为 [InformationTag](../../component/information-tag/+Page.md)


## 2.6.0

+ [InputTag] 新增 component [InputTag](../../component/input-tag/+Page.md): 标签输入框

+ [TemplatesDefault] feat: `InputTag` 组件添加到默认模板中

## 2.5.8

+ [InputCollection] feat: 添加 prop `defaultItemValue` 用于设置新增 Row 的默认值

## 2.5.5

+ [CardInputCollection] 添加 slot `options` 用于自定义操作按钮

## 2.5.4

+ [FormItemRenderer] feat: 在渲染时提供属性 [templateProps](../form-items/+Page.md#templateprops) 用于增强表单项。

## 2.5.3

+ [Cascader] feat: 添加 prop `cascaderRef` 用于获取 Cascader 实例

## 2.5.2

+ [Cascader] feat: 添加 prop `cascaderSlots` 用于自定义 Cascader 的 slot

+ [InputCollection] feat: 添加 prop `defaultExpandAll` 用于控制 InputCollection 的展开行是否默认展开


## 2.5.1

+ [Fieldset] feat: 添加 prop `labelPosition` 用于控制 Fieldset 下的表单项的 labelPosition

+ [InputCollection] feat: 展开区表单项 label-position 默认为 `right`, 不随 ElForm 的 label-position 

+ [FormItem] feat: 添加 slot `labelActions` 用于在 label 后添加操作按钮


## 2.5.0

+ [Fieldset] 新增 component [Fieldset](../../component/fieldset/+Page.md): 分组表单项

+ [Information] 新增 component [Information](../../component/information/+Page.md): 信息展示组件

+ [TagInformation] 新增 component [TagInformation](../../component/information-tag/+Page.md): 展示 `NormalObject` 的一种方式

+ [InputCollection] feat: `__VkfInputCollection.Column` 的 `expandVisible`属性, 可让表单项展示在展开行中

## 2.4.0

+ [Form]: 删除 `inheritTemplates` 属性, 现在渲染时会逐级向上查找模板


## 2.3.3

+ [TablesSelect] fix: 现在属性可以继承到 `FormItem` 元素上

## 2.3.2

+ [Form] fix: 修复 `Form` 下 `TemplateInstancesProvider` 无法继承模板的问题


## 2.3.1

+ [ApiTablesSelect]  新增 component [ApiTablesSelect](../../component/api-tables-select/+Page.md): 传入 readApi 接口来快速构建 TablesSelect 

## 2.2.2


+ [CardInputCollection] fix: 修复类型

+ [TablesSelect] feat: 添加 `slot` `dialog` [查看示例](../../component/tables-select/+Page.md#dialog)

## 2.2.1

+ [CardInputCollection] 新增 component `CardInputCollection`: 卡片式输入集合 [查看示例](../../component/card-input-collection/+Page.md)



## 2.1.0

+ [TablesSelect] 新增 component [TablesSelect](../../component/tables-select/+Page.md): `Select` With [TablesV1Checkbox](https://eralchen.github.io/vunk-plus/zh-CN/component/tables-v1-checkbox) 



## 2.0.2

+ [FormItemRenderer] feat: 渲染引擎更新 [v2 迁移指南](../v2-migration/+Page.md)


+ [Select] fix: readonly 样式与 disable 样式区分  [查看示例](../../component/form/+Page.md#只读)


+ [FormItemRendererTemplate] feat: `slots.default` 插槽参数 `data` 重命名为 `props`

+ [Form] feat: 添加 prop `inheritTemplates`: 是否继承父级模板 [全局模板示例](../../component/form/+Page.md#全局模板)

+ [Form] docs: 更新验证表单用例 [查看示例](../../component/form/+Page.md#验证表单)

+ [TemplatesMapbox] pref: 移除组件
+ [Geoinput] pref: 移除组件
+ [TemplatesDefalut] pref: `VkfInputLink` 从模板中移除


## 1.4.12

+ [Form] fix: 修复多表单嵌套时，表单项渲染异常


## 1.4.11
+ [FormItem] fix: 现在label为空时，* 号将不会显示
+ [FormItem] fix `labelTip`: 修复使用过气语法导致的 warning


## 1.4.10

+ [FormItem] element-plus >= 2.7.7 已支持 FormItem labelPosition 属性。你可以单独控制某个表单项的 labelPosition [查看示例](../../component/form-item/+Page.md#labelposition)

+ [FormItem] 添加 prop `formItemTip`: 在表单下方的提示信息 [查看示例](../../component/form-item/+Page.md#formitemtip)

+ [FormItem] 添加 prop `formItemTipClass`: formItemTip 的样式类

+ [FormItem] 添加 prop `labelTip`: 在 label 后面的提示信息 [查看示例](../../component/form-item/+Page.md#labeltip)

## 1.4.9

+ [Select] 添加 prop `stringify`: multiple: true 下，是否将选中的值转为字符串

+ [Select] 添加 prop `defaultModelValue`: 若 modelValue为 undefined, 执行 'update:modelValue' 赋予默认值
