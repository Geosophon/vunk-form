<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, ref, computed } from 'vue'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
// import { VkfDatePicker } from '@vunk-form/components/date-picker'

import { useComputedReadonly } from '@vunk-form/composables'
import { useLocale } from '@vunk-form/composables/element-plus'
import { Popup } from 'vant'
import { DatePicker, TimePicker } from '@varlet/ui'
import { ElTabPane, ElTabs, dayjs, ElDatePicker } from 'element-plus'

import 'vant/es/popup/style'
import '@varlet/ui/es/date-picker/date-picker.css'
import '@varlet/ui/es/time-picker/timePicker.css'

import type { } from 'element-plus/es/utils'
import { ElDatePickerTypeReflect, VarDatePickerTypeReflect } from './const'


export default defineComponent({
  name: 'VkfVarDatetimePicker',
  components: {
    VkfFormItem,
    ElDatePicker,
    DatePicker,
    TimePicker,
    Popup,
    ElTabPane, ElTabs,
  },
  props,
  emits,
  setup (props, { emit }) {
    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
    const { tr } = useLocale()
    const varDatePickerType = computed(() => {
      return ElDatePickerTypeReflect[props.type].varDatePickerType
    })
    const varDatePickerFormat = computed(() => {
      return VarDatePickerTypeReflect[varDatePickerType.value].format
    })
    const isRange = computed(() => {
      return !!ElDatePickerTypeReflect[props.type].isRange
    })
    const hasTime = computed(() => {
      return !!ElDatePickerTypeReflect[props.type].hasTime
    })

    /* format Time */
    const getDateFromModelValue = () => {
      return props.modelValue 
        ? dayjs(props.modelValue)
          .format(varDatePickerFormat.value) 
        : ''
    }
    const getTimeFromModelValue = () => {
      return props.modelValue 
        ? dayjs(props.modelValue)
          .format(props.useSeconds ? 'HH:mm:ss' : 'HH:mm') 
        : ''
    }
    const tansformModelValueByDateValue = (dateValue: string) => {
      if (!dateValue) return ''
      const date = dayjs(dateValue, varDatePickerFormat.value)
      if (!props.modelValue) {
        return date.format(props.valueFormat)
      } 
      return dayjs(props.modelValue)
        .year(date.year())
        .month(date.month())
        .date(date.date())
        .format(props.valueFormat)
    }
    const tansformModelValueByTimeValue = (timeValue: string) => {
      if (!timeValue) return ''
      const time = dayjs(
        timeValue, 
        props.useSeconds ? 'HH:mm:ss' : 'HH:mm',
      )
      if (!props.modelValue) {
        return time.format(props.valueFormat)
      } 
      return dayjs(props.modelValue)
        .hour(time.hour())
        .minute(time.minute())
        .second(time.second())
        .format(props.valueFormat)
    }
    const valueDate = computed({
      get () {
        return getDateFromModelValue()
      },
      set (val) {
        const nModelValue = tansformModelValueByDateValue(val)
        emit('update:modelValue', nModelValue)
      },
    })
    const valueTime = computed({
      get () {
        return getTimeFromModelValue()
      },
      set (val) {
        const nModelValue = tansformModelValueByTimeValue(val)
        emit('update:modelValue', nModelValue)
      },
    })
    /* format Time end */
    
    const readonly = useComputedReadonly(props)
    const popupShow = ref(false)
    const currentTab = ref('date')

    const inputBlur = (e: FocusEvent) => {
      const target = e.target as HTMLInputElement
      target.blur()
    }

    const preInput = () => {
      if (readonly.value) return

      // 如果填写了日期，就引导去选择时间
      if (props.modelValue && hasTime.value) {
        currentTab.value = 'time'
      } 
      
      popupShow.value = true
      
    }

    return {
      preInput,
      inputBlur,
      popupShow,
      formItemBindProps,
      varDatePickerType,
      isRange,
      hasTime,
      currentTab,
      valueTime,
      valueDate,
      tr,
    }
  },
})
</script>
<template>
  <VkfFormItem v-bind="formItemBindProps">
    <div @click.capture="preInput">
      <ElDatePicker     
        :popper-class="'var-datetime-picker-el-popover'" :model-value="modelValue" 
        :type="type"
        :readonly="true"
        :value-format="valueFormat"
        @focus="inputBlur"
      ></ElDatePicker>
    </div>

    <Popup v-model:show="popupShow" :position="'bottom'" round>
      <ElTabs 
      
        v-model="currentTab"
        class="var-datetime-picker-el-tabs"
        :class="{
          'is-hidden': !hasTime,
        }"
      >
        <ElTabPane :label="valueDate || tr('el.datepicker.selectDate', '选择日期')" name="date">
          <DatePicker 
     
            v-model="valueDate" 
            :type="varDatePickerType"

            :range="isRange"
            :allowed-dates="allowedDates"
          ></DatePicker>
        </ElTabPane>

        <ElTabPane 
          v-if="hasTime" 
          :label="valueTime || tr('el.datepicker.selectTime', '选择时间')" 
          name="time"
        >
          <TimePicker 
            v-model="valueTime"
            format="24hr"
          >
          </TimePicker>
        </ElTabPane>
      </ElTabs>
    </Popup>
  </VkfFormItem>
</template>
<style>
:root{
  --color-primary: var(--el-color-primary);
}
.var-datetime-picker-el-popover {
  display: none;
}
.var-datetime-picker-el-tabs.is-hidden .el-tabs__header{
  display: none;
}
.var-datetime-picker-el-tabs .el-tabs__header{
  margin-bottom: 0;
}
.var-datetime-picker-el-tabs .el-tabs__header .el-tabs__nav-wrap{
/* var(--date-picker-title-padding); */
  padding-left: var(--date-picker-title-padding);
  padding-right: var(--date-picker-title-padding);
}
</style>