# FormItems 表单项

数据构建表单项

```ts
export interface BasicSource {
  templateType: string,
  templateIf?: string | boolean | (data?: NormalObject) => boolean,
}
```

## TemplateType

我们通过 `templateType` 决定渲染哪个组件

:::demo
form-items/basic
:::



![image-20241125175031662](./+Page.assets/image-20241125175031662.png)
