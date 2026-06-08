<script lang="ts" setup>
import { ref } from 'vue'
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
const coreProps = createSliderBindProps(props, [
  'modelValue',
  'disabled',
])
const coreEmits = createSliderOnEmits(emit)

// RTL detection at VkfSlider layer
const formItemEl = ref<HTMLElement>()
const formItemRefResolve = (e: any) => {
  formItemBindProps.elRef?.(e)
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
