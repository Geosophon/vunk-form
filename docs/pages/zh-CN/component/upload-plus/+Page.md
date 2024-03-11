


# UploadPlus

时空智子分片上传组件

优先登录


## 登录

api init

```ts
import { restFetch } from '@skzz/platform/shared/fetch/platform'
import { restFetch as publicRestFetch } from '@skzz/platform/shared/fetch/public'

restFetch.baseURL = import.meta.env.VITE_BASE_API
publicRestFetch.baseURL = import.meta.env.VITE_BASE_URL + '/data'
```

:::demo 
upload-plus/by-password/index

:::

## 上传

:::demo
upload-plus/basic
:::

## Multiple

:::demo
upload-plus/multiple
:::

## Download

:::demo
upload-plus/download
:::


## UploadPlus 其他
