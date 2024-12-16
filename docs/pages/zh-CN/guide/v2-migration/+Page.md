# V2 迁移指南

`V1 => V2` 变动的核心在于渲染引擎的逻辑更新。


## 渲染机制

其实在 `v1` 中, 模板与数据未达到真正的分离。在扩展或使用的 `FormItemRendererTemplate` 中，我们仍然需要传入 `data` 与 `@setData`, 使用模板组件来双向绑定数据。

```vue
<VkfInput 
  :modelValue="getValue(data, props.prop)"  
  v-bind="props" 
  @update:modelValue="$emit('setData', {
    k: props.prop,
    v: $event
  })"
/>
```

这不仅使扩展模板的变得不直观，乃至我们在使用时也需要关注数据的传递。

```html
<VkfForm   
  :data="data"
  @setData="setData(data, $event)"
>
  <template #rendererTemplate>
    <VkfTemplatesVariant 
      :data="data"
      @setData="setData(data, $event)"
    ></VkfTemplatesVariant >
  </template>
</VkfForm>
```

重复的 `:data` 与 `@setData` 使代码变得冗余, 相当丑陋。且由于 `data` 与模板的耦合，让我们复用模板变得异常困难。


在 `v2` 中，你在 `rendererTemplate` 中无需关注模板是否需要数据，只需要插入模板组件即可。数据的传递仍然由 `VkfForm` 组件负责。

```vue
<VkfForm 
  :form-items="formItems"
  :data="formdata"
  @set-data="setData(formdata, $event)"
>
  <template #rendererTemplate>
    <VkfTemplatesElementPlus />
    <VkfTemplatesVariant />
  </template>
</VkfForm>
```




## FormItemRendererTemplate

为了满足 `v2` **渲染机制** 的需要, `FormItemRendererTemplate` 在定义时有了一些变化。迁移时，你需要注意以下几点：

### input 与 value

由于我们解除了模板组件对 `data` 的依赖， 因此数据被整合到了插槽的 `value` 与 `input` 参数中

```html
<!-- v1 -->
<VkfFormItemRendererTemplate type="VkfInput">
 <template #default="{ data: props }">
    <VkfInput 
      :modelValue="getValue(data, props.prop)" 
      v-bind="props" 
      @update:modelValue="$emit('setData', {
        k: props.prop,
        v: $event
      })"
    />
  </template>
</VkfFormItemRendererTemplate>

<!-- v2 -->
<VkfFormItemRendererTemplate type="VkfInput">
  <template #default="{ props, value, input }">
    <VkfInput 
      modelValue="value"
      v-bind="props" 
      @update:modelValue="input"
    />
  </template>
</VkfFormItemRendererTemplate>
```



### data 重名为 props


```vue
<!-- v1 -->
<VkfFormItemRendererTemplate type="YOUR_TEMPLATE_TYPE">
  <template #default="{ data: props }">
    <VkfInput v-bind="props" />
  </template>
</VkfFormItemRendererTemplate>

<!-- v2 -->
<VkfFormItemRendererTemplate type="YOUR_TEMPLATE_TYPE">
  <template #default="{ props }">
    <VkfInput v-bind="props" />
  </template>
</VkfFormItemRendererTemplate>
```

:::tip
你仍然可以使用 `v1` 中的 `data` 字段。但这个字段已经标记为废弃，将在未来的版本中移除。
:::


### TemplateIf

使用 `VkfFormItemRendererTemplate` 时, 你无需再使用 `v-if="templateIf(data)"` 来手动控制模板的显示与隐藏。

该逻辑由内部执行，FormItem 中 `templateIf` 字段仍然生效。

```vue
<!-- v1 -->
<VkfFormItemRendererTemplate type="YOUR_TEMPLATE_TYPE">
  <template #default="{ templateIf }">
    <VkfInput
      v-if="templateIf(data)"
    />
  </template>
</VkfFormItemRendererTemplate>

<!-- v2 -->
<VkfFormItemRendererTemplate type="YOUR_TEMPLATE_TYPE">
  <template #default="{}">
    <VkfInput />
  </template>
</VkfFormItemRendererTemplate>
```