<script lang="ts">
import { props, emits } from './ctx'
import { computed, defineComponent } from 'vue'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { ElCheckbox, ElCheckboxGroup, ElCheckboxButton } from 'element-plus'
import { createCheckboxGroupBindProps, createCheckboxGroupOnEmits, isGte2_6_0 } from '@vunk-form/shared/element-plus'
import { pickObject } from '@vunk/core/shared/utils-object'
import { useComputedReadonly } from '@vunk-form/composables'
import type { CheckboxProps } from '@vunk-form/shared/types/form'
import { NormalObject } from '@vunk/core'
export default defineComponent({
  name: 'VkfCheckbox',
  components: {
    VkfFormItem,
    ElCheckbox,
    ElCheckboxGroup,
    ElCheckboxButton,
  },
  props,
  emits,
  setup (props, { emit }) {
    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
    
    const coreBindProps = createCheckboxGroupBindProps(props, ['disabled'])
    const coreOnEmits = createCheckboxGroupOnEmits(emit)


    const options = computed(() => {
      return props.options.filter(item => item.value !== undefined
        && item.value !== null)
    })

    !props.modelValue && props.defaultModelValue && emit('update:modelValue', props.defaultModelValue)
    
    const readonly = useComputedReadonly(props)


    
    /* 
      新 API value 在2.6.0 中已经可用，您可以使用 value API 来设置复选框的值。
    */
    const pickRadioProps = (item: CheckboxProps) => {
      const obj = pickObject(item, {
        excludes: ['label', 'value'],
      }) as NormalObject

      if (isGte2_6_0) {
        obj.value = item.value
      } else {
        obj.label = item.value
      }

      return obj as CheckboxProps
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
    <ElCheckboxGroup
      :class="{
        'is-readonly': readonly
      }"
      v-bind="coreBindProps"
      :disabled="readonly || disabled"
      v-on="coreOnEmits"
    >
      <component
        :is="type === 'button' ? 'ElCheckboxButton' : 'ElCheckbox'" 
        v-for="item of options" 
        :key="item.value"
        :label="item.value"
        v-bind="pickRadioProps(item)"
      >
        {{ item.label ?? item.value }}
      </component>
    </ElCheckboxGroup>
  </VkfFormItem>
</template>
<style>
.el-checkbox-group.is-readonly .el-checkbox,
.el-checkbox-group.is-readonly{
  --el-readonly-cursor: auto;
  --el-disabled-text-color: var(--el-checkbox-text-color);
  --el-checkbox-disabled-checked-input-fill: var(--el-checkbox-bg-color);
  --el-checkbox-disabled-checked-icon-color: var(--el-checkbox-checked-icon-color);
}


.el-checkbox-group.is-readonly .el-checkbox__input.is-checked+.el-checkbox__label {
  color: var(--el-checkbox-checked-text-color);
}
.el-checkbox-group.is-readonly .el-checkbox__input.is-checked .el-checkbox__inner {
    background-color: var(--el-checkbox-checked-bg-color);
    border-color: var(--el-checkbox-checked-input-border-color);
}
.el-checkbox-group.is-readonly .el-checkbox__input.is-disabled+span.el-checkbox__label,
.el-checkbox-group.is-readonly .el-checkbox__input.is-disabled .el-checkbox__inner {
  cursor: var(--el-readonly-cursor);
}



.el-checkbox-group.is-readonly .el-checkbox-button.is-checked:first-child .el-checkbox-button__inner{
  border-left-color: var(--el-checkbox-button-checked-border-color);
}

.el-checkbox-group.is-readonly .el-checkbox-button.is-checked .el-checkbox-button__inner {
    color: var(--el-checkbox-button-checked-text-color);
    background-color: var(--el-checkbox-button-checked-bg-color);
    border-color: var(--el-checkbox-button-checked-border-color);
    box-shadow: -1px 0 0 0 var(--el-color-primary-light-7);
}

.el-checkbox-group.is-readonly .el-checkbox-button.is-disabled .el-checkbox-button__inner{
  cursor: var(--el-readonly-cursor);
}

/* RTL support
   element-plus 的 checkbox / checkbox-button 使用物理属性编写样式，
   下面的 :dir(rtl) 块把这些翻到对侧。能用 inline-* 逻辑属性的优先使用。*/

/* 1. el-checkbox 间距 — LTR 是 margin-right: 30px，RTL 用 margin-inline-end 翻到左侧 */
.el-checkbox:dir(rtl) {
  margin-right: 0;
  margin-inline-end: 30px;
}
.el-checkbox:last-of-type:dir(rtl) {
  margin-inline-end: 0;
}

/* 2. el-checkbox 标签内边距 — LTR 是 padding-left: 8px = padding-inline-start: 8px
   翻到 RTL 后 inline-start 落在物理右，逻辑属性自动适配。*/
.el-checkbox__label:dir(rtl) {
  padding-left: 0;
  padding-inline-start: 8px;
}

/* 3. el-checkbox-button 圆角
   border-radius 没有逻辑版本，按 TL TR BR BL 物理翻即可。*/
.el-checkbox-button:first-child .el-checkbox-button__inner:dir(rtl) {
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  border-top-right-radius: var(--el-border-radius-base);
  border-bottom-right-radius: var(--el-border-radius-base);
}
.el-checkbox-button:last-child .el-checkbox-button__inner:dir(rtl) {
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--el-border-radius-base);
  border-bottom-left-radius: var(--el-border-radius-base);
}

/* 4. el-checkbox-button 选中态的分割线 box-shadow
   box-shadow 没有逻辑版本，用 offset-x 翻方向。*/
.el-checkbox-button.is-checked .el-checkbox-button__inner:dir(rtl) {
  box-shadow: 1px 0 0 0 var(--el-color-primary-light-7);
}

/* 5. el-checkbox-button is-checked 第一个的边框 — LTR 是 border-left = border-inline-start
   翻到 RTL 后 inline-start 自动落在物理右。*/
.el-checkbox-button.is-checked:first-child .el-checkbox-button__inner:dir(rtl) {
  border-inline-start-color: var(--el-checkbox-button-checked-border-color);
}

/* 6. el-checkbox-button is-disabled 第一个的边框 — 同上 */
.el-checkbox-button.is-disabled:first-child .el-checkbox-button__inner:dir(rtl) {
  border-inline-start-color: var(--el-button-disabled-border-color);
}

/* 7. readonly 状态 — 同样需要翻向 */
.el-checkbox-group.is-readonly .el-checkbox-button.is-checked:first-child .el-checkbox-button__inner:dir(rtl) {
  border-inline-start-color: var(--el-checkbox-button-checked-border-color);
}
.el-checkbox-group.is-readonly .el-checkbox-button.is-checked .el-checkbox-button__inner:dir(rtl) {
  box-shadow: 1px 0 0 0 var(--el-color-primary-light-7);
}
</style>
