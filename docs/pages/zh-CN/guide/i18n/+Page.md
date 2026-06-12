# I18n 国际化

`@vunk/form` 的国际化基于 `element-plus` 的 [Locale](https://element-plus.org/zh-CN/component/i18n.html) 机制。

组件内部的提示文案（如校验信息、操作按钮文字等）通过 `@vunk-form/locale` 提供多语言翻译包。


## 语言包

`@vunk-form/locale` 目前提供以下语言包：

| 语言 | 导入路径 |
| - | - |
| 简体中文 | `import { zhCn } from '@vunk-form/locale'` |
| English | `import { en } from '@vunk-form/locale'` |
| العربية (阿拉伯语) | `import { ar } from '@vunk-form/locale'` |


## 使用方式

将 `element-plus` 的语言包与 `@vunk-form/locale` 的语言包合并，传入 `ElConfigProvider` 即可。

```ts
import elZhCn from 'element-plus/es/locale/lang/zh-cn'
import { zhCn as vkfZhCn } from '@vunk-form/locale'

// 合并语言包
const locale = { ...elZhCn, ...vkfZhCn }
```

```vue
<ElConfigProvider :locale="locale">
  <VkfForm ... />
</ElConfigProvider>
```


## 切换语言

通过动态切换 `locale` 和 `dir` 属性，可以实现运行时多语言切换。切换到阿拉伯语时，设置 `dir="rtl"` 即可自动启用 RTL 布局。

:::demo
i18n/basic
:::


> 实际项目中，建议使用 [vue-i18n](https://vue-i18n.intlify.dev/) 等国际化库来管理语言包和切换逻辑。


## 自定义翻译

如果内置翻译不能满足需求，可以直接覆盖语言包中的字段：

```ts
import { zhCn } from '@vunk-form/locale'

const customZhCn = {
  ...zhCn,
  vkf: {
    ...zhCn.vkf,
    formItem: {
      ...zhCn.vkf.formItem,
      required: '{label}是必填项',
    },
  },
}
```


## 下一步

了解 RTL 布局支持，查看各组件的 RTL 用例：

[FormItem RTL](../../component/form-item/+Page.md#rtl-支持)
