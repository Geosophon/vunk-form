---
title: '更新日志'
lang: zh-CN
---

<style scoped lang="scss">
@at-root .hero-content {
  padding: 32px;
}
</style>

# 更新日志

## 1.1.65
+ 【fix】组件`upload plus`: 修复断点续传

## 1.1.64

+【feat】组件`upload plus`: 新增多文件上传示例

## 1.1.63
+ 【fix】组件`upload`: `prop: preview` 生效

## 1.1.48
+ 组件`Form`: 开启 `layout` 下,  `templateIf` 结果为 `false` 时, 不会占用布局

## 1.1.24
+ 添加组件 `EsriInputGeojson`

## 1.1.20
+ 添加组件 `Slider`

## 1.1.13
+ `Form` 默认装配 `TemplatesLayout`

## 1.1.12
+ 添加组件 `UploadPlus`
+ 依赖 `@vunk/core > 0.0.0-alpha.91`


## 1.1.5
+ `shared/rules`: 添加表单正则验证预设
+ 依赖 `@vunk/core > 0.0.0-alpha.84`


## 1.1.1
+ 添加 `mapbox` 相关地图绘制控件

## 1.0.0
+ `FormItemRendererTemplateDefault` 修改为 `TemplatesDefault` 
+ `FormItemRendererTemplateLayout` 修改为 `TemplatesLayout`
+ `FirtEp` 修改为 `TemplatesElementPlus`
+ `element-plus` 依赖 `v2.3.6`
+  单个`source`类型引用路径变更, 如: `VkfInputSource` => `__VkfInput.Source`
+ `LinkInput` => `InputLink`
+ 删除 `createDefaultSlots`
   ```ts
   // 如有需要, 请自行添加
   export const createDefaultSlots = <T>(o: T | T[]) => {
      return {
        default: Array.isArray(o) ? o : [
          o,
        ],
      }
    }
   ```
+ 删除 `defaultRendererSource`

## 0.0.1-alpha.44
+ `useComputedReadonly`: 修复 readonly 计算属性响应式

## 0.0.1-alpha.43
+ 组件`FormItemRendererTemplateLayout`: 删除样式 `.vkf-flex > .el-form-item`

## 0.0.1-alpha.42
+ select 初始化选中

## 0.0.1-alpha.34
+ element-plus -> 2.2.18

## 0.0.1-alpha.24
+ 组件 `Select` fixed Icon direction

## 0.0.1-alpha.22
+ 组件 `Form` 添加 (prop) `readonly`

## 0.0.1-alpha.20
+ `shared` 添加 (var) `defaultRendererSource`

## 0.0.1-alpha.19
+ 组件 `Checkbox` 添加 (prop) `defaultModelValue`

## 0.0.1-alpha.18
+ 修复生产环境下类型

## 0.0.1-alpha.17
+ 渲染数据源 添加 (templateType) `VkfColorPicker` 

## 0.0.1-alpha.16
+ 渲染数据源 添加 (templateType) `VkfUpload` 

## 0.0.1-alpha.15
+ 渲染数据源 添加 (templateType) `VkfRadio`、`VkfCheckbox` 

## 0.0.1-alpha.14
+ `FormItemRendererTemplate` 插槽参数 `isShow` => `templateIf`

## 0.0.1-alpha.13
+  组件 `Select` 修复 (prop) `multiple`: 动态切换

## 0.0.1-alpha.12
+  组件 `Input` 补全 (prop) `rows`

## 0.0.1-alpha.11
+ 渲染数据源 添加 (field) `templateIf` 

## 0.0.1-alpha.9
+ 组件 `Switch` 添加 (prop) `defaultModelValue` 
