<script lang="ts">
import { props, emits } from './ctx'
import { computed, defineComponent } from 'vue'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { ElRadio, ElRadioGroup, ElRadioButton } from 'element-plus'
import type { RadioProps } from '@vunk-form/shared/types/form'
import { createRadioGroupBindProps, createRadioGroupOnEmits, isGte2_6_0 } from '@vunk-form/shared/element-plus'
import { pickObject } from '@vunk/core/shared/utils-object'
import { useComputedReadonly } from '@vunk-form/composables'
import { NormalObject } from '@vunk/core'
import OptionView from './option.vue'

export default defineComponent({

  components: {
    VkfFormItem, ElRadioGroup,
    OptionView,
  },
  props,
  emits,
  setup (props, { emit }) {
    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
 
    const coreBindProps = createRadioGroupBindProps(props, ['disabled', 'type'])
    const coreOnEmits = createRadioGroupOnEmits(emit)

    const options = computed(() => {
      return props.options.filter(item => item.value !== undefined
        && item.value !== null)
    })

    const readonly = useComputedReadonly(props)

    /* 
      新 API value 在2.6.0 中已经可用，您可以使用 value API 来设置复选框的值。
    */
    const pickRadioProps = (item: RadioProps) => {
      const obj = pickObject(item, {
        excludes: ['label', 'value'],
      }) as NormalObject

      if (isGte2_6_0) {
        obj.value = item.value
      } else {
        obj.label = item.value
      }

      return obj as RadioProps
    }
    



    
    return {
      formItemBindProps,
      coreBindProps,
      coreOnEmits,
      options,
      readonly,
      pickRadioProps,
    }

  },
})
</script>
<template>
  <VkfFormItem
    v-bind="formItemBindProps"
  >
    <ElRadioGroup
      class="vkf-radio-group"
      :class="{
        'is-readonly': readonly,
        'is-card': type === 'card',
        'is-button': type === 'button',
      }"
      v-bind="coreBindProps"
      :disabled="readonly || disabled"
      :type="type === 'card' ? 'button' : type"
      v-on="coreOnEmits"
    >
      <OptionView
        v-for="(item, index) of options"
        :key="`${item.value || item.label || index}`"
        :type="type"
        :item="item"
        :model-value="modelValue"
        @update:model-value="$emit('update:modelValue', $event)"
      >
        <template #option="optionProps">
          <slot name="option" v-bind="optionProps" />
        </template>
      </OptionView>
    </ElRadioGroup>
  </VkfFormItem>
</template>
<style>
/* radio / card 两种模式：间距统一由容器 gap 表达（row-gap 管换行，column-gap 管横排）。
   换行后行间距固定，行尾不再残留空白，RTL 也由 gap 自动镜像。 */
.vkf-radio-group:not(.is-button) {
  gap: 12px 30px;
}

/* button 是拼接组：element-plus 靠 .el-radio-button__inner { border-radius: 0 }
   加首尾两个圆角拼成一整块，列间距必须为 0，否则每个按钮露出直角并散开；
   但仍要给 row-gap，否则换行后两行贴死。 */
.vkf-radio-group.is-button {
  gap: 12px 0;
}

/* 清掉 element-plus 给 .el-radio 的单边 margin，避免和 gap 叠加。
   同时列出 :dir(rtl) 形态：.el-radio:dir(rtl) 的特异性与本条相同（0,2,0），
   只靠源码顺序压不住它，RTL 下会变成 gap 30 + margin 30。 */
.vkf-radio-group > .el-radio,
.vkf-radio-group > .el-radio:dir(rtl) {
  margin-right: 0;
  margin-inline-end: 0;
}

.el-radio-group.is-readonly,
.el-radio-group.is-readonly .el-radio-button{
  --el-readonly-cursor: auto;
  --el-disabled-bg-color: initial;
  --el-disabled-text-color: initial;
  --el-radio-button-disabled-checked-fill: var(--el-radio-button-checked-bg-color);
}

.el-radio-group.is-readonly .is-active .el-radio-button__original-radio:disabled+.el-radio-button__inner{
  color: var(--el-radio-button-checked-text-color);
}
.el-radio-group.is-readonly .el-radio-button__original-radio:disabled+.el-radio-button__inner {
  cursor: var(--el-readonly-cursor);
}

.el-radio-group.is-readonly  .el-radio__input.is-checked+.el-radio__label{
 color: var(--el-color-primary);
}
.el-radio-group.is-readonly .el-radio__input.is-checked .el-radio__inner {
  border-color: var(--el-color-primary);
  background: var(--el-color-primary);

}
.el-radio-group.is-readonly .el-radio__input .el-radio__inner,
.el-radio-group.is-readonly .el-radio__input.is-disabled+span.el-radio__label {
 cursor: var(--el-readonly-cursor);
}

/* RTL support
   element-plus 的 radio / radio-button 使用物理属性编写样式，
   下面的 :dir(rtl) 块把这些翻到对侧。能用 inline-* 逻辑属性的优先使用。*/

/* 1. el-radio 间距 — LTR 是 margin-right: 30px，RTL 用 margin-inline-end 翻到左侧。
   注意：.vkf-radio-group 内已由容器 gap 接管（见上方 > .el-radio 的清零规则），
   这里只对业务方自己写的 el-radio-group 生效。 */
.el-radio:dir(rtl) {
  margin-right: 0;
  margin-inline-end: 30px;
}
.el-radio:last-child:dir(rtl) {
  margin-inline-end: 0;
}

/* 2. el-radio 标签内边距 — LTR 是 padding-left: 8px = padding-inline-start: 8px
   翻到 RTL 后 inline-start 落在物理右，逻辑属性自动适配。*/
.el-radio__label:dir(rtl) {
  padding-left: 0;
  padding-inline-start: 8px;
}

/* 3. el-radio-button 圆角
   border-radius 没有逻辑版本，按 TL TR BR BL 物理翻即可。*/
.el-radio-button:first-child .el-radio-button__inner:dir(rtl) {
  border-radius: 0 var(--el-border-radius-base) var(--el-border-radius-base) 0;
}
.el-radio-button:last-child .el-radio-button__inner:dir(rtl) {
  border-radius: var(--el-border-radius-base) 0 0 var(--el-border-radius-base);
}

/* 4. el-radio-button 选中态的分割线 box-shadow
   box-shadow 没有逻辑版本，用 offset-x 翻方向。*/
.el-radio-button.is-active .el-radio-button__original-radio:not(:disabled) + .el-radio-button__inner:dir(rtl) {
  box-shadow: 1px 0 0 0 var(--el-radio-button-checked-border-color);
}

/* 5. el-radio-button focus 时的高亮边框 — LTR 是 border-left = border-inline-start
   翻到 RTL 后 inline-start 自动落在物理右。*/
.el-radio-button__original-radio:focus-visible + .el-radio-button__inner:dir(rtl) {
  border-left: 0;
  border-inline-start: var(--el-border);
  border-inline-start-color: var(--el-radio-button-checked-border-color);
}

</style>
