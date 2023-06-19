--- 
title: Geoinput 地信输入框
lang: zh-CN
---

# Geoinput 地信输入框

Geoinput 地信输入框


## 基础用法

:::demo 
geoinput/basic
:::

## 扩展地图

:::demo
geoinput/map/index
:::


## Save

:::demo 
geoinput/save
:::

## Geoinput Props

|prop|type|default|description|
|-|-|-|-|
|VkfInput| - | - |见 VkfInput 可用 props. <br> omit:['inputSlots','readonly','modelValue']|
|v-model*| FeatureCollection | EMPTY_FEATURE_COLLECTION | 表单填写数据 |
|:readonly | boolean | false | 控件只读 （隐藏所有编辑） |
|:showMap | boolean | true | 是否展示绘制地图 |
|mapCenter | LngLatLike | [120, 30] | 地图初始化中心点 |
|[:editStyless](https://github1s.com/mapbox/mapbox-gl-draw/blob/main/src/lib/theme.js) | __VmControlDraw.StyleLayer[] | - | 控制地图绘制样式 |
|:dialogEdit| boolean | true | 是否启用弹窗绘制 |
|:dialogEditTitle| string | '绘制图斑' | 编辑弹窗标题 |
|:dialogEditFullscreen| string | false | 编辑弹窗是否全屏 |
|:editControls | string[] | ['trash'] | 绘制相关控件 |
|:editTypes| string[] \| string | 'polygon' | 绘制要素类型 |
|:multiple | boolean | true | 可否输入多个要素 |
|:slots | { map: Func } | - | 插槽 |
|:spikSave | boolean | - | 是否跳过保存操作 |

## Geoinput Emits

|name|arguments|description|
|-|-|-|
|editUpdate| __VmControlDraw.UpdateEvent | 编辑修改要素 |


## Geoinput Slots

|name|arguments|description|
|-|-|-|
|map|-|地图内容 `slot` in the `VmMap`|

