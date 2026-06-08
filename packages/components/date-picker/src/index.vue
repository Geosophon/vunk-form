<script lang="ts" setup>
import { props as dprops, emits } from './ctx'
import { ref, normalizeClass, computed } from 'vue'
import { ElDatePicker, Placement } from 'element-plus'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { createDatePickerBindProps, createDatePickerOnEmits } from '@vunk-form/shared/element-plus'
import { useComputedReadonly, useRtl } from '@vunk-form/composables'
import './date-picker-panel.css'

defineOptions({
  name: 'VkfDatePicker',
})

const props = defineProps(dprops)
const emit = defineEmits(emits)

const formItemBindProps = _VkfFormItemCtx.createBindProps(props, [])


const datePickerBindProps = createDatePickerBindProps(props, [
  'type',
  'readonly',
  'popperClass',
  'placement',
  'fallbackPlacements',
])
const datePickerOnEmits = createDatePickerOnEmits(emit)
const readonly = useComputedReadonly(props)

// 弹层默认 teleport 到 body，不在 dir="rtl" 祖先作用域内。
// 用 useRtl 检测宿主上下文，通过 popperClass 把 is-rtl 注入到弹层根节点。
const formItemEl = ref<HTMLElement>()
const formItemRefResolve = (e: any) => {
  formItemBindProps.value.elRef?.(e)
  formItemEl.value = e?.$el
}
const isRtl = useRtl(formItemEl)

const thePopperClass = computed(() => normalizeClass([
  props.popperClass,
  { 'is-rtl': isRtl.value },
]))

// 镜像 popper placement：LTR 默认 bottom，RTL 翻成 top 之外不动；
// 如果用户传的是 start/end，镜像 start↔end、left↔right。
const mirrorPlacement = (p: string): string => {
  if (!isRtl.value) return p
  if (p === 'bottom-start') return 'bottom-end'
  if (p === 'top-start') return 'top-end'
  if (p === 'left-start') return 'right-start'
  if (p === 'left-end') return 'right-end'
  if (p === 'left') return 'right'
  if (p === 'right-start') return 'left-start'
  if (p === 'right-end') return 'left-end'
  if (p === 'right') return 'left'
  return p
}
const thePlacement = computed<any>(() => mirrorPlacement(props.placement ?? 'bottom'))
const theFallbackPlacements = computed(() => {
  const fp = props.fallbackPlacements ?? ['bottom', 'top', 'right', 'left']
  return fp.map(mirrorPlacement) as Placement[]
})
</script>
<template>
  <VkfFormItem
    v-bind="formItemBindProps"
    :ref="formItemRefResolve"
  >
    <ElDatePicker
      v-bind="datePickerBindProps"
      :type="type"
      :readonly="readonly"
      :popper-class="thePopperClass"
      :placement="thePlacement"
      :fallback-placements="theFallbackPlacements"
      v-on="datePickerOnEmits"
    >
      <template v-for="(item, key) of datePickerSlots" #[key]="e" :key="key">
        <component :is="item?.(e)"></component>
      </template>
    </ElDatePicker>
  </VkfFormItem>
</template>

<style>
/* RTL support
   触发器在宿主作用域内用 :dir(rtl)；
   弹层（el-picker__popper / el-date-picker / el-date-range-picker /
   el-date-table / el-month-table / el-year-table / el-time-panel 等）
   被 teleport 到 body，相关翻向在 ./date-picker-panel.css 里通过
   .el-popper.is-rtl 入口。*/

/* 1. range 模式下，触发器左边的日历图标在 RTL 下要靠右
   element-plus 给 .el-range__icon 设了 float: left。*/
.el-date-editor:dir(rtl) .el-range__icon {
  float: right;
}

/* 2. range-editor 内部：触发器内联两个 input + 中间分隔符，
   整体已经是 inline-flex，跟着 flex 反向；input 的 text-align: center
   不受影响。el-range-separator 在中间，不需要翻。*/

/* 3. date-editor 文字对齐：LTR text-align: left，RTL 翻到 right。
   用 logical 属性一劳永逸，date / datetime / daterange / datetimerange 等
   所有变体共用。*/
.el-date-editor:dir(rtl) {
  text-align: right;
}
</style>
