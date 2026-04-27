<script lang="ts">
import { props, emits } from './ctx'
import { computed, defineComponent, ref, watch } from 'vue'
import { VkfSelect } from '@vunk-form/components/select'
import { VkTablesV1Checkbox, _VkTablesV1CheckboxCtx } from '@vunk/plus/components/tables-v1-checkbox'
import { ElDialog } from 'element-plus'
import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { compareArray } from '@vunk/shared/array'
import { NormalObject } from '@vunk/shared'
import { isNotEmptyObject } from '@vunk/shared/object'
import { useComputedReadonly } from '@vunk-form/composables'
import { useLocale } from '@vunk-form/composables/element-plus'

export default defineComponent({
  name: 'VkfTablesSelect',
  components: {
    VkfSelect, 
    VkTablesV1Checkbox,
    ElDialog,
  },
  inheritAttrs: false,
  props,
  emits,
  setup (props, { emit }) {
    const formItemProps = _VkfFormItemCtx.createBindProps(props)
    const tablesProps = _VkTablesV1CheckboxCtx.createBindProps(props, ['modelValue'])
    const tablesEmits = _VkTablesV1CheckboxCtx.createOnEmits(emit, ['update:modelValue'])
    const readonly = useComputedReadonly(props)
    const { tr } = useLocale()
    const dialogVisible = ref(false)


    // getRows: 根据 oidField 从获取行数据
    const backupRowMap = ref(new Map<string, NormalObject>())

    /* 兼容 stringify  */
    const theModelValue = computed({
      get: () => {
        if (
          props.stringify
          && typeof props.modelValue === 'string'
        ) {
          return props.modelValue 
            ? props.modelValue
              .split(',')
              .map((v) => ({ [props.oidField]: v }))
            : []
        } 
        return props.modelValue as NormalObject[]
      },
      set: (modelValue: NormalObject[] | NormalObject) => {
        if (!Array.isArray(modelValue)) {
          modelValue = modelValue ? [modelValue] : []
        }
        if (
          props.stringify
        ) {
          const value = modelValue.reduce((a, v) => {
            if (
              isNotEmptyObject(v) && v[props.oidField] !== undefined
            ) {
              a.push(v[props.oidField])
            }
            return a
          }, [] as string[]).join(',')

          emit('update:modelValue', value)
          return
        } 

        emit('update:modelValue', modelValue as NormalObject[])
      },
    })
    /* 兼容 stringify */


    /* select */
    const selectOptions = computed(() => {
      return theModelValue.value.map((item) => {
        const backupRow = backupRowMap.value.get(item[props.oidField])
        return {
          label: item[props.labelField] 
            || backupRow?.[props.labelField],
          value: item,
        }
      })
    })
    const selectValue = computed(() => {
      return props.multiple ? theModelValue.value : theModelValue.value[0]
    })
    /* endof select */

    /* getRows */
    watch(
      () => selectOptions.value.filter((v) => !v.label), 
      (rows) => {
        if (!rows.length) {
          return
        }
        readItems(rows.map((v) => v.value[props.oidField]))
          .then(() => {
            if (props.stringify) return
            if (!props.updateWhenCompleted) return

            const newModelValue = theModelValue.value.reduce((a, v) => {
              const backupRow = backupRowMap.value.get(v[props.oidField])
              backupRow ? a.push(backupRow) : a.push(v)
              return a
            }, [] as NormalObject[])

            theModelValue.value = newModelValue
          })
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

      const { updateRows, addMap } = compareArray(props.data, idRows, props.oidField)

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
      theModelValue,
      readonly,
      tr,
    }
  },
})
</script>
<template>
  <VkfSelect
    v-bind="{
      ...formItemProps,
      ...$attrs,
    }"
    :multiple="multiple"
    :options="selectOptions"
    :model-value="selectValue"
    :clearable="clearable"
    :popper-class="'vkf-tables-select__popper'"
    :value-key="oidField"
    :readonly="readonly"
    :placeholder="placeholder"
    @update:model-value="theModelValue = $event"
    @visible-change="!readonly && (dialogVisible = true)"
  ></VkfSelect>

  <ElDialog
    v-model="dialogVisible"
    :title="placeholder || label || tr('el.select.placeholder', '请选择')"
    append-to-body
    :model-class="'vkf-tables-select__model'"
    class="vkf-tables-select__dialog"
    :class="dialogClass"
  >
    <slot name="dialog"></slot>
    <VkTablesV1Checkbox
      v-bind="tablesProps"
      v-model="theModelValue"
      v-on="tablesEmits"
    >
    </VkTablesV1Checkbox>
  </ElDialog>
</template>
<style>
.vkf-tables-select__popper{
  display: none;
}

</style>