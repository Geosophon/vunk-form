<script lang="ts" setup>
import type { __VkTablesV1 } from '@vunk/plus/components/tables-v1'
import { VkfTablesSelect } from '@vunk-form/components/tables-select'
import { computed, ref } from 'vue'
/* tables */
const data = Array.from({ length: 100 }).map((_, i) => {
  return {
    name: `name-${i + 1}`,
    label: `label-${i + 1}`,
  }
})
const currentPage = ref(1)
const pageSize = ref(10)
const theData = computed(() => {
  return data.slice((currentPage.value - 1) * pageSize.value, currentPage.value * pageSize.value)
})
const columns: __VkTablesV1.Column[] = [
  {
    prop: 'name',
    label: '姓名',
  },
  {
    prop: 'label',
    label: '标签',
  },
]
/* end of tales */

const value = ref([
  {
    name: 'name-1',
    label: 'label-1',
  },
])

const value2 = ref('name-99')
async function getRows (ids: string[]) {
  return data.filter((v) => ids.includes(v.name))
}

</script>
<template>
  {{ value }}
  <VkfTablesSelect
    v-model="value"
    v-model:current-page="currentPage"
    v-model:page-size="pageSize"
    :data="theData"

    oid-field="name"
    label-field="label"

    :columns="columns"
    :total="100"
    check-trigger="rowClick"
    :clearable="true"
    :multiple="false"
  ></VkfTablesSelect>


  {{ value2 }}
  <VkfTablesSelect
    v-model="value2"
    v-model:current-page="currentPage"
    v-model:page-size="pageSize"
    :stringify="true"
    :data="theData"

    oid-field="name"
    label-field="label"

    :columns="columns"
    :total="100"
    check-trigger="rowClick"
    :clearable="true"
    :multiple="false"
    :get-rows="getRows"
  ></VkfTablesSelect>
</template>

<style>
.vkf-tables-select__dialog{
  width: 80% ;
}
</style>