# Changelog 更新日志

## 2.0.0

+ [TemplatesMapbox] 移除组件
+ [Geoinput] 移除组件
+ [Form] 更新验证表单用例 [查看示例](../../component/form/+Page.md#验证表单)

+ [Select] fix: readonly 样式与 disable 样式区分  [查看示例](../../component/form/+Page.md#只读)

+ [TemplatesDefalut] `VkfInputLink` 从模板中移除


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
