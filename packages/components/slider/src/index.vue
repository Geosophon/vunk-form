<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { useComputedReadonly } from '@vunk-form/composables'
import { createSliderBindProps, createSliderOnEmits } from '@vunk-form/shared/element-plus'
import { ElSlider } from 'element-plus'
export default defineComponent({
  name: 'VkfSlider',
  components: {
    ElSlider,
    VkfFormItem,
  },
  emits,
  props,
  setup (props, { emit }) {
    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
    const readonly = useComputedReadonly(props)
    const coreProps = createSliderBindProps(props, [
      'modelValue',
      'disabled',
    ])
    const coreEmits = createSliderOnEmits(emit)

    return {
      readonly,
      formItemBindProps,
      coreProps,
      coreEmits,
    }
  },
})
</script>
<template>
<VkfFormItem
  v-bind="formItemBindProps"
>   
  <ElSlider
    :class="{
      'is-readonly': readonly
    }"
    v-bind="coreProps"
    v-on="coreEmits"
    :model-value="modelValue ?? defaultModelValue"
    :disabled="readonly || disabled"
  >
    <slot></slot>
  </ElSlider>
  
</VkfFormItem>
</template>
