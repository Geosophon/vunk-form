# @vunk/form

> 基于 Vue 3 + Element Plus 的**动态表单渲染引擎**：用数据描述表单，而不是写模板。

[在线文档](https://geosophon.github.io/vunk-form/zh-CN/guide/start/introduction) · [组件总览](https://geosophon.github.io/vunk-form/zh-CN/component/basic/form/) · [更新日志](https://geosophon.github.io/vunk-form/zh-CN/guide/changelog)

## 是什么

传统写法里，一个表单项 = 一段模板。字段一多、要按权限/状态动态增删时，模板就变成一堆 `v-if`。

`@vunk/form` 把「表单项」变成一条**数据**：

```ts
const formItems: __VkfForm.FormItem[] = [
  { label: '用户', prop: 'username', required: true, templateType: 'VkfInput' },
  { label: '密码', prop: 'password', templateType: 'VkfInput' },
]
```

`templateType` 决定这一项用哪个组件渲染，剩下的交给引擎。于是表单可以来自 JSON、来自数据库、来自后端接口——多类型表单、用户自定义表单、低代码配置这些场景才成立。

## 特性

- **数据驱动**：`FormItem[]` → 完整表单，字段可运行时增删、可持久化成 JSON
- **模板体系**：`templateType` 映射渲染组件，内置 `VkfInput` / `VkfSelect` / `VkfDatePicker` 等一批模板，也支持注册自定义模板
- **组合与嵌套**：`input-collection`、`information-collection`、`card-input-collection`、`collapse`、`fieldset` 等容器，把复杂表单拆成块
- **渲染器分层**：`information` / `information-renderer` / `information-templates-default` 提供「只读态渲染」能力，同一份数据结构既能编辑也能展示
- **校验与联动**：基于 Element Plus 的 rules，叠加 `required`、显隐依赖等声明式配置
- **扩展组件**：Monaco 编辑器、Vditor 富文本、文件分片上传/下载、ArcGIS GeoJSON 输入、表格内编辑（`tables-select` / `api-tables-select`）等
- **AI 表单**：`ai-provider` 支持用大模型生成/填充表单结构
- **多包拆分**：`components` / `composables` / `locale` / `icons` / `shared` 独立发布，按需引用

## 安装

```bash
pnpm add @vunk/form @vunk/core element-plus
```

`@vunk/core` 提供 `setData`、`RestFetch`、`VkDuplex` 等基础能力，是运行时的必要依赖。

## 快速开始

```vue
<script lang="ts" setup>
import { ref } from 'vue'
import { setData } from '@vunk/core'
import { VkfForm, __VkfForm } from '@vunk/form'
import '@vunk/form/index.css'

const data = ref({})
const formItems: __VkfForm.FormItem[] = [
  { label: '用户', prop: 'username', required: true, templateType: 'VkfInput' },
  { label: '密码', prop: 'password', templateType: 'VkfInput' },
]
</script>

<template>
  <VkfForm
    :label-width="60"
    :data="data"
    :form-items="formItems"
    @set-data="setData(data, $event)"
  />
</template>
```

## 本地开发

```bash
pnpm install        # 安装依赖（postinstall 会执行各子包的 stub）
pnpm dev            # 启动文档站（= pnpm docs:dev）
pnpm docs:build     # 构建文档站到 docs/dist/client
pnpm build          # 构建全部子包
```

其他脚本：

| 脚本 | 说明 |
| --- | --- |
| `pnpm cc` | 脚手架：新建组件 |
| `pnpm ccd` | 脚手架：新建组件文档 |
| `pnpm run:task` | 运行 `scripts/task.ts` 里的自定义任务 |
| `pnpm publish` | 走 `scripts/publish.ts` 发布 |

## 仓库结构

```
packages/
  entry/          # 聚合入口，对外发布为 @vunk/form
  components/     # 组件与模板，一个组件一个目录
  composables/    # 组合式函数
  locale/         # 国际化文案
  icons/          # 图标
  shared/         # 类型与工具函数
docs/             # 文档站（Vike + vike-vue-content），examples/ 下是可运行示例
internal/         # 内部构建/配置包，不对外发布
scripts/          # 构建、脚手架、发布脚本
```

## 技术栈

Vue 3.5 · TypeScript · Vite 7 · pnpm workspace · Element Plus · UnoCSS · Vitest

## 文档站

文档站由 `master` 分支 push 自动构建并发布到 GitHub Pages：

- 站点：<https://geosophon.github.io/vunk-form/>
- 流水线：`.github/workflows/deploy-github-page.yml`

## 贡献

欢迎 issue 与 PR。改动组件前请先跑一遍 `pnpm docs:build`，确认示例仍然可构建。

## License

[MIT](./LICENSE) © EralChen
