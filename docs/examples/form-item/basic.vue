<script lang="ts" setup>
import { ref } from 'vue'
import { VkfFormItem } from '@vunk-form/components/form-item'
import { VkfForm } from '@vunk-form/components/form'
import { NormalObject } from '@vunk/core'
import { VkfSwitch } from '@vunk/form'
const data = ref({} as NormalObject)
</script>
<template>
  <VkfForm
    :model="data"
    :label-suffix="':'"
  >
    <VkfFormItem
      :prop="'username'"
      :label="'名称'"
      :form-item-size="'large'"
    >
      <ElInput v-model="data.username" />
    </VkfFormItem>


    <VkfFormItem
      :label="'名称'"
      :label-tip="'这是一个提示信息这是一个提示信息这是一个提示信息这是一个提示信息这是一个提示信息这是一个提示信息这是一个提示信息'"
      class="w-full sk-flex-row-between"
      :label-position="'left'"
      :label-tip-props="{
        popperClass: 'w-200px',
      }"
    >
      <template #labelActions>
        <el-button
          type="primary" size="small"
          class="float-right"
        >
          操作
        </el-button>
      </template>

      <VkfSwitch></VkfSwitch>

      <template #after>
        <span>
          这是一个后置内容
        </span>
      </template>
      <template #before>
        <span>
          这是一个前置内容
        </span>
      </template>
    </VkfFormItem>
  </VkfForm>
</template>
<style>
.sk-flex-row-between.vkf-form-item > .el-form-item__content{
  flex:initial;
}
</style>