<script lang="tsx" setup>
import type { SetDataEvent } from '@vunk/core'
import type { __VkTableColumns } from '@vunk/plus/components/table-columns'
import type { NormalObject } from '@vunk/shared'
import { Delete, Edit, Plus } from '@element-plus/icons-vue'
import { ensetData, getValue } from '@vunk/core'
import { _VkfFormItemCtx, VkfFormItem } from '@vunk-form/components/form-item'
import { VkfInformationRenderer } from '@vunk-form/components/information-renderer'
import { useComputedReadonly } from '@vunk-form/composables'
import { useLocale } from '@vunk-form/composables/element-plus'
import { VkAvatar } from '@vunk/plus/components/avatar'
import { VkTableColumns } from '@vunk/plus/components/table-columns'
import { CRUD } from '@vunk/shared/enum'
import { isCallable } from '@vunk/shared/function'
import {
  ElTable as _ElTable,
  ElButton,

  ElPopconfirm,
} from 'element-plus'
import { cloneDeep } from 'lodash-es'
import { computed, Fragment, reactive } from 'vue'
import { props as dProps, emits } from './ctx'
import DialogForm from './dialog-form.vue'
import TemplatesLayout from './layout.vue'

defineOptions({
  name: 'VkfDialogInputCollection',
  inheritAttrs: false,
})

const props = defineProps(dProps)

const emit = defineEmits(emits)

const { tr } = useLocale()

const ElTable = _ElTable as never

const hasColAdd = computed(() => {
  return props.modules.includes('operations:add')
})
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
    const tableColProp = Array.isArray(column.prop)
      ? column.prop.join('.')
      : column.prop
    return {
      ...column,
      prop: tableColProp,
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

        if (isCallable(column.templateProps)) {
          formItemProps.templateProps = () => {
            return column.templateProps(e.row)
          }
        }

        return (
          <VkfInformationRenderer
            source={[
              {
                ...formItemProps,
                ...column.createTemplateProps?.(
                  e,
                  formItemProps,
                ),
              },
            ]}
          >
          </VkfInformationRenderer>
        )
      },
    } as __VkTableColumns.Source
  })
})

const buttonsColumn = computed(() => ({
  label: tr('vkf.dialogInputCollection.operations', '操作'),
  align: 'center',
  width: '85',
  hidden: readonly.value || !props.splicable,
  className: 'vk-input-collection__buttons',
  slots: ({ $index }) => (
    <Fragment>
      {hasColAdd.value && (
        <ElButton
          size="small"
          icon={Plus}
          type="primary"
          link
          onClick={() => handlePlus($index)}
        >
        </ElButton>
      )}

      <ElButton
        size="small"
        icon={Edit}
        type="primary"
        link
        onClick={() => handleEdit($index)}
      >
      </ElButton>

      <ElPopconfirm
        title={tr('vkf.dialogInputCollection.deleteConfirm', '确定删除吗？')}
        onConfirm={() => handleMinus($index)}
        confirmButtonText={tr('el.upload.delete', '删除')}
        cancelButtonText={tr('el.popconfirm.cancelButtonText', '取消')}
      >
        {{
          reference: () => (
            <ElButton
              size="small"
              icon={Delete}
              type="danger"
              link
            >
            </ElButton>
          ),
        }}
      </ElPopconfirm>

    </Fragment>
  ),
}) as __VkTableColumns.Source)

const allColumns = computed(() => {
  const data = [
    ...fullColumns.value,
    buttonsColumn.value,
  ]
  return data
})

const cuState = reactive({
  type: CRUD.create,
  index: 0, // 新增时，表示在哪条点击的 +
  data: {},
  dialogVisible: false,
})
const cuFormItems = computed(() => {
  return props.columns.map((c) => {
    return {
      label: c.label,
      readonly: readonly.value,
      prop: c.prop,
      templateType: c.templateType,
      templateProps: c.templateProps,
    }
  })
})

function handleMinus (index: number) {
  const data = cloneDeep(props.modelValue)
  data.splice(index, 1)
  emit('update:modelValue', data)
}
function handlePlus (index: number) {
  const defaultItemValue = isCallable<() => NormalObject>(props.defaultItemValue)
    ? props.defaultItemValue()
    : props.defaultItemValue
    
  cuState.index = index
  cuState.data = cloneDeep(defaultItemValue)
  cuState.type = CRUD.create
  cuState.dialogVisible = true
}
function handleEdit (index: number) {
  const data = props.modelValue[index]
  cuState.index = index
  cuState.data = cloneDeep(data)
  cuState.type = CRUD.update
  cuState.dialogVisible = true
}

function handleDialogFormChange (data: NormalObject) {
  const newData = cloneDeep(props.modelValue)
  if (cuState.type === CRUD.create) {
    newData.splice(cuState.index + 1, 0, data)
  }
  else if (cuState.type === CRUD.update) {
    newData[cuState.index] = data
  }
  emit('update:modelValue', newData)
}

const handleFormSetData = (e: SetDataEvent) => {
  console.warn('表单项正在直接修改 Data, 这在 dialog-input-collection 可能是一个意外操作', e)

  const data = cloneDeep(formData.value)
  ensetData(data, e)
  emit('update:modelValue', getValue(data, props.prop))
}
</script>

<template>
  <TemplatesLayout
    :data="formData"
    @set-data="handleFormSetData"
  >
    <VkfFormItem
      v-bind="{
        ...formItemBindProps,
        ...$attrs,
      }"
    >
      <template
        v-if="labelActions"
        #labelActions
      >
        <slot name="labelActions"></slot>

        <ElButton
          v-if="!readonly && splicable"
          size="small" :icon="Plus"
          @click="handlePlus(-1)"
        >
          {{ tr('vkf.dialogInputCollection.add', '添加') }}
        </ElButton>
      </template>

      <div
        v-if="!readonly && splicable && !labelActions"
        class="vkf-dialog-input-collection-options"
      >
        <ElButton type="primary" @click="handlePlus(-1)">
          {{ tr('vkf.dialogInputCollection.add', '添加') }}
        </ElButton>
      </div>

      <ElTable
        :data="modelValue"
        class="vkf-dialog-input-collection-table"
      >
        <VkTableColumns
          :source="allColumns"
        >
        </VkTableColumns>
      </ElTable>
    </VkfFormItem>

    <DialogForm
      v-model:visible="cuState.dialogVisible"
      v-model="cuState.data"
      :formdata="formdata"
      :form-items="cuFormItems"
      :dialog-form-props="dialogFormProps"
      :validate-catch="validateCatch"
      @update:formdata="$emit('update:formdata', $event)"
      @change="handleDialogFormChange"
    >
      <template #header>
        <div class="vkf-dialog-input-collection__dialog-header">
          <VkAvatar
            :icon="
              cuState.type === CRUD.create ? Plus : Edit
            "
          ></VkAvatar>
          <span class="vkf-dialog-input-collection__dialog-title">
            {{ props.label }}
          </span>
        </div>
      </template>
    </DialogForm>
  </TemplatesLayout>

  <slot></slot>
</template>

<style>
.vkf-dialog-input-collection__dialog-header{
  display: flex;
  align-items: center;
}
.vkf-dialog-input-collection__dialog-title{
  line-height: 40px;
}

.vkf-dialog-input-collection-options{
  width: 100%;
  display: flex;
  justify-content: flex-end;
}
.vkf-dialog-input-collection-table{
  margin-top: var(--gap-m, 8px);
}

.vkf-dialog-input-collection-table .vkf-form-item {
  margin-bottom: 0;
}

.vk-input-collection__buttons .cell{
  padding: 0;
}
</style>
