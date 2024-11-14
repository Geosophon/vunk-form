<script lang="ts">
import { props, emits } from './ctx'
import { computed, defineComponent } from 'vue'
import { __VkTableColumns, VkTableColumns } from '@vunk/plus/components/table-columns'
import { _VkfFormItemCtx, VkfFormItem } from '@vunk-form/components/form-item'
import { ElButton, ElTable } from 'element-plus'
import { useComputedReadonly } from '@vunk-form/composables'

export default defineComponent({
  name: 'VkfInputCollection',
  components: {
    ElTable,
    ElButton,
    VkTableColumns,
    VkfFormItem,
  },
  props,
  emits,
  setup (props, { emit }) {
    
    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
    const readonly = useComputedReadonly(props)

    const fullColumns = computed(() => {
      return props.columns.map((column, index) => {
        return {
          ...column,
          slots: () => {

          },
        } as __VkTableColumns.Source
      }) 
    })


    const addToFirst = () => {
      emit('update:modelValue', [
        {},
        ...props.modelValue,
      ])
    }

    return {
      addToFirst,
      formItemBindProps,
      readonly,
      fullColumns,
    }

  },
})
</script>
<template>
  <VkfFormItem
    v-bind="formItemBindProps"
  >
    <div class="vkf-input-collection-options">
      <ElButton type="primary" @click="addToFirst">
        添加
      </ElButton>
    </div>

    <ElTable 
      :data="modelValue" 
      class="vkf-input-collection-table"
    >
      <VkTableColumns
        :source="fullColumns"
      >
      </VkTableColumns>
    </ElTable>
  </VkfFormItem>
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
</style>