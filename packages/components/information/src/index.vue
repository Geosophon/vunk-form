<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { VkfFormItemRenderer } from '@vunk-form/components/form-item-renderer'
import { VkfRendererData } from '@vunk-form/components/renderer-data'
import { ElForm } from 'element-plus'
export default defineComponent({
  name: 'VkfInformation',
  components: {
    ElForm,
    VkfFormItemRenderer,
    VkfRendererData,
  },
  props,
  emits,
  setup () {
    return {}
  },
})
</script>
<template>
  <ElForm :model="data" :label-width="'auto'">
    <VkfRendererData :data="data">
      <VkfFormItemRenderer
        :source="formItems"
      >
        <slot></slot>
      </VkfFormItemRenderer>
    </VkfRendererData>
  </ElForm>
</template>
