<script lang="ts">
import { props, emits } from './ctx'
import { computed, defineComponent, getCurrentInstance, provide, shallowRef } from 'vue'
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
import { VkfTemplateInstancesProvider } from '@vunk-form/components/template-instances-provider'
import { VkfRendererData } from '@vunk-form/components/renderer-data'


export default defineComponent({
  name: 'VkfForm',
  components: {
    VkfTemplateInstancesProvider,
    VkfRendererData,
    ElForm, VkfFormItemRenderer, 
    VkfTemplatesDefault: VkfTemplatesDefault as never, 
    VkfTemplatesLayout,
  },
  props,
  emits,
  setup (props, { emit }) {
    const formProps = createFormBindProps(props, ['model'])
    const formEmits = createFormOnEmits(emit)
    const formRef = shallowRef<InstanceType<typeof ElForm>>()
    const vm = getCurrentInstance()

    provide('vkfFormVm', vm)
    provide('elFormRef', formRef)

    const getRef = (e: InstanceType<typeof ElForm>) => {
      formRef.value = e
      props.elRef(e)
    } 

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
          if (Reflect.has(c, 'templateIf')) {
            const templateIfFunc = genTemplateIfFunc(c.templateIf)
            const flag = templateIfFunc(props.data)
            if (!flag) {
              return a
            }
          }
   

          const colItem = genColItem(c, props.colSource)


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
      getRef,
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
    :ref="getRef" 
    :class="{
      'is-readonly': readonly
    }" 
    :model="model || data" 
    v-on="formEmits"
    @submit="handleSubmit"
  >
    <VkfTemplateInstancesProvider 
      :inherit-templates="inheritTemplates"
    >
      <template v-if="!inheritTemplates">
        <VkfTemplatesDefault />
        <VkfTemplatesLayout />
        <slot name="rendererTemplate"></slot>
      </template>


      <VkfRendererData
        :data="data"
        @set-data="$emit('setData', $event)"
      >
        <VkfFormItemRenderer :source="rendererSource">
        </VkfFormItemRenderer>


        <slot></slot>
        
      </VkfRendererData>



    </VkfTemplateInstancesProvider>
  </ElForm>
</template>
