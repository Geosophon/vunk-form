<script lang="ts" setup>
import { FormItemRendererSource } from '@vunk-form/shared/types'
const typesInfo = [
  {
    name: 'FormItemRendererSource',
    details: '内置渲染表单项数据的类型',
  },
]
</script>
<template>
  <ul>
    <li v-for="item of typesInfo" :key="item.name">
      <span>{{item.name}}: </span>
      <span>{{item.details}}</span>
    </li>
  </ul>
</template>