<script lang="ts">
import { props } from './ctx'
import { defineComponent, reactive, ref, watch } from 'vue'
import { VkfTablesSelect, _VkfTablesSelectCtx } from '@vunk-form/components/tables-select'
import { NormalObject } from '@vunk/shared'
import { VkfForm } from '@vunk/form'
import { setData } from '@vunk/core'
import { debounce } from 'lodash-es'


export default defineComponent({
  name: 'VkfApiTablesSelect',
  components: {
    VkfTablesSelect,
    VkfForm,
  },
  props,
  setup (props, { emit }) {
    const debounceRead = debounce(read, 300)
    const coreProps = _VkfTablesSelectCtx.createBindProps(props, ['getRows'])
    const coreEmits = _VkfTablesSelectCtx.createOnEmits(emit)

    const queryData = ref({} as NormalObject)

    const tableState = reactive({
      data: [] as NormalObject[],
      total: 0,
    })

    const pagination = ref({
      pageSize: 10,
      start: 0,
    })

    watch(pagination, debounceRead, { deep: true , immediate: true })
    watch(queryData, debounceRead, { deep: true  })

    async function read () {
      const res = await props.readApi(queryData.value, {
        ...pagination.value,
        currentPage: (pagination.value.start / pagination.value.pageSize) + 1,
      })
      tableState.data = res.rows
      tableState.total = res.total
    }

    const defaultGetRows = async (ids: string[]) => {
      const { rows } = await props.readApi({
        ids: ids.join(','),
      })
      return rows
    }

    return {
      pagination,
      tableState,
      setData,
      queryData,
      coreProps,
      coreEmits,
      defaultGetRows,
    }
  },
})
</script>
<template>
  <VkfTablesSelect
    v-model:start="pagination.start"
    v-model:page-size="pagination.pageSize"
    :data="tableState.data"
    :total="tableState.total"
    :get-rows="getRows || defaultGetRows"

    v-bind="coreProps"
    v-on="coreEmits"
  >
    <template #dialog>
      <VkfForm
        :form-items="queryItems"
        :inline="true"
        :data="queryData"
        :inherit-templates="inheritTemplates"
        @set-data="setData(queryData, $event)"
      ></VkfForm>
      <slot name="dialog"></slot>
    </template>
  </VkfTablesSelect>
</template>
