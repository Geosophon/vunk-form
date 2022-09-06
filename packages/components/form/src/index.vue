<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, getCurrentInstance, provide, shallowRef } from 'vue'
import { VkfFormItemRenderer } from '@vunk-form/components/form-item-renderer'
import { ElForm } from 'element-plus'
import { createFormBindProps, createFormOnEmits } from '@vunk-form/shared/element-plus'
import { getValue } from '@vunk/core/shared/helper'
import type { } from 'element-plus/es/utils'
import { VkfFormItemRendererTemplateDefault } from '@vunk-form/components/form-item-renderer-template-default'

export default defineComponent({
  name: 'VkfForm',
  props,
  emits,
  components: {
    ElForm, VkfFormItemRenderer, VkfFormItemRendererTemplateDefault,
  },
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
    return {
      formProps,
      formEmits,
      getValue,
      getRef,
    }
  },
})
</script>
<template>
  <ElForm :class="{
    'is-readonly': readonly
  }" v-bind="formProps" v-on="formEmits" :model="model || data" :ref="getRef">
  
    <VkfFormItemRenderer :source="formItems">

      <VkfFormItemRendererTemplateDefault
        :data="data"
        @setData="$emit('setData', $event)"
      ></VkfFormItemRendererTemplateDefault>

      <slot name="rendererTemplate"></slot>

    </VkfFormItemRenderer>

    <slot></slot>
  </ElForm>
</template>
