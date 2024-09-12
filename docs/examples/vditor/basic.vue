<script lang="ts" setup>
import { VkfVditor } from '@vunk-form/components/vditor'
import { ElButton } from 'element-plus'
import { Promotion } from '@element-plus/icons-vue'
import 'vditor/dist/index.css'
import { ref } from 'vue'

const value = ref('111')

const fullscreen = ref(false)
const handleSubmit = () => {
  fullscreen.value = false
  console.log('submit', value.value)  
  value.value = ''
  
}
</script>
<template>
  {{ value }}
  <VkfVditor
    v-model="value"
    v-model:fullscreen="fullscreen"
    @ctrl-enter="handleSubmit"
  >
    <template #footer>
      <div sk-flex="row-end" pa-m>
        <ElButton
          type="primary" :icon="Promotion"
          circle
          @click="handleSubmit"
        >
        </ElButton>
      </div>
    </template>
  </VkfVditor>
</template>

