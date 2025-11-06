# @vunk/form 使用规则

## 为什么使用 @vunk/form

- 使用数据驱动方式渲染表单，避免重复编写模板代码
- 强大的 TypeScript 类型支持，提供完整的类型提示
- 支持动态控制表单项的显示/隐藏
- 符合 Vue 的单向数据流设计理念
- 数据与模板分离，保持数据的单一来源

## 使用规范

1. 所有新增的表单都必须使用 @vunk/form
2. 表单项配置应该独立成文件管理，便于复用
3. 必须使用 TypeScript 以获得完整的类型支持
4. 表单数据的修改必须通过 setData 事件处理
5. 避免通过 ref 直接操作表单数据

## 基本示例

```ts
// formItems.ts
import type { __VkfForm } from '@vunk/form'

const formItems: __VkfForm.FormItem[] = [
  {
    label: '用户名',
    prop: ['user', 'name'], // prop 支持数组形式，同 ElementPlus FormItem
    required: true,
    templateType: 'VkfInput'
  },
  {
    label: '角色',
    prop: 'role',
    templateType: 'VkfSelect',
    options: [
      { label: '管理员', value: 'admin' },
      { label: '用户', value: 'user' }
    ]
  }
]
```

```vue
<script setup lang="ts">
import { setData } from '@vunk/core'
// ...
</script>

<template>
  <vkf-form
    :data="formData"
    :form-items="formItems"
    @set-data="setData(formData, $event)"
  />
</template>
```

## 关联表单项显隐

你可以通过 templateIf 来便捷地控制表单项的显隐。

+ boolean: 直接控制显隐
+ Function: 传入 data 参数(被约定是表单数据), 返回 boolean 控制显隐
+ string: 函数体，可使用入参 data。将通过 new Function() 转换为函数，执行返回 boolean 控制显隐。这在使用 JSON 配置表单时非常有用

```vue
<script lang="ts" setup>
import { setData } from '@vunk/core'
import { __VkfForm, VkfForm } from '@vunk/form'
import { ref } from 'vue'

interface Row {
  like: boolean
  reason: string
  degree: number
}
type FormItem = __VkfForm.FormItem<keyof Row>

const formdata = ref({} as Row)
const formItems: FormItem[] = [
  {
    templateType: 'VkfSwitch',
    label: '是否喜欢',
    prop: 'like',
  },
  {
    templateType: 'VkfInput',
    prop: 'reason',
    label: '原因',
    templateIf: (data) => data?.like,
  },
  {
    label: '程度',
    prop: 'degree',
    templateType: 'VkfSlider',
    min: 0,
    max: 100,
    templateIf: 'return data?.like',
  },
]

</script>
<template>
  <VkfForm
    :data="formdata"
    :form-items="formItems"
    @set-data="setData(formdata, $event)"
  ></VkfForm>
</template>
```


## 填写表单的副作用

InputEffect 允许您在表单项的值发生改变时，执行一些副操作，比如重置其他字段的值、更新校验规则或触发数据联动等

```vue
<script lang="tsx" setup>
import { ref } from 'vue'
import { VkfForm, __VkfForm } from '@vunk/form/components/form'
import { setData } from '@vunk/core'

interface Row {
  type: string
  value: string | number
}
type FormItem = __VkfForm.FormItem<keyof Row>

const formData = ref({} as FormData)
const formItems = ref<FormItem[]>([
  {
    prop: 'type',
    label: '类型',
    templateType: 'VkfRadio',
    options: [
      { label: '文本', value: 'text' },
      { label: '数字', value: 'number' },
    ],
    defaultModelValue: 'text',
    inputEffect (value, context) {
      const { emitSetData, parentProp } = context
      const valueProp = [
        ...parentProp,
        'value',
      ]
      // 重置 value 值
      emitSetData({
        k: valueProp,
        v: undefined,
      })
      
      console.log('inputEffect', value, context)

    },
  },

  {
    prop: 'value',
    label: '值',
    templateType: 'VkfInput',
    templateIf: (data) => data.type === 'text',
  },

  {
    prop: 'value',
    label: '值',
    templateType: 'VkfInputNumber',
    templateIf: (data) => data.type === 'number',
  },

])

</script>
<template>
  <VkfForm 
    :data="formData" 
    :form-items="formItems" 
    @set-data="setData(formData, $event)"
  >
  </VkfForm>
</template>
```

在上面的示例中，当用户切换 type 字段的值时，会触发 inputEffect 函数，该函数使用 emitSetData 重置了 value 字段的值。这样可以确保在切换输入类型时，之前的无效值不会保留。

## 表单验证示例

可以通过 el-ref 获取到 ElForm 实例来进行表单验证：

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { VkfForm, __VkfForm } from '@vunk-form/components/form'
import { setData } from '@vunk/core'
import { useDeferred } from '@vunk/core/composables'
import { ElForm, ElMessage } from 'element-plus'

interface FormData {
  username: string
  password: string
}

const formData = ref({} as FormData)
const elFormDef = useDeferred<InstanceType<typeof ElForm>>()

const formItems = ref<__VkfForm.FormItem<keyof FormData>[]>([
  {
    prop: 'username',
    templateType: 'VkfInput',
    label: '名称',
    rules: {
      required: true,
    },
  },
  {
    prop: 'password',
    templateType: 'VkfInput',
    label: '密码',
  },
])

function submit() {
  elFormDef.value?.validate().then(() => {
    ElMessage.success('提交成功')
  }).catch(() => {
    ElMessage.error('请检查表单')
  })
}
</script>

<template>
  <VkfForm 
    :el-ref="elFormDef.resolve"
    :data="formData" 
    :form-items="formItems" 
    @set-data="setData(formData, $event)"
  />
  <el-button @click="submit">提交</el-button>
</template>
```

## Dialog 中的表单

VkfDialog 是一个专为表单场景优化的对话框组件，内置了 FormsProvider，可以直接在 Dialog 中使用表单。

### 基本用法

**推荐做法：将表单单独封装为组件**

```vue
<!-- UserForm.vue -->
<script setup lang="ts">
import { VkfForm, __VkfForm } from '@vunk/form'
import { computed } from 'vue'

type Row = {
  username: string
  password: string
}
type FormItem = __VkfForm.FormItem<keyof Row>

const props = defineProps({
  data: {
    type: Object as PropType<Row>,
    required: true
  }
})

defineEmits({
  setData: null,
})

const formItems = computed<FormItem[]>(() => [
  {
    label: '用户名',
    prop: 'username',
    templateType: 'VkfInput',
    rules: { required: true, message: '请输入用户名' }
  },
  {
    label: '密码',
    prop: 'password',
    templateType: 'VkfInput',
    type: 'password',
    rules: { required: true, message: '请输入密码' }
  }
])
</script>

<template>
  <VkfForm
    :data="data"
    :form-items="formItems"
    @set-data="$emit('setData', $event)"
  />
</template>
```

```vue
<!-- 使用 Dialog -->
<script setup lang="ts">
import { VkfDialog } from '@vunk/form/components/dialog'
import { setData } from '@vunk/core'
import { validateCatch } from '@vunk/form/shared/form'
import { reactive, ref } from 'vue'
import UserForm from './UserForm.vue'

const visible = ref(false)
const formData = reactive({
  username: '',
  password: ''
})

function handleSubmit(validate: () => Promise<any>) {
  validate().then(() => {
    // 验证通过，提交数据
    console.log('提交数据:', formData)
    visible.value = false
  }).catch(validateCatch)
}
</script>

<template>
  <el-button type="primary" @click="visible = true">
    打开表单对话框
  </el-button>
  
  <VkfDialog v-model="visible" title="用户信息">
    <UserForm
      :data="formData"
      @set-data="setData(formData, $event)"
    />
    
    <template #footer="{ validate }">
      <el-button @click="visible = false">取消</el-button>
      <el-button type="primary" @click="handleSubmit(validate)">
        确定
      </el-button>
    </template>
  </VkfDialog>
</template>
```

**为什么推荐封装表单组件？**

1. **复用性** - 表单组件可以在多个地方使用（Dialog、页面、抽屉等）
2. **可维护性** - 表单逻辑和配置集中管理，修改更方便
3. **职责分离** - Dialog 负责展示和交互，Form 组件负责数据和验证
4. **可测试性** - 独立的表单组件更容易编写单元测试

### 核心特性

1. **自动表单管理** - 内置 FormsProvider，无需手动管理表单实例
2. **验证支持** - footer 插槽提供 `validate` 方法，返回 Promise
3. **自动重置** - Dialog 打开时自动调用 `resetFields()` 重置验证状态
4. **优化配置** - 默认 `draggable: true`、`closeOnClickModal: false`

### Footer Slot 参数

```ts
{
  forms: Array,              // Dialog 内所有表单的实例数组
  validate: () => Promise<boolean[]>,  // 验证所有表单的方法
  elForm: Ref<FormInstance>  // 第一个表单的 ElForm 实例引用
}
```

## Component 组件

Component 是一个特殊的 templateType，允许你在表单中插入任意自定义组件或 JSX 内容。它不同于其他内置的表单组件，Component 不会自动包裹 ElFormItem，而是直接渲染你提供的内容。

### 核心特性

- **灵活性** - 可以渲染任何 Vue 组件或 JSX 元素
- **无 FormItem 包裹** - 不会自动添加 ElFormItem，适合插入提示文本、分隔线等非表单控件
- **支持 JSX/TSX** - 可以使用 JSX 语法创建复杂的自定义内容
- **完全自定义** - 对渲染内容有完全的控制权

### 基本用法

```vue
<script lang="tsx" setup>
import { computed } from 'vue'
import { VkfForm, __VkfForm } from '@vunk/form'
import { setData } from '@vunk/core'

interface Row {
  password: string
  code: string
}
type FormItem = __VkfForm.FormItem<keyof Row>

const props = defineProps({
  data: {
    type: Object as PropType<Row>,
    required: true
  }
})

defineEmits({
  setData: null,
})

const formItems = computed<FormItem[]>(() => [
  {
    templateType: 'Component',
    is: () => <p class="gptb-m">请输入新密码</p>,
  },
  {
    label: '新密码',
    prop: 'password',
    templateType: 'VkfInput',
    type: 'password',
    showPassword: true,
    placeholder: '请输入密码',
  },
  {
    templateType: 'Component',
    is: () => <p class="gptb-m">使用邮箱接收验证码</p>,
  },
  {
    label: '验证码',
    prop: 'code',
    templateType: 'VkfInput',
    placeholder: '请输入验证码',
  },
])
</script>

<template>
  <VkfForm
    :data="data"
    :form-items="formItems"
    @set-data="$emit('setData', $event)"
  />
</template>
```


### 常见使用场景

1. **插入提示文本**
   ```tsx
   {
     templateType: 'Component',
     is: () => <p class="text-gray-500">请仔细阅读以下内容</p>
   }
   ```

2. **添加分隔线**
   ```tsx
   {
     templateType: 'Component',
     is: () => <el-divider content-position="left">基本信息</el-divider>
   }
   ```

## 默认支持的表单组件

@vunk/form 的内置组件都是基于 ElementPlus 组件库的封装，例如：
- VkfInput 是 ElFormItem + ElInput 的组合
- VkfSelect 是 ElFormItem + ElSelect 的组合
- 其他组件同理（Component 除外）

默认提供以下 templateType：

- `VkfInput`: 输入框
- `VkfInputNumber`: 数字输入框
- `VkfSelect`: 下拉选择器
- `VkfDatePicker`: 日期选择器
- `VkfSwitch`: 开关
- `VkfRadio`: 单选框
- `VkfCheckbox`: 复选框
- `VkfUpload`: 文件上传
- `VkfColorPicker`: 颜色选择器
- `VkfButton`: 按钮
- `VkfCascader`: 级联选择器
- `VkfInputLink`: 链接输入框
- `VkfSlider`: 滑块
- `VkfInputTag`: 标签输入框
- `Component`: 自定义组件（特殊类型，不包含 FormItem）

## 注意事项

1. 使用 :data + @set-data 来绑定表单数据
2. 表单项配置应该按照业务模块分类管理
3. 复杂的表单逻辑应该使用 TypeScript 函数而不是字符串
4. 需要预先注册自定义组件后才能在 templateType 中使用
5. Component 类型用于插入非表单控件内容，不支持表单验证

