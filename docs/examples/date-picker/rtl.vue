<script lang="ts" setup>
import { VkfDatePicker } from '@vunk-form/components/date-picker'
import { VkfForm } from '@vunk-form/components/form'
import { ref } from 'vue'

const valueDate = ref<Date | string>('2025-06-05')
const valueDatetime = ref<Date | string>('2025-06-05 12:30:00')
const valueDaterange = ref<[string, string]>(['2025-06-01', '2025-06-10'])
const valueDatetimerange = ref<[string, string]>(['2025-06-01 00:00:00', '2025-06-10 23:59:59'])
const valueWeek = ref<string>('2025-06-01')
const valueMonth = ref<string>('2025-06')
const valueYear = ref<string>('2025')
const valueDates = ref<string[]>(['2025-06-05', '2025-06-10'])
</script>
<template>
  <h4>LTR（对照组）</h4>

  <p>date</p>
  <VkfDatePicker v-model="valueDate" />

  <p>datetime</p>
  <VkfDatePicker v-model="valueDatetime" type="datetime" />

  <p>daterange</p>
  <VkfDatePicker v-model="valueDaterange" type="daterange" />

  <p>datetimerange</p>
  <VkfDatePicker v-model="valueDatetimerange" type="datetimerange" />

  <p>week</p>
  <VkfDatePicker v-model="valueWeek" type="week" />

  <p>month</p>
  <VkfDatePicker v-model="valueMonth" type="month" />

  <p>year</p>
  <VkfDatePicker v-model="valueYear" type="year" />

  <p>dates（多选）</p>
  <VkfDatePicker v-model="valueDates" type="dates" />

  <h4>RTL</h4>
  <VkfForm dir="rtl">
    <p>date</p>
    <VkfDatePicker v-model="valueDate" />

    <p>datetime</p>
    <VkfDatePicker v-model="valueDatetime" type="datetime" />

    <p>daterange</p>
    <VkfDatePicker v-model="valueDaterange" type="daterange" />

    <p>datetimerange</p>
    <VkfDatePicker v-model="valueDatetimerange" type="datetimerange" />

    <p>week</p>
    <VkfDatePicker v-model="valueWeek" type="week" />

    <p>month</p>
    <VkfDatePicker v-model="valueMonth" type="month" />

    <p>year</p>
    <VkfDatePicker v-model="valueYear" type="year" />

    <p>dates（多选）</p>
    <VkfDatePicker v-model="valueDates" type="dates" />
  </VkfForm>
</template>
