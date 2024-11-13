<script lang="ts" setup>
import { VkfVditor } from '@vunk-form/components/vditor'
import { ElButton } from 'element-plus'
import { Promotion } from '@element-plus/icons-vue'
import 'vditor/dist/index.css'
import '@vunk/plus/index.css'
import { ref } from 'vue'

const value = ref('111')

const fullscreen = ref(false)
const handleSubmit = () => {
  fullscreen.value = false
  value.value = ''
}
</script>
<template>
  <VkfVditor
    v-model="value"
    v-model:fullscreen="fullscreen"
    :label="'富文本'"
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

