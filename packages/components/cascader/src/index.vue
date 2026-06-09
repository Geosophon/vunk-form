<script lang="ts" setup>
import { props as dprops, emits } from './ctx'
import { ref, normalizeClass, computed } from 'vue'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { ElCascader, Placement } from 'element-plus'
import { useComputedReadonly, useRtl } from '@vunk-form/composables'
import { createCascaderBindProps, createCascaderOnEmits } from '@vunk-form/shared/element-plus'
import { useOptions } from './use'
import './cascader-panel.css'

defineOptions({
  name: 'VkfCascader',
})

const props = defineProps(dprops)
const emit = defineEmits(emits)

const coreOnEmits = createCascaderOnEmits(emit)

const coreBindProps = createCascaderBindProps(props, [
  'options',
  'popperClass',
  'placement',
  'fallbackPlacements',
  'showCheckedStrategy',
])

const formItemBindProps = _VkfFormItemCtx.createBindProps(props, [])
const readonly = useComputedReadonly(props)
const options = useOptions(props, emit)

const theDisabled = computed(() => !!(props.readonly || props.disabled))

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

// 镜像 popper placement：LTR 默认 bottom-start，RTL 翻成 bottom-end，
// 让弹层贴着 input 的右边缘打开，而不是左边。
const mirrorPlacement = (p: Placement): Placement => {
  if (!isRtl.value) return p
  if (p === 'bottom-start') return 'bottom-end' as Placement
  if (p === 'top-start') return 'top-end' as Placement
  if (p === 'left-start') return 'right-start' as Placement
  if (p === 'left-end') return 'right-end' as Placement
  if (p === 'left') return 'right' as Placement
  if (p === 'right-start') return 'left-start' as Placement
  if (p === 'right-end') return 'left-end' as Placement
  if (p === 'right') return 'left' as Placement
  return p
}

const thePlacement = computed(() => mirrorPlacement(props.placement ?? 'bottom-start'))
const theFallbackPlacements = computed(() => {
  const fp = props.fallbackPlacements ?? [
    'bottom-start', 'bottom', 'top-start', 'top', 'right', 'left',
  ]
  return fp.map((p) => mirrorPlacement(p as Placement))
})
</script>
<template>
  <VkfFormItem
    v-bind="formItemBindProps"
    :ref="formItemRefResolve"
  >
    <ElCascader
      :ref="cascaderRef"
      v-bind="coreBindProps"
      :readonly="readonly"
      :disabled="theDisabled"
      :options="options"
      :popper-class="thePopperClass"
      :placement="thePlacement"
      :fallback-placements="theFallbackPlacements"
      :class="{
        'is-readonly': readonly
      }"
      v-on="coreOnEmits"
    >
      <template
        v-for="(item, key) of cascaderSlots"
        :key="key"
        #[key]="e"
      >
        <component :is="item?.(e)"></component>
      </template>
    </ElCascader>
  </VkfFormItem>
</template>

<style>
.el-cascader.is-readonly{
  --el-readonly-cursor: text;
  --el-disabled-bg-color: initial;
  --el-disabled-text-color: var(--el-input-text-color);
}
.el-cascader.is-readonly .el-input.is-disabled .el-input__inner,
.el-cascader.is-readonly .el-input.is-disabled{
  cursor: var(--el-readonly-cursor);
}

/* RTL support
   触发器在宿主作用域内用 :dir(rtl)；
   弹层（el-cascader-panel 等）被 teleport 到 body，相关规则在
   ./cascader-panel.css 里通过 .el-popper.is-rtl 入口翻向。*/

/* 1. 触发器多选 tag 容器：left/right 翻向，留出 suffix 图标位置
   JS 在 onMounted/updateStyle 里动态设置 style.left（来自 prefix 宽度），
   RTL 下需要忽略这个 inline left，让 right: 0 接管。*/
.el-cascader:dir(rtl) .el-cascader__tags {
  left: auto !important;
  right: 0;
}
.el-cascader:dir(rtl) .el-cascader__tags.is-validate {
  right: auto;
  left: 55px;
}

/* 2. tags 内部 tag + search-input 的间距
   LTR: input { margin-left: 0 }（原本写在 cascader-tag-normal mixin 里）
   RTL: 镜像到 margin-right: 0。 */
.el-cascader:dir(rtl) .el-cascader__tags .el-tag + input {
  margin-left: 0;
  margin-right: 0;
}

/* 3. tags 文本对齐 */
.el-cascader:dir(rtl) .el-cascader__tags {
  text-align: right;
}

/* 4. search-input 自身 margin-left 翻到 margin-right
   多个 size 变体都依赖 --el-cascader-search-input-margin-left。*/
.el-cascader:dir(rtl) .el-cascader__search-input {
  margin-left: 0;
  margin-right: var(--el-cascader-search-input-margin-left, 4px);
}
.el-cascader:dir(rtl) .el-cascader--large .el-cascader__search-input,
.el-cascader:dir(rtl) .el-cascader--small .el-cascader__search-input {
  margin-left: 0;
  margin-right: var(--el-cascader-search-input-margin-left, 4px);
}
</style>
