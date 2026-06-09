<script lang="ts" setup>
import { VkfDialog } from '@vunk-form/components/dialog'
import { VkfForm } from '@vunk-form/components/form'
import TestForm from './test-form.vue'
import { reactive, ref } from 'vue'
import { ElButton } from 'element-plus'
import { validateCatch } from '@vunk-form/shared/form'
import { setData } from '@vunk/core'

const data = reactive({
  password: '',
  code: '',
})

const dialogVisibleLtr = ref(false)
const dialogVisibleRtl = ref(false)

function handleSubmit (validate: () => Promise<any>, isRtl: boolean) {
  validate().then(() => {
    if (isRtl) {
      dialogVisibleRtl.value = false
    } else {
      dialogVisibleLtr.value = false
    }
  }).catch(validateCatch)
}
</script>

<template>
  <h4>LTR（对照组）</h4>
  <ElButton
    type="primary"
    @click="dialogVisibleLtr = true"
  >
    打开对话框 (LTR)
  </ElButton>
  
  <VkfDialog
    v-model="dialogVisibleLtr"
    title="测试对话框"
  >
    <TestForm
      :data="data"
      @set-data="setData(data, $event)"
    />

    <template #footer="{ validate }">
      <ElButton size="large" @click="dialogVisibleLtr = false">
        取消
      </ElButton>

      <ElButton
        size="large"
        type="primary"
        @click="handleSubmit(validate, false)"
      >
        确定
      </ElButton>
    </template>
  </VkfDialog>

  <h4>RTL</h4>
  <VkfForm dir="rtl">
    <ElButton
      type="primary"
      @click="dialogVisibleRtl = true"
    >
      打开对话框 (RTL)
    </ElButton>
    
    <VkfDialog
      v-model="dialogVisibleRtl"
      title="测试对话框"
    >
      <TestForm
        :data="data"
        @set-data="setData(data, $event)"
      />

      <template #footer="{ validate }">
        <ElButton size="large" @click="dialogVisibleRtl = false">
          取消
        </ElButton>

        <ElButton
          size="large"
          type="primary"
          @click="handleSubmit(validate, true)"
        >
          确定
        </ElButton>
      </template>
    </VkfDialog>
  </VkfForm>
</template>
