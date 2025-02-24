# FormItems 表单项

数据构建表单项

```ts
export interface BasicSource {
  templateType: string,
  templateIf?: string | boolean | (data: NormalObject) => boolean,
  templateProps?: NormalObject | (data: NormalObject) => any
}
```

## TemplateType

我们通过 `templateType` 决定渲染哪个组件。

:::demo
form-items/basic
:::


当你指明 `templateType` 后，借助 `TypeScript` 你将得到有用的编辑器提示

![image-20241125175031662](./+Page.assets/image-20241125175031662.png)


你所看到的 **对象中的其余字段** 都是 `templateType` 对应组件的属性。你可以查阅，组件的对应文档 [VkfRadio](../../component/radio/+Page.md#radio-props). 

默认可以使用的其他组件，在组件的 **Form 表单组件** 目录下， 可以自行探索。



## TemplateIf

你可以通过 `templateIf` 来便捷地控制表单项的 **显隐**。

它接受

+ boolean: 直接控制显隐
+ Function: 传入 `data` 参数(被约定是表单数据), 返回 `boolean` 控制显隐
+ string: 函数体，可使用入参 `data`。将通过 `new Function()` 转换为函数，执行返回 `boolean` 控制显隐。这在使用 `JSON` 配置表单时非常有用

:::demo
form-items/template-if
:::

:::warning
请谨慎开放 `templateIf` 字段字符串输入，不可信的用户输入可能会导致 `XSS` 攻击
:::

## TemplateProps 

用于在渲染时增强当前的表单项, 这在 **使用动态数据** 或 **根据数据渲染表单项** 时格外有用


:::demo
form-items/template-props
:::






## 下一步

`VkfForm` 内置的组件是基于  [ElementPlus](https://element-plus.org) 组件库构建的。你完全可以定制或者扩展自己表单组件，我将在 **Advanced 进阶** 中来说明这一点。

不过在此之前，我得先介绍一下如何**处理表单数据**。

[FormData 表单数据](../form-data/+Page.md)

