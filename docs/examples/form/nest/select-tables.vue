<script lang="ts" setup>
import { ref } from 'vue'
import { VkfForm } from '@vunk-form/components/form'
import { setData } from '@vunk/core'
const data = ref({})
</script>
<template>
  <VkfForm
    :data="data"
    :form-items="[
      {
        templateType: 'VkfInput',
        label: '名称',
        prop: 'username',
      }
    ]"
    @set-data="setData(data, $event)"
  ></VkfForm>
</template>
