<script lang="ts" setup>
import { ref } from 'vue'
import Layout from './layout.vue'
import { VkfForm } from '@vunk/form'
import { NormalObject, setData } from '@vunk/core'
import { FormItem } from './types'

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
]

const data1 = ref({} as NormalObject)


const formItems2: FormItem[] = [
  {
    templateType: 'VkfInputCollection',
    prop: 'cards2',
    label: '卡片2',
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
      :inherit-templates="true"
      :form-items="formItems1"
      :data="data1"
      @set-data="setData(data1, $event)"
    ></VkfForm>

    {{ data2 }}
    <VkfForm
      :inherit-templates="true"
      :form-items="formItems2"
      :data="data2"
      @set-data="setData(data2, $event)"
    ></VkfForm>


    <!-- 没有继承父级, 不能渲染 VkfInputCollection -->
    <VkfForm
      :form-items="formItems1"
      :data="data1"
      @set-data="setData(data1, $event)"
    ></VkfForm>
  </Layout>
</template>
