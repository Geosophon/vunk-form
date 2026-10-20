# AI 填表

`@vunk/form` 的 AI 填表只做两件事：**把语言模型注入组件树**，**在表单项 label 右侧提供生成入口**。生成的值走表单的 `set-data` 写回，与用户手动输入的链路完全一致。

## 接入

两处配置：`VkfAiProvider` 提供模型，`formItems` 声明哪些字段可以生成。

```vue
<script lang="ts" setup>
import { ref } from 'vue'
import { createDeepSeek } from '@ai-sdk/deepseek'
import { setData } from '@vunk/core'
import { VkfAiProvider } from '@vunk-form/components/ai-provider'
import { VkfForm, __VkfForm } from '@vunk-form/components/form'

const deepseek = createDeepSeek({
  apiKey: import.meta.env.VITE_DEEPSEEK_API_KEY,
})
const model = deepseek('deepseek-v4-flash')

const data = ref({})

const formItems: __VkfForm.FormItem[] = [
  {
    prop: 'companyName',
    label: '企业名称',
    templateType: 'VkfInput',
    ai: {},
  },
]
</script>

<template>
  <VkfAiProvider :model="model">
    <VkfForm
      :data="data"
      :form-items="formItems"
      @set-data="setData(data, $event)"
    />
  </VkfAiProvider>
</template>
```

`ai` 只接受对象，`ai: true` 不会开启。`enable` 默认为 `true`，所以 `ai: {}` 就是最小可用配置。

:::demo
ai/basic
:::

`VkfAiProvider` 可以放在任意层级，只要在需要生成入口的表单项之上。没有包裹它时 `useAi()` 返回 `null`，图标不渲染，表单照常工作。

## ai 配置

每个字段独立配置，`formItems` 里的 `ai` 与直接写在 `VkfFormItem` 上的 `ai` prop 是同一份配置。

| name | type | default | description |
|------|------|---------|-------------|
| enable | `boolean` | `true` | 置为 `false` 时不渲染生成图标 |
| prompt | `string` | 内置文案 | 生成提示词 |
| stream | `boolean` | `false` | 逐块填充输入框，见下人流式生成 |
| output | `any` | 组件提供 | 结构化输出约束，见下文内置结构化输出 |

`prompt` 缺省时按字段名生成：

```ts
`请为表单字段「${label}」生成一个合理的值，只输出值本身。`
```

`label` 取字段的 `label`，没有则取 `prop`。文案在语言包 key `vkf.formItem.aiPrompt` 下，可整体覆盖。

:::demo
ai/custom-prompt
:::

### 自定义配置项

`AiConfig` 之外的键在运行时是透传的：字段配置会先原样展开，再补上 `prompt` / `output` 的缺省值，最终作为 `ctx.ai` 交给客户端。

```ts
const formItems: __VkfForm.FormItem[] = [
  {
    prop: 'summary',
    label: '摘要',
    templateType: 'VkfInput',
    ai: { maxLength: 80 },
  },
]
```

自定义 `client` 里读 `ctx.ai.maxLength` 即可。需要类型的话自己声明一份配置类型，或对该字面量做一次断言——库侧的 `AiConfig` 是闭合接口，不含业务键。

## 流式生成

长文本字段开启 `ai.stream`，内容逐块填充输入框。

:::demo
ai/stream
:::

### 思考过程提示

思考模型在输出正文前有一段推理时间。开启 `ai.stream` 后，推理增量以「AI 思考中：…」出现在字段下方，单行、超出省略。这一行与 `.el-form-item__error` 同位（绝对定位，不占流内空间），所以生成期间表单不跳动，`formItemTip` 照常显示。

生成开始会对该字段调用 `clearValidate`，并在生成期间挂起该字段的失焦 / 变更校验（表单级 `validate()` 不受影响），避免校验信息与思考提示争抢同一位置；生成结束自动恢复。

模型不产生推理增量时，该行只显示静态的「AI 思考中…」。自定义 `client` 需要把推理增量回调给 `callbacks.onReasoning`，否则只有静态提示。文案可通过语言包 `vkf.formItem.aiThinking` / `vkf.formItem.aiThinkingText` 覆盖。

### 取消生成

生成期间再次点击生成按钮，会弹出「取消生成 / 继续等待」确认框；确认后中止本次生成，已经逐块写进输入框的文本保持原样。文案在语言包 `vkf.formItem.aiCancelConfirm` / `aiCancel` / `aiContinue` 下。

中止通过 `ctx.signal` 传递：内置模型客户端把它接到 AI SDK 的 `abortSignal`，请求随之断开；自定义 `client` 需要自己消费这个信号，否则取消只停止后续写回，服务端仍在继续生成。

`VkfFormItemAiButton` 的默认插槽额外提供 `cancel`，想在自定义 label 里放独立停止按钮时可以直接取用：

```vue
<VkfFormItemAiButton>
  <template #default="{ generating, cancel }">
    <el-button v-if="generating" text @click.stop="cancel">停止</el-button>
  </template>
</VkfFormItemAiButton>
```

## 生成前配置：dialog 插槽

有些场景用户想先改提示词、先选模型，再生成。在 `VkfAiProvider` 中提供 `dialog` 插槽后，点击图标不再直接生成，而是打开插槽内容——弹窗长什么样完全由你决定。

| name | type | description |
|------|------|-------------|
| ctx | `AiDialogContext \| null` | 当前生成上下文，未打开时为 `null` |
| visible | `boolean` | 是否处于打开状态 |
| close | `() => void` | 关闭 |

`ctx` 继承生成上下文的全部字段，另加两个：

| name | type | description |
|------|------|-------------|
| el | `HTMLElement` | 触发按钮元素，可用于锚定 popover |
| generate | `(ai?, hooks?) => Promise<void>` | 执行默认生成流程 |

`generate` 的第一个参数是 `Partial<AiConfig>`，与字段配置合并后生效，所以弹窗里可以覆盖 `prompt` / `stream` / `output` 中的任意几项。在插槽内切换 `model` 或 `client`，下一次调用立即生效——客户端是每次调用现取的。

```vue
<template #dialog="{ ctx, visible, close }">
  <MyPanel :ctx="ctx" :visible="visible" @close="close" />
</template>
```

面板里执行：

```ts
await ctx.generate(
  { prompt: prompt.value, stream: stream.value },
  { onFirstChunk: close },
)
close()
```

`hooks.onFirstChunk(text)` 在首个分块到达时触发，**推理增量也算分块**，所以思考模型在正文之前就会先触发一次。流式场景建议在此关闭弹窗，否则弹窗遮挡输入框，用户看不到内容正在逐块填充。非流式没有中间状态，`generate()` resolve 后再关即可。

:::demo
ai/dialog
>>>subs
[ai/dialog-panel]
>>>
:::

## 内置结构化输出

某些组件最了解自己的取值约束。`VkfSelect` 会根据 `options` 生成 JSON Schema，包装成 `aiOutput` 传给 `VkfFormItem`，`ai.output` 缺省时采用它，确保 AI 只返回选项内的值。多选时约束是 `array` + `enum`。

字段上显式写 `ai.output` 会覆盖组件提供的约束。示例见 [VkfSelect 的 AI 生成](../../component/select/+Page.md#ai-生成)。

## 自定义客户端

`client` 优先于 `model`。需要接入非 AI SDK 的服务、或想在生成前后插自己的逻辑（埋点、鉴权、改写响应）时，实现这个协议：

```ts
interface AiFormClient {
  generate: (ctx: AiGenerateContext) => Promise<Record<string, any>>
  generateStream?: (ctx: AiGenerateContext, callbacks: AiStreamCallbacks) => Promise<void>
}

interface AiStreamCallbacks {
  onChunk: (chunk: string) => void
  onReasoning?: (chunk: string) => void
  onDone?: (result?: Record<string, any>) => void
  onError?: (error: Error) => void
}
```

约定只有两条：

- `generate` 返回 `{ [prop]: value }`，库按 `prop` 取值写回表单。
- `generateStream` 走文本流时，正文增量调 `onChunk`（库累积后写回输入框），推理增量调 `onReasoning`。

约定只有两条：

- `generate` 返回 `{ [prop]: value }`，库按 `prop` 取值写回表单。
- `generateStream` 走文本流时，正文增量调 `onChunk`（库累积后写回输入框），推理增量调 `onReasoning`。

`ctx` 包含当前表单项的原始配置与解析后的 `ai` 配置，以及表单数据的读写能力：

```ts
interface AiGenerateContext {
  formItem?: Record<string, any>  // 当前表单项的原始配置
  ai: AiConfig                    // 解析后的本字段 AI 配置（含自定义键）
  data?: NormalObject             // 整个表单当前数据
  getDataValue?: (k: any) => any  // 读取任意字段
  emitSetData?: (e: SetDataEvent) => void  // 写入表单
  client: AiFormClient
  signal?: AbortSignal            // 取消生成时触发，接到请求上才能真正断流
}
```

有了 `data` / `getDataValue`，跨字段的生成不需要额外参数——「企业名称」可以读取相邻字段来推断行业。

## 独立渲染

`VkfFormItemRenderer` 可以脱离 `VkfForm` 使用，此时：

- 没有 `VkfAiProvider` → `useAi()` 为 `null`，不渲染图标。
- 没有 `VkfRendererData` → `emitSetData` 缺失，生成结果不会自动写入，需自行处理。

两种情况都不报错，只是降级。

## 下一步

- 通过 `rendererTemplate` 扩展自定义表单项：[RendererTemplate 扩展表单项](../renderer-template/+Page.md)
- `VkfAiProvider` 的完整 props / slots：[AiProvider](../../component/ai-provider/+Page.md)
