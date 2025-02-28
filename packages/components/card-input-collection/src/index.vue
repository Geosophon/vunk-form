<script lang="ts">
import { props, emits } from './ctx'
import { computed, defineComponent } from 'vue'
import { _VkfFormItemCtx, VkfFormItem } from '@vunk-form/components/form-item'
import { useComputedReadonly } from '@vunk-form/composables'
import { ElButton, ElCard, ElEmpty } from 'element-plus'
import { cloneDeep } from 'lodash-es'
import { NormalObject } from '@vunk/shared'
import { ensetData, getValue, SetDataEvent } from '@vunk/core'
import { VkfTemplatesDefault } from '@vunk-form/components/templates-default'
import { VkfTemplateInstancesProvider } from '@vunk-form/components/template-instances-provider'
import { VkfFormItemRenderer } from '@vunk-form/components/form-item-renderer'
import { VkfRendererData } from '@vunk-form/components/renderer-data'


export default defineComponent({
  name: 'VkfCardInputCollection',
  components: {
    VkfFormItem,
    ElCard,
    ElButton,
    ElEmpty,

    VkfTemplateInstancesProvider,
    VkfTemplatesDefault: VkfTemplatesDefault as never,
    VkfRendererData,
    VkfFormItemRenderer,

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
        ...(props.modelValue ?? []),
      ])
    }
    const handleFormSetData = (e: SetDataEvent) => {
      const data = cloneDeep(formData.value)
      ensetData(data, e)
      emit('update:modelValue', getValue(data, props.prop))
    }

    function createTheFormItems (index: number) {
      return props.formItems.map((formItem) => {
        return {
          readonly: readonly.value,
          ...formItem,
          prop: [
            props.prop ?? [],
            index,
            formItem.prop,
          ].flat(),
        }
      })
    }

    return {
      formItemBindProps,
      addToFirst,
      readonly,
      handleMinus,
      handlePlus,
      formData,
      handleFormSetData,
      createTheFormItems,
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
        class="vkf-card-input-collection"
      >
        <div
          class="vkf-card-input-collection-options"
        >
          <slot name="options">
            <component 
              :is="slots.options" 
              v-if="slots.options"
            ></component>
          </slot>

          <ElButton v-if="!readonly && splicable" type="primary" @click="addToFirst">
            添加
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

        <ElCard 
          v-for="(item, index) in modelValue"
          :key="index" 
          class="vkf-card-input-collection-card"
          :shadow="'hover'"
        >
          <VkfFormItemRenderer
            :source="createTheFormItems(index)"
          ></VkfFormItemRenderer>

          <template v-if="!readonly && splicable" #footer>
            <div class="vkf-card-input-collection-card__footer">
              <ElButton
                type="primary"
                @click="() => handlePlus(index)"
              >
                添加
              </ElButton>

              <ElButton
                type="danger"
                @click="() => handleMinus(index)"
              >
                删除
              </ElButton>
            </div>
          </template>
        </ElCard>
      </VkfFormItem>
    </VkfRendererData>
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