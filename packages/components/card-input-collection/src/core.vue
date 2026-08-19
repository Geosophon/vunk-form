<script lang="ts" setup>
import { props as dProps, emits } from './ctx'
import { computed } from 'vue'
import { _VkfFormItemCtx, VkfFormItem } from '@vunk-form/components/form-item'
import { useComputedReadonly } from '@vunk-form/composables'
import { ElButton, ElCard, ElEmpty } from 'element-plus'
import { cloneDeep } from 'lodash-es'
import { NormalObject } from '@vunk/shared'
import { ensetData, getValue, SetDataEvent } from '@vunk/core'
import { VkfTemplatesDefault } from '@vunk-form/components/templates-default'
import { VkfTemplateInstancesProvider } from '@vunk-form/components/template-instances-provider'
import { VkfFieldset } from '@vunk-form/components/fieldset'
import { VkfFormItemRenderer } from '@vunk-form/components/form-item-renderer'
import { VkfRendererData } from '@vunk-form/components/renderer-data'
import { useLocale } from '@vunk-form/composables/element-plus'
import { isCallable } from '@vunk/shared/function'
import { Plus } from '@element-plus/icons-vue'

defineOptions({

  inheritAttrs: false,
})
const props = defineProps(dProps)
const emit = defineEmits(emits)
const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
const readonly = useComputedReadonly(props)
const { tr } = useLocale()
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
function handlePlus (index: number) {
  const data = cloneDeep(props.modelValue)
  const defaultItemValue = isCallable<() => NormalObject>(props.defaultItemValue)
    ? props.defaultItemValue()
    : props.defaultItemValue

  data.splice(index + 1, 0, 
    cloneDeep(defaultItemValue),
  )
  emit('update:modelValue', data)
}
function handleMinus (index: number) {
  const data = cloneDeep(props.modelValue)
  data.splice(index, 1)
  emit('update:modelValue', data)
}

const handleFormSetData = (e: SetDataEvent) => {
  const data = cloneDeep(formData.value)
  ensetData(data, e)
  emit('update:modelValue', getValue(data, props.prop))
}
function createTheFormItems (index: number) {
  return props.columns.map((formItem) => {
    const parentProp =  [
      props.prop ?? [],
      index,
    ].flat()
    const prop = [parentProp,formItem.prop].flat()
    const formItemProps = {
      readonly: readonly.value,
      ...formItem,
      prop,
    }
    Reflect.deleteProperty(formItemProps, 'createTemplateProps')

    if (isCallable(formItem.templateProps)) {
      formItemProps.templateProps = () => {
        return formItem.templateProps(
          getValue(formData.value, parentProp),
        )
      } 
    }

    const extraProps = formItem.createTemplateProps?.(
      {
        $index: index,
        row: getValue(formData.value, parentProp),
      },
      formItemProps,
    ) ?? {}

    Object.assign(formItemProps, extraProps)

    return formItemProps
  })
}
</script>
<template>
  <VkfTemplateInstancesProvider>
    <template #placeholder>
      <VkfTemplatesDefault></VkfTemplatesDefault>
    </template>


    <VkfFormItem
      class="vkf-card-input-collection"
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
          v-if="!readonly && splicable && topSplicable"
          size="small" :icon="Plus"
          @click="handlePlus(-1)"
        >
          {{ tr('vkf.common.add', '添加') }}
        </ElButton>
      </template>

      <div
        v-if="!readonly && splicable && !labelActions && topSplicable"
        class="vkf-card-input-collection-options"
      >
        <ElButton type="primary" @click="handlePlus(-1)">
          {{ tr('vkf.common.add', '添加') }}
        </ElButton>
      </div>



      <ElEmpty
        v-if="!modelValue?.length"
        class="vkf-card-input-collection-empty"
      > 
        <template #image>
          {{ '' }}
        </template>
      </ElEmpty>


      <VkfRendererData
        :data="formData"
        @set-data="handleFormSetData"
      >
        <ElCard 
          v-for="(_, index) in modelValue"
          :key="index" 
          class="vkf-card-input-collection-card"
          v-bind="cardProps"
        >
          <VkfFieldset v-bind="fieldsetProps">
            <VkfFormItemRenderer
              :source="createTheFormItems(index)"
            ></VkfFormItemRenderer>
          </VkfFieldset>

          <template v-if="!readonly && splicable" #footer>
            <div class="vkf-card-input-collection-card__footer">
              <slot
                name="footerActions"
                :index="index"
              ></slot>

              <ElButton
                type="primary"
                @click="() => handlePlus(index)"
              >
                {{ tr('vkf.common.add', '添加') }}
              </ElButton>

              <ElButton
                type="danger"
                :disabled="modelValue.length <= 1 && props.keepLast"
                @click="() => handleMinus(index)"
              >
                {{ tr('vkf.common.delete', '删除') }}
              </ElButton>
            </div>
          </template>
        </ElCard>
      </VkfRendererData>
    </VkfFormItem>
  </VkfTemplateInstancesProvider>
</template>
<style>
.vkf-card-input-collection-options{
  width: 100%;
  display: flex;
  justify-content: flex-end;
}
.vkf-card-input-collection-card {
  width: 100%;
  margin-top: var(--gap-m, 8px);
}
.vkf-card-input-collection-card__footer{
  display: flex;
  justify-content: flex-end;
}
.vkf-card-input-collection-card .vkf-form-item:not(:last-child) {
  margin-bottom: 18px;
}
.vkf-card-input-collection-empty{
  display: flex;
  justify-content: center;
  width: 100%;
}
</style>