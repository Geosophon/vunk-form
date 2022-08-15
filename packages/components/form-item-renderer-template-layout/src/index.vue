<script lang="ts">
import { props } from './ctx'
import { defineComponent } from 'vue'
import { VkfFormItemRendererTemplate } from '@vunk-form/components/form-item-renderer-template'
import { ElRow, ElCol } from 'element-plus'
import { pickObject } from '@vunk/core/shared/utils-object'
export default defineComponent({
  name: 'VkfFormItemRendererTemplateLayout',
  props,
  components: {
    ElRow, ElCol,
    VkfFormItemRendererTemplate,
  },
  setup () {
    return {
      pickObject,
    }
  },
})
</script>
<template>
  <VkfFormItemRendererTemplate :type="'ElRow'">
    <template #default="{data: props, Renderer, raw, k, templateIf}">
      <ElRow v-bind="props" v-if="templateIf(data)">
        <component 
          :is="Renderer" 
          :source="raw.templateSlots"
          :k="[...k, 'templateSlots']"
        ></component>
      </ElRow>
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate :type="'ElCol'" >
    <template #default="{data, Renderer, raw, k, templateIf}">
      <ElCol v-bind="data" v-if="templateIf(data)">
        <component 
          :is="Renderer" 
          :source="raw.templateSlots"
          :k="[...k, 'templateSlots']"
        ></component>
      </ElCol>
    </template>
  </VkfFormItemRendererTemplate>


  <VkfFormItemRendererTemplate :type="'VkfFlex'">
    <template #default="{data, Renderer, raw, k, templateIf}">
      <div 
        v-if="templateIf(data)"
        class="vkf-flex"
        :style="{
          'justify-content': data.justify,
          'flex-direction': data.direction,
          'align-items': data.align,
          'overflow': data.overflow,

          'flex-grow': data.grow,
          'flex-shrink': data.shrink,
          'flex-basis': data.basis
        }"
        v-bind="pickObject(
          data, 
          {
            excludes: ['justify', 'direction', 'align', 'overflow', 'grow', 'shrink', 'basis']
          }
        )"
      >
        <component 
          :is="Renderer" 
          :source="raw.templateSlots"
          :k="[...k, 'templateSlots']"
        ></component>
      </div>
    </template>
  </VkfFormItemRendererTemplate>



</template>
<style>
.vkf-flex {
  display: flex;
}
.vkf-flex > .el-form-item {
  width: 100%;
}
</style>