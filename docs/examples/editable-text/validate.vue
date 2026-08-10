<script lang="ts" setup>
import { VkfEditableText } from '@vunk-form/components/editable-text'
import { reactive } from 'vue'
// import { ElForm } from 'element-plus'
import { VkfInput } from '@vunk/form'
import { ElMessage } from 'element-plus'
const data = reactive({
  abc: 'Editable Text Example',
})

const textValidate = (v: string) => {
  return new Promise((resolve, reject) => {
    if (v.length < 5) {
      reject(new Error('Text must be at least 5 characters long.'))
      ElMessage.error('Text must be at least 5 characters long.')
    } else {
      resolve(true)
    }
  })
}
</script>
<template>
  <!-- <ElForm :model="data" :require-asterisk-position="'right'"> -->
  <VkfInput></VkfInput>
    
  <VkfEditableText
    v-model="data.abc"
    w-200px
    :label-position="'left'"
    :label="' '"
    :click-outside-to-close="false"
    :show-edit-icon="true"
    :text-props="{
      truncated: true,
    }"
    :validate="textValidate"
  ></VkfEditableText>
  <!-- </ElForm> -->
</template>