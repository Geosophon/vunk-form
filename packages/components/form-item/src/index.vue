<script lang="tsx">
import { props } from './ctx'
import { computed, defineComponent , h, ref } from 'vue'
import { createFormItemBindProps } from '@vunk-form/shared/element-plus'
import { FormItemRule } from 'element-plus'
import { useComputedReadonly, useRendererData, useComputedLabelPosition } from '@vunk-form/composables'
import { useLocale } from '@vunk-form/composables/element-plus'
import { isPlainObject } from '@vunk/core/shared/utils-object'
import { PATTERN_OPTIONS } from '@vunk-form/shared/rules'
import FormItemCore from './core.vue'

import type {} from 'element-plus/es/utils'
import type {} from 'async-validator'
import type {} from '@vue/shared'


export default defineComponent({
  name: 'VkfFormItem',
  props,
  setup (props, { slots }) {

    const formItemBindProps = createFormItemBindProps(props, ['rules'])
    const readonly = useComputedReadonly(props)
    const { tr } = useLocale()

    const formItemEl = ref<HTMLElement>()
    const rawLabelPosition = computed(() => {
      return props.labelPosition
    })
    const resolvedLabelPosition = useComputedLabelPosition(formItemEl, rawLabelPosition)

    /* set Message */
    const getDefaultLabel = () => props.label || tr('vkf.formItem.defaultField', '该字段')
    const setDefaultMessage = (rule: FormItemRule) => {
      if (rule.message) return
      if (rule.required) {
        rule.message = tr('vkf.formItem.required', '{label}不能为空', {
          label: getDefaultLabel(),
        })
      } 

      const ruleInfo = PATTERN_OPTIONS.find(i => i.value === rule.pattern)

      if (ruleInfo) {
        rule.message = tr('vkf.formItem.pattern', '输入 {label} {pattern}', {
          label: getDefaultLabel(),
          pattern: ruleInfo.title,
        })
      }
    }
    const rules = computed(() => {
      let data: FormItemRule[] = []
      if (
        !props.rules 
        && props.required
      ) {
        data.push({
          required: true,
        })
      }
      
      if (isPlainObject(props.rules)) {
        data = [props.rules as FormItemRule]
      }

      if (Array.isArray(props.rules)) {
        data = props.rules as FormItemRule[]
        // 如果 required 为 true，但是 rules 中没有 required 为 true 的，就添加一个
        if (
          props.required
          && !props.rules.find(item => item.required)
        ) {
          data.push({
            required: true,
          })
        }
   
  
      }


      data = data.filter((rule) => {
        if (!rule) return

        if (isPlainObject(rule)) {
          // 去除出掉所有 data-* 的自定义属性
          const enableKeys = Object.keys(rule)
            .filter(key => !key.startsWith('data-'))

          return enableKeys.length > 0
        }

      })

      data.forEach((rule) => {
        setDefaultMessage(rule)
      })

      return data
    })
    /* set Message end*/

    /* Set Default Model Value */
    const { getDataValue, emitSetData } = useRendererData()
    setTimeout(() => { // 宏任务，确保 ui 优先渲染
      if (
        props.defaultModelValue !== undefined && props.prop
      ) {
        const value = getDataValue?.(props.prop)
        if (value === undefined) {
          emitSetData?.({
            k: props.prop,
            v: props.defaultModelValue,
          })
        }
      }
    })
    /* Set Default Model Value END */

    const setElRef = (el: any) => {
      formItemEl.value = el?.$el ?? el
      if (typeof props.elRef === 'function') {
        props.elRef(el)
      }
    }

    return () =>  h(FormItemCore, {
      ...formItemBindProps.value,
      'label-position': resolvedLabelPosition.value,
      elRef: setElRef,
      class: {
        'is-readonly': readonly.value,
        'vkf-form-item--inline': props.inline,
        'is-empty-label': !props.label,
        'is-information': props.information,
      },
      size: props.formItemSize,
      rules: rules.value,
      formItemTip: props.formItemTip,
      formItemTipClass: props.formItemTipClass,
      labelTip: props.labelTip,
      label: props.label,
      labelTipProps: props.labelTipProps,
      ai: props.ai,
      aiOutput: props.aiOutput,
      fullLabel: props.fullLabel,
    }, {
      ...slots,
      ...props.formItemSlots,
    })
  },
})
</script>

<style>
.vkf-form-item.is-information{
  margin-bottom: 0;
}
.vkf-form-item--inline{
  display: inline-flex;
}

.vkf-form-item.is-empty-label > .el-form-item__label{
  display: none;
}

.vkf-form-item .el-form-item__label:dir(rtl){
  padding: 0 0 0 12px;
}


/* popper: teleported to body, JS adds is-rtl via popper-class.
   The popper has no RTL ancestor in the teleport target, so we must
   set direction/alignment here. element-plus option.scss gives items
   no explicit text-align, relying on the parent's direction — hence
   why direction: rtl is required (not just flipped padding). */
.el-popper.is-rtl {
  direction: rtl;
  text-align: right;
}

.el-form-item--label-top .el-form-item__label:dir(rtl) {
  text-align: right;
}
.vkf-form-item-label__actions:dir(rtl) {
  float: left;
}

/* Required asterisk position in RTL */
.el-form-item.is-required:not(.is-no-asterisk):dir(rtl).asterisk-left > .el-form-item__label:before,
.el-form-item.is-required:not(.is-no-asterisk):dir(rtl).asterisk-left > .el-form-item__label-wrap > .el-form-item__label:before {
  margin-right: 0;
  margin-left: 4px;
}

.el-form-item.is-required:not(.is-no-asterisk):dir(rtl).asterisk-right > .el-form-item__label:after,
.el-form-item.is-required:not(.is-no-asterisk):dir(rtl).asterisk-right > .el-form-item__label-wrap > .el-form-item__label:after {
  margin-left: 0;
  margin-right: 4px;
}

/* Error message position in RTL */
.el-form-item__error:dir(rtl) {
  left: auto;
  right: 0;
}

.el-form-item__error--inline:dir(rtl) {
  margin-left: 0;
  margin-right: 10px;
}

.el-form-item--label-right .el-form-item__label:dir(rtl) {
  justify-content: flex-start;
}
.el-form-item--label-left .el-form-item__label:dir(rtl) {
  justify-content: flex-end;
}

.el-form--inline:dir(rtl) .el-form-item {
  margin-right: 0;
  margin-inline-end: 32px;
}

.el-form--inline:dir(rtl) .el-form-item:last-child {
  margin-inline-end: 0;
}

.el-button+.el-button:dir(rtl) {
  margin-left: 0;
  margin-inline-start: 8px;
}

</style>
