<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { VkfFormItemRendererTemplate } from '@vunk-form/components/form-item-renderer-template'
import { ElLink, ElDivider } from 'element-plus'
import { pickObject } from '@vunk/core/shared/utils-object'
export default defineComponent({
  name: 'VkfTemplatesElementPlus',
  components: {
    VkfFormItemRendererTemplate,
    ElLink,
    ElDivider,
  },
  props,
  emits,
  setup () {
    return {
      pickObject,
    }
  },
})
</script>
<template>
  <VkfFormItemRendererTemplate :type="'ElLink'">
    <template #default="{ data: props, templateIf }">
      <ElLink
        v-if="templateIf(data)" v-bind="pickObject(props, {
          excludes: ['label']
        })"
      >
        {{ props.label }}
      </ElLink>
    </template>
  </VkfFormItemRendererTemplate>
  
  <VkfFormItemRendererTemplate :type="'ElDivider'">
    <template #default="{ data: props, templateIf }">
      <ElDivider
        v-if="templateIf(data)" v-bind="pickObject(props, {
          excludes: ['label']
        })"
      >
        <span>{{ props.label }}</span>
      </ElDivider>
    </template>
  </VkfFormItemRendererTemplate>
</template>
