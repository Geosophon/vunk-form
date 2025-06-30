<script lang="ts" setup>
import { VkfEditableText } from '@vunk-form/components/editable-text'
import { reactive } from 'vue'
import { ElForm } from 'element-plus'
import { VkfInput } from '@vunk/form'
const data = reactive({
  abc: 'Editable Text Example',
})
</script>
<template>
  <ElForm :model="data">
    <VkfInput></VkfInput>
    <VkfEditableText
      v-model="data.abc"
      w-100px
      prop="abc"
      :required="true"
      :text-props="{
        truncated: true,
      }"
    ></VkfEditableText>
  </ElForm>
</template>