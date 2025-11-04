<script lang="ts" setup>
import { ref } from 'vue'
import Layout from './layout.vue'
import { VkfForm } from '@vunk/form'
import { NormalObject, setData } from '@vunk/core'
import { FormItem } from './types'
import { VkfTemplateInstancesProvider } from '@vunk-form/components/template-instances-provider'
import { VkfFormItemRendererTemplate } from '@vunk-form/components/form-item-renderer-template'

const formItems1: FormItem[] = [
  {
    templateType: 'VkfInput',
    prop: 'name',
    label: '名称',
  },

  {
    templateType: 'VkfInputCollection',
    prop: 'cards',
    label: '卡片',
    columns: [
      {
        templateType: 'VkfInput',
        prop: 'name',
        label: '名称',
      },
      {
        templateType: 'VkfInputNumber',
        prop: 'count',
        label: '数量',
      },
    ],
  },

  {
    templateType: 'VkfInputFile',
    prop: 'file',
    label: '文件',
    listType: 'text',

  },
]

const data1 = ref({} as NormalObject)


const formItems2: FormItem[] = [
  {
    templateType: 'VkfInput',
    prop: 'name',
    label: '名称22222222',
  },
  {
    templateType: 'Test' as never,
    prop: 'test',
    label: '测试',
  },
  {
    templateType: 'VkfInputCollection',
    prop: 'cards',
    label: '卡片',
    columns: [
      {
        templateType: 'VkfInput',
        prop: 'name',
        label: '名称',
      },
      {
        templateType: 'VkfInputNumber',
        prop: 'count',
        label: '数量',
      },
    ],
  },
]


const data2 = ref({} as NormalObject)



</script>
<template> 
  <Layout>
    {{ data1 }}
    <VkfForm
      :form-items="formItems1"
      :data="data1"
      @set-data="setData(data1, $event)"
    ></VkfForm>

    {{ data2 }}
    <VkfTemplateInstancesProvider>
      <VkfFormItemRendererTemplate
        type="Test"
      >
        <div>test</div>
      </VkfFormItemRendererTemplate>
      <VkfForm
        :form-items="formItems2"
        :data="data2"
        @set-data="setData(data2, $event)"
      ></VkfForm>
    </VkfTemplateInstancesProvider>
  </Layout>
</template>
