# FormData 表单数据


## 理念

不同于其他表单引擎，`@vunk/form` 内部并不维护表单数据。

任何内部对表单数据的操作，对 `@vunk/form` 都是糟糕的设计。

`@vunk/form` 追求 "模板与数据分离"，避免内部维护数据，保持数据的单一来源。这与 `Vue` 的 [单向数据流](https://cn.vuejs.org/guide/components/props.html#one-way-data-flow) 的设计理念不谋而合。

:::details 反例：其他引擎通过 Ref 获取操作数据
```vue
<form-render 
  :form-items="formItems" 
  :data="formData" 
  ref="formRef"
>
</form-render>
<script setup>
const formRef = ref(null)
const submitForm = () => {
  const formData = formRef.value.getFormData()
}
formRef.value.setItemValue('name', 'vunk')
</script>
```
::: 


## v-model 到 set-data

理想情况下的设计是使用 `v-model` 来绑定表单数据

```vue
<form-render v-model="formData"></form-render>
```

这种设计是最直观的数据绑定方式。

我们知道 `v-model` = `:modelValue` + `@update:modelValue`，

所有 Form 组件内部修改数据，都通过 `@update:modelValue` 来通知外部数据变更。

**然而 @vunk/form 并没有实现 v-model**

因为表单数据通常是复杂的，通过 `@update:modelValue` 转递修改后的数据副本的代价是昂贵的。

正如 [Vue 更改对象 / 数组类型的 props](https://cn.vuejs.org/guide/components/props#mutating-object-array-props) 所言, 子组件仍应该抛出一个事件来通知父组件做出改变。这个事件便是 `setData`

```vue
<!-- import { setData } from '@vunk/core' -->
<VkfForm
  :data="formData"
  @set-data="setData(formData, $event)"
></VkfForm>
```


## SetData

`setData` 被设计成一个通过参数`SetDataEvent`来修改表单数据的函数。

:::demo
form-data/set-data
:::

:::details SetDataEvent
```ts
export type SetDataEvent<K = any> = {
    /**
     * 用于设置的 key MaybeArray<string|number>
     */
    k: K;
    /**
     * 用于设置的 value
     */
    v: any;
    /**
     * 如果被设置对象是一个数组，可以采用插入策略
     */
    insert?: boolean;
};
```
:::

可以想象，如果你正在为 `@vunk/form` 扩展表单项, 我们可以通过 `emit('setData', SetDataEvent)`  来修改表单数据。看起来就像这样：

```vue
<VkfInput 
  v-bind="sourceData" 
  :model-value="getValue(data, sourceData.prop)" 
  @update:model-value="$emit('setData', {
    k: sourceData.prop,
    v: $event,
  })"
></VkfInput>
```


## 完整用例

现在可以回顾最开始的用例，填写数据观察数据变化

:::demo
form-data/basic
:::



## 下一步

现在你可以使用 `@vunk/form`  默认表单项 [Form 表单组件](http://localhost:9995/vunk-form/zh-CN/component/input) 构建表单, 运用在你的项目中了。


如果你希望扩展表单项，查看

[RendererTemplate 扩展表单项](http://localhost:9995/vunk-form/zh-CN/guide/renderer-template)

