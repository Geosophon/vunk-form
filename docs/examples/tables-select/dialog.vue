<script lang="ts" setup>
import type { __VkTablesV1 } from '@vunk/plus/components/tables-v1'
import { VkfTablesSelect } from '@vunk-form/components/tables-select'
import { computed, ref } from 'vue'
import { __VkfForm, VkfForm } from '@vunk/form'
import { setData } from '@vunk/core'
import { objectKeys } from '@vunk/shared/object'
/* tables */
const data = Array.from({ length: 100 }).map((_, i) => {
  return {
    name: `name-${i + 1}`,
    label: `label-${i + 1}`,
  }
})
const currentPage = ref(1)
const pageSize = ref(10)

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

/* query */
const queryData = ref({
  name: '',
  label: '',
})
const queryItems: __VkfForm.FormItem[] = [
  {
    templateType: 'VkfInput',
    label: '姓名',
    prop: 'name',
  },
  {
    templateType: 'VkfInput',
    label: '标签',
    prop: 'label',
  },
]
/* endof query */

const theData = computed(() => {
  return data
    .filter((v) => {
      return objectKeys(queryData.value).every((key) => {
        if (queryData.value[key] === '') {
          return true
        }
        return v[key].includes(queryData.value[key])
      })
      
    })
    .slice((currentPage.value - 1) * pageSize.value, currentPage.value * pageSize.value)
})

const value = ref([
  {
    name: 'name-1',
    label: 'label-1',
  },
  {
    name: 'name-2',
    label: 'label-2',
  },
])


</script>
<template>
  <VkfTablesSelect
    v-model="value"
    v-model:current-page="currentPage"
    v-model:page-size="pageSize"
    :dialog-class="'tables-select-with-layout'"
    :data="theData"

    oid-field="name"
    label-field="label"

    :columns="columns"
    :total="theData.length"
    check-trigger="rowClick"
    :clearable="true"
  >
    <template #dialog>
      <div class="tables-select-query-tree">
        left
      </div>
      <VkfForm
        class="tables-select-query-form"
        :form-items="queryItems"
        :inline="true"
        :data="queryData"
        @set-data="setData(queryData, $event)"
      ></VkfForm>
    </template>
  </VkfTablesSelect>
</template>

<style>
.vkf-tables-select__dialog{
  width: 80% ;
}

.tables-select-with-layout .el-dialog__body{
  display: grid;
  grid-template-columns: auto 1fr; /* 左侧1份宽度，右侧2份宽度 */
  grid-template-rows: auto 2fr;   /* 上部和下部 */
  overflow: hidden;
}

.tables-select-query-tree{
  /* 占左侧 */
  grid-area: 1 / 1 / 3 / 2; /* 左侧跨两行 */
  margin-right: var(--gap-m);
  background-color: aqua;
}

.tables-select-query-form{
  /* 占右侧 */
  grid-area: 1 / 2 / 2 / 3; /* 右上部分 */
}




</style>