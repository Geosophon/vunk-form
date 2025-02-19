# Fieldset

新建组件 VkfFieldset 可用于包裹 VkfFormItem 组件

## Why

- ElForm 表单嵌套，会导致表单验证隔离，无法一次性验证所有表单项
- ElForm 中 props.labelWidth 设置为 auto, 对所有表单项label生效，无法实现局部 auto

## TODO

- [ ] labelWidth 为 auto 时，内部 formItem label 宽度自适应