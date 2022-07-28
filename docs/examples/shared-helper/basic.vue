<script lang="ts" setup>
import { createDefaultSlots } from '@vunk-form/shared/helper'
/*
  {
    templateType: 'VkfInput',
    prop: 'name',
  } =>
  {
    default: [
       {
        templateType: 'VkfInput',
        prop: 'name',
      }
    ]
  }
 */
const data = createDefaultSlots({
  templateType: 'VkfInput',
  prop: 'name',
})
</script>
<template>
  <ul> 
    <li>
      <span> createDefaultSlots: </span>
      <span> 将一个对象 o => { default: [o] } 或是将数组 a => { default: a } </span>
    </li>
  </ul>
</template>