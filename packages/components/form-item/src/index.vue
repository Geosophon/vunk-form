<script lang="ts">
import { props } from './ctx'
import { computed, defineComponent } from 'vue'
import { createFormItemBindProps } from '@vunk-form/shared/element-plus'
import { ElFormItem, FormItemRule, useGlobalConfig, ElIcon, ElTooltip, ElButton } from 'element-plus'
import { useComputedReadonly } from '@vunk-form/composables'
import { isPlainObject } from '@vunk/core/shared/utils-object'
import { PATTERN_OPTIONS } from '@vunk-form/shared/rules'
import { Warning } from '@element-plus/icons-vue'

import type {} from 'element-plus/es/utils'
import type {} from 'async-validator'
import type {} from '@vue/shared'
import { NormalObject } from '@vunk/shared'

export default defineComponent({
  name: 'VkfFormItem',
  components: {
    ElFormItem,
    ElIcon,
    ElTooltip: ElTooltip as never,
    Warning,
    ElButton,
  },
  props,
  setup (props, { slots }) {

    const formItemBindProps = createFormItemBindProps(props, ['rules'])
    const readonly = useComputedReadonly(props)
    const globalConfig = useGlobalConfig()

    /**
     * @example 'zh-cn'
     */
    const localeName = computed(() => {
      return globalConfig.value?.locale?.name
    })

    /* set Message */
    const requiredMessage = `${props.label || '该字段'}不能为空`
    const setDefaultMessage = (rule: FormItemRule) => {
      if (localeName.value === 'zh-cn')  {
        if (rule.message) return
        if (rule.required) {
          rule.message = requiredMessage
        } 

        const ruleInfo = PATTERN_OPTIONS.find(i => i.value === rule.pattern)

        if (ruleInfo) {
          rule.message = `输入 ${props.label || '该字段'} ${ruleInfo.title}`
        }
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

    // ref: https://element-plus.org/zh-CN/component/form.html#formitem-slots
    const elFormItemSlots = computed(() => {
      const slots = {} as NormalObject
      const keys = ['label', 'default', 'error']
      const formItemSlots = props.formItemSlots
      if (formItemSlots) {
        Object.keys(formItemSlots).forEach((key) => {
          if (keys.includes(key)) {
            slots[key] = formItemSlots?.[key]
          }
        })
      }
      return slots
    }) 
    const customSlots = computed(() => {
      const theSlots = {
        labelActions: slots?.labelActions 
          ? () => slots.labelActions?.() 
          : undefined,
      } as NormalObject

      const keys = ['labelActions', 'after']
      const formItemSlots = props.formItemSlots

      formItemSlots && Object.keys(formItemSlots)
        .filter((key) => keys.includes(key))
        .forEach((key) => {
          const slot = formItemSlots?.[key]
          if (slot) {
            theSlots[key] = slot
          }
        })
      return theSlots
    })


    return {
      formItemBindProps,
      readonly,
      rules,
      localeName,
      elFormItemSlots,
      customSlots,
    }
  },
})
</script>
<template>
  <ElFormItem 
    v-bind="formItemBindProps"
    :ref="elRef"
    class="vkf-form-item"
    :class="{
      'is-readonly': readonly,
      'vkf-form-item--inline': inline,
      'is-empty-label': !label,
      'is-information': information,
      'has-label-actions': customSlots.labelActions,
    }"
    :size="formItemSize"
    :rules="rules"
  >
    <template
      v-if="!formItemSlots?.label
        && (label || labelTip)
      " 
      #label
    >
      <span>{{ label }}</span>
      <ElTooltip
        v-if="labelTip" 
        :content="labelTip"
      >
        <ElButton text class="vkf-form-item-label-tip-button">
          <ElIcon><Warning /></ElIcon>
        </ElButton>
      </ElTooltip>

      <div
        v-if="customSlots.labelActions"
        class="vk-form-item-label__actions"
      >
        <component :is="customSlots.labelActions"></component>
      </div>
    </template>

    <template 
      v-for="(item, key) of elFormItemSlots" 
      #[key]="e" 
      :key="key"
    >
      <component :is="item?.(e)"></component>
    </template>


    <slot></slot>

    <component 
      :is="customSlots.after"
      v-if="customSlots.after"
    ></component>



    <div 
      v-if="formItemTip"
      class="vkf-form-item__tip"
      :class="formItemTipClass"
    >
      <span>{{ formItemTip }}</span> 
    </div>
  </ElFormItem>
</template>
<style>

.vkf-form-item.is-information{
  margin-bottom: 0;
}

.vkf-form-item--inline{
  display: inline-flex;
}
.vkf-form-item__tip {
  color: var(--el-text-color-secondary);
}

.vkf-form-item-label-tip-button:hover .el-icon {
  color: var(--el-color-primary);
}
.vkf-form-item-label-tip-button .el-icon {
  margin-top: -0.18em;
}
.vkf-form-item-label-tip-button.el-button{
  margin-left: 4px;
  padding: 4px;
}

.vkf-form-item.is-empty-label .el-form-item__label:before{
  display: none;
}

.vkf-form-item.has-label-actions > .el-form-item__label {
  width: 100%;
  padding-right: 0;
}

.vk-form-item-label__actions {
  float: right;
  align-items: center;
  display: none;
  height: 1.8em;
}

.el-form-item--label-top .vk-form-item-label__actions {
  display: inline-flex;
}

</style>
