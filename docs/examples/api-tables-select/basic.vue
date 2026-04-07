<script lang="ts" setup>
import { VkfApiTablesSelect, __VkfApiTablesSelect } from '@vunk-form/components/api-tables-select'
import { setData } from '@vunk/core'
import { __VkfForm } from '@vunk/form'
import { ref } from 'vue'
const data = Array.from({ length: 100 }).map((_, index) => ({
  id: index,
  label: `label${index}`,
}))

const readApi: __VkfApiTablesSelect.ReadApi = async (query, pagination) => {
  let theData = [...data]
  if (query.ids) {
    theData = theData.filter(item => query.ids.includes(item.id))
  }
  if (query.label) {
    theData = theData.filter(item => item.label.includes(query.label))
  }
  if (pagination) {
    theData = theData.slice(
      pagination.start,
      pagination.start + pagination.pageSize,
    )
  }

  return {
    rows: theData,
    total: theData.length,
  }
}

const columns: __VkfApiTablesSelect.Column[] = [
  { 
    prop: 'id',
    label: 'id',
  },
  {
    prop: 'label',
    label: 'label',
  },
]

const queryItems: __VkfForm.FormItem[] = [
  {
    templateType: 'VkfInput',
    label: 'label',
    prop: 'label',
  },
]


const value = ref([])
const query = ref({
  label: 1,
})
</script>
<template>
  {{ value }}
  <VkfApiTablesSelect
    v-model="value"
    :query="query"
    :read-api="readApi"
    :columns="columns"
    :query-items="queryItems"
    class="select-w-full"
    @set-data:query="setData(query, $event)"
  ></VkfApiTablesSelect>
</template>