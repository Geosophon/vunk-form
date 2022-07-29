<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { VkfFormItemRenderer } from '@vunk-form/components/form-item-renderer'
import { ElForm } from 'element-plus'
import { createFormBindProps, createFormOnEmits } from '@vunk-form/shared/element-plus'
import { getValue } from '@vunk/core/shared/helper'
import type { } from 'element-plus/es/utils'
import { VkfDefaultFormItemRendererTemplate } from '@vunk-form/components/default-form-item-renderer-template'
export default defineComponent({
  name: 'VkfForm',
  props,
  emits,
  components: {
    ElForm, VkfFormItemRenderer, VkfDefaultFormItemRendererTemplate,
  },
  setup (props, { emit }) {
    const formProps = createFormBindProps(props, ['model'])
    const formEmits = createFormOnEmits(emit)
    return {
      formProps,
      formEmits,
      getValue,
    }
  },
})
</script>
<template>
  <ElForm v-bind="formProps" v-on="formEmits" :model="model || data" :ref="elRef">
    <VkfFormItemRenderer :source="formItems">

      <VkfDefaultFormItemRendererTemplate
        :data="data"
        @setData="$emit('setData', $event)"
      ></VkfDefaultFormItemRendererTemplate>


      <slot name="rendererTemplate"></slot>

    </VkfFormItemRenderer>

    <slot></slot>
  </ElForm>
</template>
