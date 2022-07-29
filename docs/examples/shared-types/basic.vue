<script lang="ts" setup>
import { 
  FormItemRendererSource, 
  LayoutSourceEnhance,
  ElColSource,
  ElRowSource,
  VkfFlexSource,
  
} from '@vunk-form/shared/types'
const typesInfo = [
  {
    name: 'FormItemRendererSource',
    details: '内置渲染表单项数据的类型。 P: 定义表单 prop 字段类型',
  },

  {
    name: 'ElColSource',
    details: 'LayoutSourceEnhance. 添加 templateType: ElCol',
  },
  {
    name: 'ElRowSource',
    details: 'LayoutSourceEnhance. 添加 templateType: ElRow',
  },
  {
    name: 'VkfFlexSource',
    details: 'LayoutSourceEnhance. 添加 templateType: VkfFlex',
  },
]

/*  
  类型别名“RendererSource”循环引用自身。
  type RendererSource = FormItemRendererSource<string>
    |LayoutSourceEnhance<RendererSource>
  使用下面这种方式替代
 */
type RendererSource = FormItemRendererSource<string>
|ElColSource<RendererSource>
|ElRowSource<RendererSource>
|VkfFlexSource<RendererSource>


const formItems: RendererSource[] = [] 

</script>
<template>
  <ul>
    <li v-for="item of typesInfo" :key="item.name">
      <span>{{item.name}}: </span>
      <span>{{item.details}}</span>
    </li>
  </ul>
</template>