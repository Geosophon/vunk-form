---
name: vunk-form
description: "@vunk/form 是一套动态表单渲染引擎，核心是使用数据（JSON/Config）来渲染表单项，支持类型安全、动态显隐和数据联动。在需要构建表单时使用。"
metadata:
  author: vunk
  version: "2026.01.29"
---

# @vunk/form

> @vunk/form 是一套基于 Vue 3 和 Element Plus 的数据驱动型表单渲染引擎。

通过定义 `formItems` 配置数组来构建复杂表单。这种方式保持了数据的单一来源，大幅减少了模板代码，并提供了完整的 TypeScript 类型支持。

## 核心参考 (Core References)

| 主题 | 描述 | 参考文档 |
|-------|-------------|-----------|
| 基础安装 | 定义表单项与数据绑定 | [basic](references/basic.md) |
| 数据流 | 使用 `:data` 和 `@set-data` 处理更新 | [basic](references/basic.md) |

## 功能特性 (Features)

| 主题 | 描述 | 参考文档 |
|-------|-------------|-----------|
| 动态显隐 | 使用 `templateIf` 实现表单项的动态展示控制 | [visibility](references/visibility.md) |
| 副作用/联动 | 使用 `inputEffect` 处理字段间的联动逻辑 | [side-effects](references/side-effects.md) |
| 表单验证 | 集成 ElForm 实例进行基于规则的表单校验 | [validation](references/validation.md) |

## 内置组件 (Built-in Components)

| templateType | 描述 |
|--------------|-------------|
| `VkfInput` | 标准文本输入框 |
| `VkfSelect` | 下拉选择器 |
| `VkfDatePicker` | 日期/时间选择器 |
| `VkfInputNumber` | 数字输入框 |
| `VkfSwitch` | 开关 |
| `VkfRadio` / `VkfCheckbox` | 单选/多选框 |
| `VkfCascader` | 级联选择器 |
| `VkfSlider` | 滑块 |
| `VkfInputTag` | 标签输入框 |

## 核心建议 (Key Recommendations)

- **使用 `:data` 配合 `@set-data="setData(formData, $event)"`** 以确保可预测的单向数据流。
- **将 `formItems` 提取到独立的配置文件中** (例如 `user-form-items.ts`)，提高可复用性。
- **优先使用函数式的 `templateIf`** 而非字符串表达式，以获得最佳的类型提示。
- **使用 `el-ref` 配合 `useDeferred`** 来获取底层的 ElForm 实例进行校验。
- **支持嵌套路径**：`prop` 可以定义为数组形式（例如 `['config', 'timeout']`）来处理深层对象数据。
- **自定义扩展**：当内置组件无法满足需求时，可通过组件注册机制扩展 `templateType`。
