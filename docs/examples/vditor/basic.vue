<script lang="ts" setup>
import { VkfVditor } from '@vunk-form/components/vditor'
import { ElButton } from 'element-plus'
import { Promotion } from '@element-plus/icons-vue'
import 'vditor/dist/index.css'
import { ref } from 'vue'
const value = ref('111')

</script>
<template>
  {{ value }}
  <VkfVditor
    v-model="value"
  >
    <template #footer>
      <div sk-flex="row-end" pa-m>
        <ElButton
          type="primary" :icon="Promotion"
          circle
        >
        </ElButton>
      </div>
    </template>
  </VkfVditor>
</template>

