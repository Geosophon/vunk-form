<script lang="ts">
import { props } from './ctx'
import { computed, defineComponent } from 'vue'
import { createFormItemBindProps } from '@vunk-form/shared/element-plus'
import { ElFormItem, FormItemRule, useGlobalConfig } from 'element-plus'
import { useComputedReadonly } from '@vunk-form/composables'
import { isPlainObject } from '@vunk/core/shared/utils-object'
import { PATTERN_OPTIONS } from '@vunk-form/shared/rules'

import type {} from 'element-plus/es/utils'
import type {} from 'async-validator'
import type {} from '@vue/shared'

export default defineComponent({
  name: 'VkfFormItem',
  components: {
    ElFormItem,
  },
  props,
  setup (props) {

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

      if (!props.rules) {
        if (props.required) {
          data.push({
            required: true,
          })
        }
      }
      if (isPlainObject(props.rules)) {
        data = [props.rules as FormItemRule]
      }

      if (Array.isArray(props.rules)) {
        data = props.rules as FormItemRule[]

        // 如果 required 为 true，但是 rules 中没有 required 为 true 的，就添加一个
        if (props.required) {
          if (!props.rules.find(item => item.required)) {
            data.push({
              required: true,
            })
          }
        }
   
  
      }


      data = data.filter((rule) => {
        if (!rule) return

        if (isPlainObject(rule)) {
          // 取出掉所有 data-* 的自定义属性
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


    return {
      formItemBindProps,
      readonly,
      rules,
      localeName,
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
      'vkf-form-item--label-right': labelPosition === 'right',
    }"
    :size="formItemSize"
    :rules="rules"
  >   
    <template v-for="(item, key) of formItemSlots" #[key]="e" :key="key">
      <component :is="item?.(e)"></component>
    </template>
    <slot></slot>
  </ElFormItem>
</template>
<style>

.vkf-form-item.vkf-form-item--label-right.el-form-item{
  display: flex;
}
.vkf-form-item.vkf-form-item--label-right.el-form-item .el-form-item__label{
  display: inline-flex;


}
.vkf-form-item.vkf-form-item--label-right.el-form-item.el-form-item--default .el-form-item__label{
  height: 32px;
  line-height: 32px;
  margin-bottom: 0;
}



.vkf-form-item--inline{
  display: inline-flex;
}
</style>
