--- 
title: Types 类型
lang: zh-CN
---

# Types 类型

Types 类型


## About Source

```ts

import { __VkfTemplatesDefault } from '@vunk-form/components/templates-default'
import { __VkfTemplatesLayout } from '@vunk-form/components/templates-layout'
import { __VkfTemplatesElementPlus } from '@vunk-form/components/templates-element-plus'
import { NormalObject } from '@vunk/core'

export interface BasicSource {
  templateIf?: ((data: NormalObject) => boolean) | string | boolean,
  templateType?: string,
  templateProps?: NormalObject | AnyFunc
  class?: any
}


export type FormItemRendererSource<P extends string = string> = __VkfTemplatesDefault.Source<P>

export type AllTemplatesSource<P extends string = string> =
  __VkfTemplatesDefault.Source<P>
| __VkfTemplatesLayout.ElRowSource<AllTemplatesSource<P>> 
| __VkfTemplatesLayout.ElColSource<AllTemplatesSource<P>> 
| __VkfTemplatesLayout.VkfFlexSource<AllTemplatesSource<P>>
| __VkfTemplatesElementPlus.Source

```


