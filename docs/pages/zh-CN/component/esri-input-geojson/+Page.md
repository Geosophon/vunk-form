--- 
title: EsriInputGeojson
lang: zh-CN
---

# EsriInputGeojson

EsriInputGeojson


## 基础用法

:::demo 
esri-input-geojson/basic
:::


## 自定义

:::demo 
esri-input-geojson/custom
:::

## EsriInputGeojson Props
|prop|type|default|description|
|-|-|-|-|
|viewComponent| Component | null | 地图组件 |
|:viewComponentAttrs| Object | {} | 地图组件属性 |
|:readonly| Boolean | undefined | 是否只读 |
|view| __esri.MapView | - | 地图实例, 用于在也页面中已有的地图中绘制 |
|:editTypes| EDIT_TYPE[]\|EDIT_TYPE | 'polygon' | 绘制类型 |
|:viewModelActiveFillSymbol| __esri.Symbol | - | 绘制图形填充样式 |
|:viewModelActiveLineSymbol| __esri.Symbol | - | 绘制图形线样式 |
|:viewModelActivePointSymbol| __esri.Symbol | - | 绘制图形点样式 |
|:modelValue| FeatureCollection<Geometry, any> | EMPTY_FEATURE_COLLECTION | 绘制图形值 |
|:multiple| Boolean | true | 是否绘制多个 |
|skipSave| Boolean | false | 是否跳过保存，直接同步值 |
|showMap| Boolean | false | 是否直接展示地图，默认在弹窗中 |
|dialogEdit| Boolean | true | 弹窗编辑按钮显隐 |
|dialogEditFullscreen| Boolean | true | 是否全屏弹窗 |
|dialogEditTitle| String | '绘制图斑' | 弹窗标题 |
|v-model:flying| Boolean | false | 地图 flyTo 信号 |
|layerIndex| Number | 100 | 图层层级 |

## EsriInputGeojson Slots
|name|arguments|description|
|-|-|-|
|custom| CustomSlotProps | FormItem UI 内容 |


:::details arguments
```ts
export interface CustomSlotProps {
  // 设置地图弹窗显隐
  setDialogShow: (show: boolean) => void

  // 跳转方法
  fly: AnyFunc

  // 当前绘制图形值
  modelValue: FeatureCollection<any, any>

  // 绘制图层
  layer: GraphicsLayer

  // props.showMap
  showMap: boolean
}
```
