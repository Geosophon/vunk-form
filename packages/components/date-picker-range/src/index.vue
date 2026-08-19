<script lang="ts">
import { props, emits } from './ctx'
import { computed, defineComponent, WritableComputedRef } from 'vue'
import { VkfDatePicker, _VkfDatePickerCtx } from '@vunk-form/components/date-picker'
import { FormItemRule } from 'element-plus'
import { useLocale } from '@vunk-form/composables/element-plus'


export default defineComponent({
  name: 'VkfDatePickerRange',
  components: {
    VkfDatePicker,
  },
  props,
  emits,
  setup (props, { emit }) {
    const rawCoreProps = _VkfDatePickerCtx.createBindProps(props)
    const coreEmits = _VkfDatePickerCtx.createOnEmits(emit, ['update:modelValue'])
    const { tr } = useLocale()

    const coreProps = computed(() => ({
      ...rawCoreProps.value,
      startPlaceholder: props.startPlaceholder || tr('el.datepicker.startTime', '开始时间'),
      endPlaceholder: props.endPlaceholder || tr('el.datepicker.endTime', '结束时间'),
    }))


    const modelValue = computed({
      get: () => [props.startValue, props.endValue],
      set: (val) => {
        emit('update:startValue', val?.[0])
        emit('update:endValue', val?.[1])
      },
    }) as WritableComputedRef<[string, string]>

    const prop = computed(() => {
      const pArr: string[] = []
      props.startProp && pArr.push(props.startProp)
      props.endProp && pArr.push(props.endProp)
      return pArr.join(',')
    })

    const rulesProp = computed(() => {
      const rules = props.rules ?
        Array.isArray(props.rules) 
          ? props.rules 
          : [props.rules]
        : []

      if (!rules.length && props.required) {
        rules.push({ required: true })
      }

      rules.forEach((rule: FormItemRule) => {
        if (rule.required) {
          rule.validator = () => {
            if (props.startValue && props.endValue) {
              return true
            } else {
              return false
            }
          }
        }
      })

      return rules
    })

  
    return {
      coreProps,
      coreEmits,
      modelValue,
      rulesProp,
      prop,
    }
  },
})
</script>
<template>
  <div
    v-show="selectOptions.length"
    class="vkf-date-picker-range-select"
  >
    <div
      v-for="item of selectOptions"
      :key="item.label"
      class="vkf-date-picker-range-select-item"
      @click="modelValue = item.value"
    >
      {{ item.label }}
    </div>
  </div>

  <VkfDatePicker
    v-model="modelValue"
    :prop="prop"
    v-bind="coreProps"
    :rules="rulesProp"
    v-on="coreEmits"
  >
  </VkfDatePicker>
</template>
<style>
.vkf-date-picker-range-select{
  display: flex;
  flex-wrap: wrap;
  margin-bottom: 8px;
}
.vkf-date-picker-range-select-item{
  padding: 4px;
  border: var(--el-border);
  border-radius: var(--el-border-radius-base);
  cursor: pointer;
}

.vkf-date-picker-range-select-item:hover{
  background-color: var(--el-color-primary-light-9);
  color: var(--el-color-primary);
  
  
}

.vkf-date-picker-range-select-item + .vkf-date-picker-range-select-item{
  margin-left: 8px;
}
</style>