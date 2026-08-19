<script lang="ts" setup>
import { VkfDialog } from '@vunk-form/components/dialog'
import TestForm from './test-form.vue'
import { reactive, ref } from 'vue'
import { ElButton } from 'element-plus'
import { validateCatch } from '@vunk-form/shared/form'
import { setData } from '@vunk/core'
const data = reactive({
  password: '',
  code: '',
})
const dialogVisible = ref(false)

function handleSubmit (validate: () => Promise<any>) {
  validate().then(() => {
    dialogVisible.value = false
  }).catch(validateCatch)
}

</script>
<template>
  <ElButton
    type="primary"
    @click="dialogVisible = true"
  >
    dialogVisible
  </ElButton>
  
  <VkfDialog
    v-model="dialogVisible" :title="'test'"
  >
    <TestForm
      :data="data"
      @set-data="setData(data, $event)"
    ></TestForm>

    <template #footer="{ validate }">
      <ElButton size="large" @click="dialogVisible = false">
        取消
      </ElButton>

      <ElButton
        size="large"
        type="primary"
        @click="handleSubmit(validate)"
      >
        确定
      </ElButton>
    </template>
  </VkfDialog>
</template>