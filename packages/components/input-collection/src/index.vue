<script lang="tsx">
import type { SetDataEvent } from '@vunk/core'
import type { __VkTableColumns } from '@vunk/plus/components/table-columns'
import type { NormalObject } from '@vunk/shared'
import { Minus, Plus } from '@element-plus/icons-vue'
import { ensetData, getValue } from '@vunk/core'
import { VkfFieldset } from '@vunk-form/components/fieldset'
import { _VkfFormItemCtx, VkfFormItem } from '@vunk-form/components/form-item'
import { VkfFormItemRenderer } from '@vunk-form/components/form-item-renderer'
import { VkfRendererData } from '@vunk-form/components/renderer-data'
import { VkfTemplateInstancesProvider } from '@vunk-form/components/template-instances-provider'
import { VkfTemplatesDefault } from '@vunk-form/components/templates-default'
import { useComputedReadonly } from '@vunk-form/composables'
import { VkTableColumns } from '@vunk/plus/components/table-columns'
import { ElButton, ElTable } from 'element-plus'
import { cloneDeep } from 'lodash-es'
import { computed, defineComponent, Fragment, ref } from 'vue'
import { emits, props } from './ctx'

export default defineComponent({
  name: 'VkfInputCollection',
  components: {
    ElTable,
    ElButton,
    VkTableColumns,
    VkfFormItem,
    VkfTemplateInstancesProvider,
    VkfTemplatesDefault: VkfTemplatesDefault as never,
    VkfRendererData,
  },
  props,
  emits,
  setup (props, { emit }) {
    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
    const readonly = useComputedReadonly(props)
    const formData = computed(() => {
      if (!props.prop || props.prop.length === 0) {
        return props.modelValue
      }
      const data = {} as NormalObject
      ensetData(data, {
        k: props.prop,
        v: props.modelValue,
      })
      return data
    })
    const innerCtx = {
      addExpandRowKey,
      removeExpandRowKey,
      getExpandRowKeys,
    }


    const fullColumns = computed(() => {
      return props.columns.map((column) => {
        return {
          ...column,
          slots: (e) => {
            const prop = [
              props.prop ?? [],
              e.$index,
              column.prop,
            ].flat()

            const formItemProps = {
              prop,
              readonly: readonly.value,
              templateType: column.templateType,
              templateProps: column.templateProps,
            }

            return (
              <VkfFormItemRenderer
                source={[
                  {
                    ...formItemProps,
                    ...column.createTemplateProps?.(
                      e,
                      formItemProps,
                      innerCtx,
                    ),
                  },
                ]}
              >
              </VkfFormItemRenderer>
            )
          },
        } as __VkTableColumns.Source
      })
    })
    const expandFormItemRaws = computed(() => props.columns.filter(e => e.expandVisible))

    const expandColumn = {
      type: 'expand',
      slots: (e) => {
        const source = expandFormItemRaws.value.map((column) => {
          const prop = [
            props.prop ?? [],
            e.$index,
            column.prop,
          ].flat()

          const formItemProps = {
            prop,
            label: column.label,
            readonly: readonly.value,
            templateType: column.templateType,
            templateProps: column.templateProps,
          }

          return {
            ...formItemProps,
            ...column.createTemplateProps?.(e, formItemProps, 
              innerCtx,
            ),
          }
        })
        return (
          <VkfFieldset
            class="vk-input-collection__expand-fieldset"
            label-width="auto"
            label-position="right"
          >
            <VkfFormItemRenderer
              source={source}
            >
            </VkfFormItemRenderer>
          </VkfFieldset>
        )
      },
    } as __VkTableColumns.Source

    const buttonsColumn = computed(() => ({
      label: '操作',
      align: 'center',
      width: '85',
      hidden: readonly.value || !props.splicable,
      className: 'vk-input-collection__buttons',
      slots: ({ $index }) => (
        <Fragment>
          <ElButton
            size="small"
            icon={Plus}
            circle
            onClick={() => handlePlus($index)}
          >
          </ElButton>
          <ElButton
            size="small"
            icon={Minus}
            circle
            onClick={() => handleMinus($index)}
          >
          </ElButton>
        </Fragment>
      ),
    }) as __VkTableColumns.Source)

    const allColumns = computed(() => {
      const data = [
        ...fullColumns.value,
        buttonsColumn.value,
      ]
      if (expandFormItemRaws.value.length) {
        data.unshift(expandColumn)
      }
      return data
    })

    function handlePlus (index: number) {
      const data = cloneDeep(props.modelValue)
      data.splice(
        index + 1,
        0,
        cloneDeep(props.defaultItemValue),
      )
      emit('update:modelValue', data)

      setExpandRowKeys([])
    }
    function handleMinus (index: number) {
      const data = cloneDeep(props.modelValue)
      data.splice(index, 1)
      emit('update:modelValue', data)

      setExpandRowKeys([])
    }

    const addToFirst = () => {
      emit('update:modelValue', [
        cloneDeep(props.defaultItemValue),
        ...(props.modelValue ?? []),
      ])
      setExpandRowKeys([])
    }

    const handleFormSetData = (e: SetDataEvent) => {
      const data = cloneDeep(formData.value)
      ensetData(data, e)
      emit('update:modelValue', getValue(data, props.prop))
    }

    /* expandRowKeys 保留 */
    const ROW_KEY = '_row_key'
    const tableData = computed(() => {
      return props.modelValue?.map((e, index) => {
        return {
          ...e,
          [ROW_KEY]: `${index}`,
        }
      })
    })
    const expandRowKeys = ref<string[]>([])

    if (props.defaultExpandAll) {
      expandRowKeys.value = tableData.value.map(e => e[ROW_KEY])
    }
    const handleExpandChange = (row, expandedRows: NormalObject[]) => {
      expandRowKeys.value = expandedRows.map(e => e[ROW_KEY])
    }
    function setExpandRowKeys (v: string[]) {
      expandRowKeys.value = v
    }
    function addExpandRowKey (v: string) {
      if (expandRowKeys.value.indexOf(v) === -1) {
        expandRowKeys.value.push(v)
      }
    }
    function removeExpandRowKey (v: string) {
      for (let i = 0; i < expandRowKeys.value.length; i++) {
        if (expandRowKeys.value[i] === v) {
          expandRowKeys.value.splice(i, 1)
          break
        }
      }
    }
    function getExpandRowKeys () {
      return expandRowKeys.value
    }
    /* endof expandRowKeys 保留 */

    return {
      addToFirst,
      formItemBindProps,
      readonly,
      handleFormSetData,
      formData,
      Plus,
      expandRowKeys,
      handleExpandChange,
      tableData,
      ROW_KEY,
      allColumns,
    }
  },
})
</script>

<template>
  <VkfTemplateInstancesProvider>
    <template #placeholder>
      <VkfTemplatesDefault></VkfTemplatesDefault>
    </template>

    <VkfRendererData
      :data="formData"
      @set-data="handleFormSetData"
    >
      <VkfFormItem
        v-bind="formItemBindProps"
      >
        <template
          v-if="!readonly && splicable && labelActions"
          #labelActions
        >
          <ElButton
            size="small" :icon="Plus"
            @click="addToFirst"
          >
            添加
          </ElButton>
        </template>

        <div
          v-if="!readonly && splicable && !labelActions"
          class="vkf-input-collection-options"
        >
          <ElButton type="primary" @click="addToFirst">
            添加
          </ElButton>
        </div>

        <ElTable
          :data="tableData"
          class="vkf-input-collection-table"
          :row-key="ROW_KEY"
          :expand-row-keys="expandRowKeys"
          @expand-change="handleExpandChange"
        >
          <VkTableColumns
            :source="allColumns"
          >
          </VkTableColumns>
        </ElTable>
      </VkfFormItem>
    </VkfRendererData>

    <slot></slot>
  </VkfTemplateInstancesProvider>
</template>

<style>
.vkf-input-collection-options{
  width: 100%;
  display: flex;
  justify-content: flex-end;
}
.vkf-input-collection-table{
  margin-top: var(--gap-m, 8px);
}

.vkf-input-collection-table .vkf-form-item {
  margin-bottom: 0;
}

.vk-input-collection__expand-fieldset{
  padding: 8px;
}
.vk-input-collection__expand-fieldset > .vkf-form-item{
  margin-bottom: 18px;
}

.vk-input-collection__buttons .cell{
  padding: 0;
}
</style>
