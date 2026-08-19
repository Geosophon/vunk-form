<script lang="ts">
import { props, emits } from './ctx'
import { computed, defineComponent, getCurrentInstance, provide } from 'vue'
import { VkfFormItemRenderer } from '@vunk-form/components/form-item-renderer'
import { ElForm } from 'element-plus'
import { createFormBindProps, createFormOnEmits } from '@vunk-form/shared/element-plus'
import { getValue } from '@vunk/core/shared/helper'
import type { } from 'element-plus/es/utils'
import { VkfTemplatesDefault } from '@vunk-form/components/templates-default'
import { VkfTemplatesLayout } from '@vunk-form/components/templates-layout'
import { FormItem, RowItem } from './types'
import { genColItem, genRowItem, getRowEmptySpan } from './utils'
import { genTemplateIfFunc } from '@vunk-form/shared/form'
import { VkfRendererData } from '@vunk-form/components/renderer-data'
import { pickObject } from '@vunk/shared/object'
import { VkfFormsSegment } from '@vunk-form/components/forms-provider'
import ProvideLabelPostion from './provide-label-postion.vue'
import { initFormRef, initFormMitt } from './use'


export default defineComponent({
  name: 'VkfForm',
  components: {
    VkfRendererData,
    ElForm, VkfFormItemRenderer, 
    VkfTemplatesDefault: VkfTemplatesDefault as never, 
    VkfTemplatesLayout,
    VkfFormsSegment,
    ProvideLabelPostion,

  },
  props,
  emits,
  setup (props, { emit }) {
    const formProps = createFormBindProps(props, ['model', 'labelPosition'])
    const formEmits = createFormOnEmits(emit)
    const mitt = initFormMitt()
    const { setFormRef } = initFormRef({
      elRef: props.elRef,
      onAfterValidate: (isValid, invalidFields) => {
        mitt.emit('afterValidate', {
          isValid: isValid,
          invalidFields: invalidFields,
        })
      },
    })
    const vm = getCurrentInstance()
    provide('vkfFormVm', vm)

    const rendererSource = computed(() => {
      if (props.layout) {
        return props.formItems.reduce((a:FormItem[], c: FormItem) => {


          // 1.先看最后一行是否有空位
          const lastRow = a.findLast(item => item.templateType === 'ElRow')  as RowItem

          // 2. 当前 item 是否需要布局
          const itemSpan = c.span ?? props.colSource.span
          if (!itemSpan) {
            a.push(c)
            return a
          }

          // 3. 判断 templateIf 
          if (
            !c.templateLayout?.allowEmpty 
            && Reflect.has(c, 'templateIf')
          ) {
            const templateIfFunc = genTemplateIfFunc(c.templateIf)
            const flag = templateIfFunc(props.data)
            if (!flag) {
              return a
            }
          }
   

          const colItem = genColItem(c, pickObject({
            ...props.colSource,
            ...c.templateLayout,
          }, {
            excludes: ['allowEmpty'],
          }))


          if (
            (!lastRow)
            || getRowEmptySpan(lastRow) < itemSpan
          ) {
            // 如果没有行, 或者行没有空位, 就新建一行
            a.push(genRowItem(colItem, props.rowSource))
          } else {
            // 如果有空位, 就把当前 item 放到最后一行
            lastRow.templateSlots.push(colItem)
          }
          return a

        }, [] as FormItem[])    
      }
      return props.formItems
    })

    const handleSubmit = (e: Event) => {
      e.preventDefault()
      emit('submit', e)
    }


    return {
      formProps,
      formEmits,
      getValue,
      setFormRef,
      computed,
      rendererSource,
      handleSubmit,
    }
  },
})
</script>
<template>
  <ElForm 
    v-bind="formProps" 
    :ref="setFormRef" 
    :class="{
      'is-readonly': readonly
    }" 
    :model="model || data" 
    v-on="formEmits"
    @submit="handleSubmit"
  >
    <ProvideLabelPostion :label-position="labelPosition">
      <VkfRendererData
        :data="data"
        @set-data="$emit('setData', $event)"
      >
        <VkfFormsSegment
          :data="data"
          v-bind="segmentAttrs"
        ></VkfFormsSegment>

        <VkfFormItemRenderer :source="rendererSource">
          <template #placeholder>
            <VkfTemplatesDefault />
            <VkfTemplatesLayout />
          </template>

          <slot name="rendererTemplate"></slot>
        </VkfFormItemRenderer>



        <slot></slot>
      </VkfRendererData>
    </ProvideLabelPostion>
  </ElForm>
</template>
