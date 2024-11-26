<script setup>
import { ref } from 'vue'
const data = ref({})
</script>
<template>
  <p>{{ data }}</p>
  <ElForm :mode="data" :label-width="60">
    <ElFormItem label="用户" prop="username" :required="true">
      <ElInput v-model="data.username" />
    </ElFormItem>
    <ElFormItem label="密码" prop="password">
      <ElInput v-model="data.password" />
    </ElFormItem>
  </ElForm>
</template>
