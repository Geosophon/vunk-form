<script lang="ts" setup>
import { props as dprops, emits } from './ctx'
import { ref, normalizeClass, computed } from 'vue'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { ElColorPicker } from 'element-plus'
import { createColorPickerBindProps, createColorPickerOnEmits } from '@vunk-form/shared/element-plus'
import { useRtl } from '@vunk-form/composables'


defineOptions({
  name: 'VkfColorPicker',
})

const props = defineProps(dprops)
const emit = defineEmits(emits)
const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
const coreBindProps = createColorPickerBindProps(props, ['popperClass'])
const coreOnEmits = createColorPickerOnEmits(emit)

// 弹层默认 teleport 到 body，不在 dir="rtl" 祖先作用域内，
// 所以 :dir(rtl) 在弹层里匹配不到。用 useRtl 检测宿主上下文，
// 再通过 popperClass 把 is-rtl 注入到弹层根节点上。
// const colorPickerEl = ref<HTMLElement | null>(null)
const formItemEl = ref<HTMLElement>()
const formItemRefResolve = (e) => {
  props.elRef?.(e)
  formItemEl.value = e?.$el
}
const isRtl = useRtl(formItemEl)

const thePopperClass = computed(() => normalizeClass([
  props.popperClass,
  { 'is-rtl': isRtl.value },
]))


</script>
<template>
  <VkfFormItem 
    v-bind="formItemBindProps"
    :ref="formItemRefResolve"
  >
    <ElColorPicker
      v-bind="coreBindProps"
      :ref="colorPickerRef"
      :popper-class="thePopperClass"
      v-on="coreOnEmits"
    >
      <slot></slot>
    </ElColorPicker>
  </VkfFormItem>
</template>

<style>

/* element-plus 用了 float: right 把 hue 滑块钉到面板右边，
   float 是物理属性，direction: rtl 影响不到它。
   RTL 下需要把浮向翻到左边，让 hue 滑块靠左、SV 面板靠右。*/
.el-popper.is-rtl .el-color-picker-panel .el-color-hue-slider {
  float: left;
}

</style>
