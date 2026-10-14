<script lang="ts" setup>
import { ref } from 'vue'
import type { ComputedRef } from 'vue'
import { props as dprops, emits } from './ctx'
import { SliderCore } from '@vunk-form/components/el-slider'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { useComputedReadonly, useRtl } from '@vunk-form/composables'
import { createSliderBindProps, createSliderOnEmits } from '@vunk-form/shared/element-plus'

defineOptions({
  name: 'VkfSlider',
})

const props = defineProps(dprops)
const emit = defineEmits(emits)

const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
const readonly = useComputedReadonly(props)
/**
 * element-plus 的 sliderProps 定义比 SliderCore 的实例声明宽松（tooltipClass 收了 ClassValue），
 * 这里按组件实际接受的形状收敛一次，值原样透传。
 */
const coreProps = createSliderBindProps(props, [
  'modelValue',
  'disabled',
]) as unknown as ComputedRef<Partial<InstanceType<typeof SliderCore>['$props']>>
const coreEmits = createSliderOnEmits(emit)

// RTL detection at VkfSlider layer
const formItemEl = ref<HTMLElement>()
const formItemRefResolve = (e: any) => {
  props.elRef?.(e)
  formItemEl.value = e?.$el
}

// Auto-detect RTL from parent context
const isRtl = useRtl(formItemEl)
</script>
<template>
  <VkfFormItem
    v-bind="formItemBindProps"
    :ref="formItemRefResolve"
  >
    <SliderCore
      :class="{
        'is-readonly': readonly
      }"
      v-bind="coreProps"
      :model-value="modelValue ?? defaultModelValue"
      :disabled="readonly || disabled"
      :is-rtl="isRtl"
      v-on="coreEmits"
    >
      <slot></slot>
    </SliderCore>
  </VkfFormItem>
</template>
