<script lang="tsx">
import { props, emits } from './ctx'
import { computed, defineComponent } from 'vue'
import { __VkTableColumns, VkTableColumns } from '@vunk/plus/components/table-columns'
import { _VkfFormItemCtx, VkfFormItem } from '@vunk-form/components/form-item'
import { ElButton, ElTable } from 'element-plus'
import { useComputedReadonly } from '@vunk-form/composables'
import { VkfTemplatesDefault } from '@vunk-form/components/templates-default'
import { VkfTemplateInstancesProvider } from '@vunk-form/components/template-instances-provider'
import { VkfFormItemRenderer } from '@vunk-form/components/form-item-renderer'
import { ensetData, SetDataEvent } from '@vunk/core'
import { cloneDeep } from 'lodash-es'
import { Plus, Minus } from '@element-plus/icons-vue'

export default defineComponent({
  name: 'VkfInputCollection',
  components: {
    ElTable,
    ElButton,
    VkTableColumns,
    VkfFormItem,
    VkfTemplateInstancesProvider,
    VkfTemplatesDefault: VkfTemplatesDefault as never,
  },
  props,
  emits,
  setup (props, { emit }) {
    
    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
    const readonly = useComputedReadonly(props)


    const fullColumns = computed(() => {
      return props.columns.map((column) => {
        return {
          ...column,
          slots: (e) => <VkfFormItemRenderer
            source={[
              {
                prop: [ props.prop, e.$index, column.prop ].flat(),
                templateType: column.templateType,
                readonly: readonly.value,
                ...column.templateProps,
                ...column.createTemplateProps?.(e),
              },
            ]}
          ></VkfFormItemRenderer>,
        } as __VkTableColumns.Source
      }) 
    })
    const buttonsColumn = computed(() => ({
      label: '操作',
      align: 'center',
      width: '120px',
      hidden: readonly.value || !props.splicable,
      slots: ({ $index }) => <>
        <ElButton size="small" icon={Plus} 
          onClick={() => handlePlus($index)}
        ></ElButton>
        <ElButton size="small" icon={Minus} 
          onClick={() => handleMinus($index)}
        ></ElButton>
      </>,
    }) as __VkTableColumns.Source) 


    function handlePlus (index: number) {
      const data = cloneDeep(props.modelValue)
      data.splice(index + 1, 0, {})
      emit('update:modelValue', data)
     
    }
    function handleMinus (index: number) {
      const data = cloneDeep(props.modelValue)
      data.splice(index, 1)
      emit('update:modelValue', data)
    }
    
    const addToFirst = () => {
      emit('update:modelValue', [
        {},
        ...props.modelValue,
      ])
    }

    const handleFormSetData = (e: SetDataEvent) => {
      const data = cloneDeep(props.modelValue)
      ensetData(data, e)
      emit('update:modelValue', data)
    }

    return {
      addToFirst,
      formItemBindProps,
      readonly,
      fullColumns,
      buttonsColumn,
      handleFormSetData,
    }

  },
})
</script>
<template>
  <VkfTemplateInstancesProvider>
    <VkfTemplatesDefault
      :data="modelValue"
      @set-data="handleFormSetData"
    ></VkfTemplatesDefault>

    <VkfFormItem
      v-bind="formItemBindProps"
    >
      <div
        v-if="!readonly && splicable"
        class="vkf-input-collection-options"
      >
        <ElButton type="primary" @click="addToFirst">
          添加
        </ElButton>
      </div>

      <ElTable 
        :data="modelValue" 
        class="vkf-input-collection-table"
      >
        <VkTableColumns
          :source="[
            ...fullColumns,
            buttonsColumn,
          ]"
        >
        </VkTableColumns>
      </ElTable>
    </VkfFormItem>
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
</style>