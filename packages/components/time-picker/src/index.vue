<script lang="ts" setup>
import { props as dprops, emits } from './ctx'
import { ref, normalizeClass, computed } from 'vue'
import { ElTimePicker, Placement } from 'element-plus'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { createTimePickerBindProps, createTimePickerOnEmits } from '@vunk-form/shared/element-plus'
import { useComputedReadonly, useRtl } from '@vunk-form/composables'

defineOptions({
  name: 'VkfTimePicker',
})

const props = defineProps(dprops)
const emit = defineEmits(emits)

const formItemBindProps = _VkfFormItemCtx.createBindProps(props)

const timePickerBindProps = createTimePickerBindProps(props, [
  'readonly',
  'popperClass',
  'placement',
  'fallbackPlacements',
])
const timePickerOnEmits = createTimePickerOnEmits(emit)
const readonly = useComputedReadonly(props)

// 弹层默认 teleport 到 body，不在 dir="rtl" 祖先作用域内。
// 用 useRtl 检测宿主上下文，通过 popperClass 把 is-rtl 注入到弹层根节点。
const formItemEl = ref<HTMLDivElement>()
const formItemRefResolve = (e: any) => {
  props.elRef?.(e)
  formItemEl.value = e?.$el
}
const isRtl = useRtl(formItemEl)

const thePopperClass = computed(() => normalizeClass([
  props.popperClass,
  { 'is-rtl': isRtl.value },
]))

// 镜像 popper placement：RTL 下 start↔end、left↔right 互换。
const mirrorPlacement = (p: Placement): Placement => {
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
const thePlacement = computed(() => mirrorPlacement(props.placement ?? 'bottom'))
const theFallbackPlacements = computed(() => {
  const fp = props.fallbackPlacements ?? ['bottom', 'top', 'right', 'left']
  return fp.map(mirrorPlacement)
})
</script>
<template>
  <VkfFormItem
    v-bind="formItemBindProps"
    :ref="formItemRefResolve"
  >
    <ElTimePicker
      v-bind="timePickerBindProps"
      :readonly="readonly"
      :popper-class="thePopperClass"
      :placement="thePlacement"
      :fallback-placements="theFallbackPlacements"
      v-on="timePickerOnEmits"
    >
      <template v-for="(item, key) of timePickerSlots" #[key]="e" :key="key">
        <component :is="item?.(e)"></component>
      </template>
    </ElTimePicker>
  </VkfFormItem>
</template>

<style>
/* RTL support
   time-picker trigger 也用的是 .el-date-editor 类（el-date-editor--time / --timerange），
   所以 .el-range__icon float 和 trigger text-align 的 RTL 规则直接复用 date-picker 那边的规则即可。
   弹层（el-picker__popper / el-time-panel / el-time-range-picker）被 teleport 到 body，
   由 .el-popper.is-rtl 入口翻向（规则在 date-picker-panel.css 里集中处理）。*/

/* time-picker trigger 文字对齐：element-plus 给 .el-date-editor 默认设了 text-align: left，
   RTL 下翻到 right。这里专门针对 time/timerange 变体覆盖，避免跟 date-picker 那边规则耦合。*/
.el-date-editor.el-date-editor--time:dir(rtl),
.el-date-editor.el-date-editor--timerange:dir(rtl) {
  text-align: right;
}
</style>
