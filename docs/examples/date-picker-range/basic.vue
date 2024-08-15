<script lang="ts" setup>
import { VkfDatePickerRange } from '@vunk-form/components/date-picker-range'
import { ref } from 'vue'
import { ElButton, ElForm } from 'element-plus'

const elFormNode = ref<InstanceType<typeof ElForm>>()

const data =  ref({
  startValue: '',
  endValue: '',
})

function handleValidate () {
  elFormNode.value?.validate().then(() => {
    console.log('validate success', data.value)
  }).catch(() => {
    console.log('validate failed')
  })
}

</script>
<template>
  <ElForm ref="elFormNode" :model="data">
    <ElButton @click="handleValidate">
      Validate
    </ElButton>
    value | {{ data.startValue }} - {{ data.endValue }}
    <VkfDatePickerRange
      v-model:startValue="data.startValue"
      v-model:endValue="data.endValue"
      :start-prop="'startValue'"
      :end-prop="'endValue'"
      :value-format="'YYYY-MM-DD'"
      :required="true"
    ></VkfDatePickerRange>
  </ElForm>
</template>