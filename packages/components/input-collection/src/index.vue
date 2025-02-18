<script lang="tsx">
import { props, emits } from './ctx'
import { computed, defineComponent, Fragment } from 'vue'
import { __VkTableColumns, VkTableColumns } from '@vunk/plus/components/table-columns'
import { _VkfFormItemCtx, VkfFormItem } from '@vunk-form/components/form-item'
import { ElButton, ElTable } from 'element-plus'
import { useComputedReadonly } from '@vunk-form/composables'
import { VkfTemplatesDefault } from '@vunk-form/components/templates-default'
import { VkfTemplateInstancesProvider } from '@vunk-form/components/template-instances-provider'
import { VkfFormItemRenderer } from '@vunk-form/components/form-item-renderer'
import { ensetData, getValue, SetDataEvent } from '@vunk/core'
import { cloneDeep } from 'lodash-es'
import { Plus, Minus } from '@element-plus/icons-vue'
import { NormalObject } from '@vunk/shared'
import { VkfRendererData } from '@vunk-form/components/renderer-data'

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




    const fullColumns = computed(() => {
      
      return props.columns.map((column) => {

        return {
          ...column,
          slots: (e) => <VkfFormItemRenderer
            source={[
              {
                prop: [ 
                  props.prop ?? [], 
                  e.$index, 
                  column.prop, 
                ].flat(),
                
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
      width: '85',
      hidden: readonly.value || !props.splicable,
      className: 'vk-input-collection__buttons',
      slots: ({ $index }) => <Fragment>
        <ElButton size="small" icon={Plus} 
          circle 
          onClick={() => handlePlus($index)}
        ></ElButton>
        <ElButton size="small" icon={Minus} 
          circle 
          onClick={() => handleMinus($index)}
        ></ElButton>
      </Fragment>,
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
      const data = cloneDeep(formData.value)
      ensetData(data, e)
      emit('update:modelValue', getValue(data, props.prop))
    }

    return {
      addToFirst,
      formItemBindProps,
      readonly,
      fullColumns,
      buttonsColumn,
      handleFormSetData,
      formData,
      Plus,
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
    </VkfRendererData>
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

.vk-input-collection__buttons .cell{
  padding: 0;
}
</style>