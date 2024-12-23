<script lang="ts">
import { props, emits } from './ctx'
import { computed, defineComponent, ref, watch } from 'vue'
import { VkfSelect } from '@vunk-form/components/select'
import { VkTablesV1Checkbox, _VkTablesV1CheckboxCtx } from '@vunk/plus/components/tables-v1-checkbox'
import { ElDialog } from 'element-plus'
import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { compareArray } from '@vunk/shared/array'
import { NormalObject } from '@vunk/shared'

export default defineComponent({
  name: 'VkfTablesSelect',
  components: {
    VkfSelect, 
    VkTablesV1Checkbox,
    ElDialog,
  },
  props,
  emits,
  setup (props, { emit }) {
    const formItemProps = _VkfFormItemCtx.createBindProps(props)
    const tablesProps = _VkTablesV1CheckboxCtx.createBindProps(props)
    const tablesEmits = _VkTablesV1CheckboxCtx.createOnEmits(emit, ['update:modelValue'])
    const dialogVisible = ref(false)

    // getRows: 根据 oidField 从获取行数据
    const backupRowMap = ref(new Map<string, NormalObject>())

    const selectOptions = computed(() => {
      return props.modelValue.map((item) => {
        const backupRow = backupRowMap.value.get(item[props.oidField])
        return {
          label: item[props.labelField] 
            || backupRow?.[props.labelField],
          value: item,
        }
      })
    })
    const selectValue = computed(() => {
      return props.multiple ? props.modelValue : props.modelValue[0]
    })

    /* getRows */

    watch(
      () => selectOptions.value.filter((v) => !v.label), 
      (rows) => {
        readItems(rows.map((v) => v.value[props.oidField]))
      }, 
      { immediate: true },
    )


    async function readItems (ids: string[]) {

      const idRows = ids
        .filter((v) => !backupRowMap.value.has(v))
        .map(id => ({ [props.oidField]: id }))


      if (!idRows.length) {
        return
      }

      const { updateRows, addMap } =  compareArray(props.data, idRows, props.oidField)

      // updateRows 表示可以从 data 中获取的行
      updateRows.forEach((row) => {
        backupRowMap.value.set(row[props.oidField], row)
      })

      if (!addMap.size) {
        return
      }
      // addMap 表示无法从 data 中获取的行
      const oids = Array.from(addMap.keys())
      // 从方法中获取行数据
      const rows = await props.getRows(oids)
      rows.forEach((row) => {
        backupRowMap.value.set(row[props.oidField], row)
      })


    }
    /* endof getRows */

    return {
      formItemProps,
      selectOptions,
      tablesProps,
      tablesEmits,
      dialogVisible,
      selectValue,
    }
  },
})
</script>
<template>
  <VkfSelect
    :multiple="multiple"
    :options="selectOptions"
    :model-value="selectValue"
    :clearable="clearable"
    :popper-class="'vkf-tables-select__popper'"
    :value-key="oidField"
    @update:model-value="$emit('update:modelValue', $event)"
    @visible-change="dialogVisible = true"
  ></VkfSelect>

  <ElDialog
    v-model="dialogVisible"
    :title="label ?? '请选择'"
    append-to-body
    :model-class="'vkf-tables-select__model'"
    class="vkf-tables-select__dialog"
  >
    <VkTablesV1Checkbox
      v-bind="tablesProps"
      v-on="tablesEmits"
      @update:model-value="$emit('update:modelValue', $event)"
    >
    </VkTablesV1Checkbox>
  </ElDialog>
</template>
<style>
.vkf-tables-select__popper{
  display: none;
}

</style>