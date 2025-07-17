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
  <ElForm :model="data" :require-asterisk-position="'right'">
    <VkfInput></VkfInput>
    
    <VkfEditableText
      v-model="data.abc"
      w-200px
      prop="abc"
      :required="true"
      :label-position="'left'"
      :label="' '"
      :text-props="{
        truncated: true,
      }"
    ></VkfEditableText>
  </ElForm>
</template>