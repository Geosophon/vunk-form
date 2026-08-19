<script lang="tsx" setup>
import { props as dProps, emits } from './ctx'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { ElButton } from 'element-plus'
import { Delete, Plus } from '@element-plus/icons-vue'
import { useComputedReadonly } from '@vunk-form/composables'
import { useLocale } from '@vunk-form/composables/element-plus'
import { cloneDeep } from 'lodash-es'
import { VkfFormItemRenderer } from '@vunk-form/components/form-item-renderer'
import { VkfTemplateInstancesProvider } from '@vunk-form/components/template-instances-provider'
import { VkfTemplatesDefault } from '@vunk-form/components/templates-default'
import { VkfFieldset } from '@vunk-form/components/fieldset'
import { computed } from 'vue'
import { ensetData, getValue, NormalObject, SetDataEvent } from '@vunk/core'
import { VkfRendererData } from '@vunk-form/components/renderer-data'
import { VkAvatar } from '@vunk/plus/components/avatar'


const props = defineProps(dProps)
const emit = defineEmits(emits)

defineOptions({
  name: 'VkfInputArray',
})

const formItemBindProps = _VkfFormItemCtx.createBindProps(props)

const readonly = useComputedReadonly(props)
const { tr } = useLocale()

const addToFirst = () => {
  const data = props.modelValue ? [...props.modelValue] : []

  if (props.buttonAdd === 'push') {
    data.push(cloneDeep(props.defaultItemValue))
  } else {
    data.unshift(cloneDeep(props.defaultItemValue))
  }
  emit('update:modelValue', data)
}


const hasMinus = computed(() => {
  if (!props.keepLastRow) { // 如果不保留最后一行, 随时都可以删除
    return true
  }
  // 如果保留最后一行, 只有当有多于一行时才可以删除
  return (props.modelValue ?? []).length > 1 
})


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

const formItems = computed(() => {
  return props.modelValue?.map((v, index) => {
    const prop = [
      props.prop ?? [], 
      index, 
      props.source.prop ?? [],
    ].flat()

    return {
      ...props.source,
      prop: prop,
      formItemSlots: {
        ...props.source.formItemSlots,
        after: () =>  hasMinus.value && <VkAvatar
          icon={Delete}
          class="vkf-input-array-delete"
          color="var(--el-color-danger)"
          {...{
            onClick: () => handleMinus(index),
          }}
        ></VkAvatar>,
      },
    } 
  })
})

function handleMinus (index: number) {
  const data = cloneDeep(props.modelValue) ?? []
  data.splice(index, 1)
  emit('update:modelValue', data)
}

const handleFormSetData = (e: SetDataEvent) => {
  const data = cloneDeep(formData.value)
  ensetData(data, e)
  emit('update:modelValue', getValue(data, props.prop))
}
</script>

<template>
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
        {{ tr('vkf.common.add', '添加') }}
      </ElButton>
    </template>

    <div
      v-if="!readonly && splicable && !labelActions"
      class="vkf-input-array-options"
    >
      <ElButton type="primary" @click="addToFirst">
        {{ tr('vkf.common.add', '添加') }}
      </ElButton>
    </div>

    <VkfRendererData
      :data="formData"
      @set-data="handleFormSetData"
    >
      <VkfTemplateInstancesProvider>
        <template #placeholder>
          <VkfTemplatesDefault></VkfTemplatesDefault>
        </template>

        <VkfFieldset
          class="vkf-input-array-fieldset"
        >
          <VkfFormItemRenderer
            :source="formItems"
          ></VkfFormItemRenderer>
        </VkfFieldset>
      </VkfTemplateInstancesProvider>
    </VkfRendererData>
  </VkfFormItem>
</template>
<style>
.vkf-input-array-delete{
  cursor: pointer;
}
.vkf-input-array-options{
  width: 100%;
  display: flex;
  justify-content: flex-end;
}
.vkf-input-array-fieldset > .el-form-item:not(:last-child) {
  margin-bottom: 8px;
}
.vkf-input-array-fieldset .el-form-item__content{
  flex-wrap: initial;
}
</style>