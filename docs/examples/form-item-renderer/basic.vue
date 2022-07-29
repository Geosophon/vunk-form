<script lang="ts" setup>
import { ElForm, ElRow, ElCol } from 'element-plus'
import { VkfFormItemRenderer, __VkfFormItemRenderer } from '@vunk-form/components/form-item-renderer'
import { VkfFormItemRendererTemplate } from '@vunk-form/components/form-item-renderer-template'
import { VkfInput } from '@vunk-form/components/input'
import { ref } from 'vue'
import { createDefaultSlots } from '@vunk-form/shared/helper'

const source = ref<__VkfFormItemRenderer.RendererTreeData[]>([
  {
    templateType: 'VkfInput',
    label: 'name0',
    value: 'name0',
  },
  {
    templateType: 'ElRow',

    templateSlots: {

      default: [

        {

          templateType: 'ElCol',
          span: 12,

          templateSlots: createDefaultSlots({
            templateType: 'VkfInput',
            label: 'name',
            value: 'name',
          }),

        },
        {

          templateType: 'ElCol',
          span: 12,

          templateSlots: createDefaultSlots({
            templateType: 'VkfInput',
            label: 'name1',
            value: 'name1',
          }),

        },
        
      ],


    },
   
  },
  {
    templateType: 'VkfInput',
    label: 'name2',
    value: 'name2',
  },

] )
const rowFlag = ref(true)
const change = () => {
  rowFlag.value = !rowFlag.value
}
</script>
<template>
  <el-button @click="change">change</el-button>
  <ElForm>

    <VkfFormItemRenderer :source="source">

      <VkfFormItemRendererTemplate :type="'VkfInput'">
        <template #default="{ data }">
          <VkfInput v-bind="data"></VkfInput>
        </template>
      </VkfFormItemRendererTemplate>

      <VkfFormItemRendererTemplate :type="'ElRow'" v-if="rowFlag">
        <template #default="{ data, Renderer, raw, k }">
          <ElRow v-bind="data">
            <component
              :is="Renderer"
              :source="raw.templateSlots?.default"
              :k="[...k, 'templateSlots', 'default']"
            ></component>
          </ElRow>
        </template>
      </VkfFormItemRendererTemplate>

      <VkfFormItemRendererTemplate :type="'ElCol'">
        <template #default="{ data, Renderer, raw, k}">
          <ElCol v-bind="data">
            <component
              :is="Renderer"
              :source="raw.templateSlots.default"
              :k="[...k, 'templateSlots', 'default']"
            ></component>
          </ElCol>
        </template>
      </VkfFormItemRendererTemplate>

    </VkfFormItemRenderer>

  </ElForm>
</template>
