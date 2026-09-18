--- 
title: Upload 上传
lang: zh-CN
---

# Upload 上传

Upload 上传


## 基础用法

:::demo 
upload/basic
:::


## readonly

:::demo 
upload/readonly
:::

## RTL 适配

只要 upload 所在容器处于 RTL 方向（任意祖先元素或 `html` 上设置 `dir="rtl"`，例如 `VkfForm dir="rtl"`）即生效。覆盖 text / picture / picture-card / readonly 等场景。

:::demo 
upload/rtl
:::

## progress

:::demo 
upload/progress/index
>>>subs
[upload/progress/api]
>>>
:::


## HttpRequest

:::demo 
upload/http-request/index
>>>subs
[upload/http-request/upload/src/index, upload/http-request/upload/src/ctx, upload/http-request/upload/src/types]
>>>
:::

## 文件预览

点击预览按钮，在弹窗中通过 `VkFileViewer` 预览上传的文件。

:::demo 
upload/preview
:::




## Upload Props

:::props
>>>leading
|[FormItem](./form-item.md#formitem-props) | - | - |见 FormItem 可用 props|
|[Upload](https://element-plus.org/zh-CN/component/upload.html) | - | - | 见 Upload 可用 props |
>>>
upload/src/ctx
:::
