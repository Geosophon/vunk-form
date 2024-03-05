--- 
title: GeoinputRead 地信只读
lang: zh-CN
---

# GeoinputRead 地信只读

GeoinputRead 地信只读



## 基础用法

:::demo 
geoinput-read/basic
:::


## editStyles

:::demo 
geoinput-read/editStyles
:::

## showMap

:::demo
geoinput-read/showMap
:::


## Custom

:::demo 
geoinput-read/custom
:::



## GeoinputRead props
|prop|type|default|description|
|-|-|-|-|
|VkfInput| - | - |见 VkfInput 可用 props. <br> omit:['inputSlots','readonly','modelValue']|
|:modelValue*| FeatureCollection | EMPTY_FEATURE_COLLECTION | 表单填写数据 |
|[:editStyles](https://github1s.com/mapbox/mapbox-gl-draw/blob/main/src/lib/theme.js) | __VmControlDraw.StyleLayer[] | - | 控制地图绘制样式 |
|:editTypes| string[] \| string | 'polygon' | 绘制要素类型 |
